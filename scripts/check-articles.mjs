// Runs before every build (npm run build → prebuild). Enforces the editorial rules in
// CONTENT-RULES.md on every article dated on or after RULES_START. Older articles are
// left alone. Any failure stops the build, so a rule-breaking article never goes live.
//
//   node scripts/check-articles.mjs          check everything (used by the build)
//   node scripts/check-articles.mjs <slug>   check one article while writing it
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'src/content/articles';
const RULES_START = new Date('2026-12-08T00:00:00+05:30');
const MIN_WORDS = 800;
const MAX_PER_DAY = 4;
const MIN_GAP_MS = 2 * 60 * 60 * 1000;

// Subjects that are never published (CONTENT-RULES.md, rule 2). Matched against slug, title and tags.
const BANNED = [
  /-com-review/, /\b[a-z0-9-]+\.(com|net|org|in|io|co)\b.*\b(review|legit|what it is|explainer)\b/i,
  /\b(celebrity|actor|actress|singer|rapper|kardashian)\b/i,
  /\b(nfl|nba|ipl|cricket score|football|soccer|playoff|super bowl|world cup|olympics)\b/i,
  /\b(movie|film debut|box office|tv show|series finale|album|concert|video game)\b/i,
  /\b(travel guide|itinerary|restaurant|vegan|vegetarian dining|hotel review|things to do)\b/i,
  /\b(church|pope|mass in|temple|religion|religious)\b/i,
  /\b(login portal|quick links|portal login|mynavy|navy portal)\b/i,
  /\b(symptoms|fertility|pregnan|diet tips|workout|vaccine schedule|how to treat|home remedy|weight loss tips)\b/i,
];

const words = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[#*_>|`\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 3);
const overlap = (a, b) => { const A = new Set(norm(a)), B = new Set(norm(b)); const i = [...A].filter((w) => B.has(w)).length; return i / Math.max(1, Math.min(A.size, B.size)); };

function parse(text) {
  const [, front = '', ...rest] = text.split(/^---\s*$/m);
  const get = (k) => front.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '').trim();
  return { title: get('title') ?? '', date: get('date'), updated: get('updated'), tags: get('tags') ?? '', draft: get('draft') === 'true', body: rest.join('---') };
}

const only = process.argv[2];
const files = (await readdir(SRC)).filter((f) => f.endsWith('.md'));
const all = [];
for (const f of files) all.push({ slug: f.replace(/\.md$/, ''), ...parse(await readFile(path.join(SRC, f), 'utf8')) });
const live = all.filter((a) => !a.draft && a.date);

const errors = [];
const checked = live.filter((a) => new Date(a.date) >= RULES_START && (!only || a.slug === only));
for (const a of checked) {
  const e = (msg) => errors.push(`${a.slug}: ${msg}`);
  const hay = `${a.slug} ${a.title} ${a.tags}`;
  for (const re of BANNED) if (re.test(hay)) e(`banned subject (matches ${re}). See CONTENT-RULES.md rule 2.`);
  const n = words(a.body);
  if (n < MIN_WORDS) e(`only ${n} words; at least ${MIN_WORDS} required.`);
  if (!/^##\s+What (this|it) means for (India|you)/mi.test(a.body)) e('missing a "## What this means for India" (or "for you") section.');
  const ext = [...new Set((a.body.match(/\]\((https?:\/\/[^)\s]+)\)/g) || []).map((m) => m.slice(2, -1)))];
  if (ext.length < 2) e(`only ${ext.length} external source link(s); at least 2 required (one primary where it exists).`);
  const int = [...new Set((a.body.match(/\]\((\/[a-z-]+\/[a-z0-9-]+\/)\)/g) || []))];
  if (int.length < 2 || int.length > 4) e(`${int.length} internal article link(s); 2–4 required.`);
  if (!/^\|.*\|\s*$/m.test(a.body) && !/^##\s+Key numbers/mi.test(a.body)) e('missing a data table or a "## Key numbers" section.');
  for (const o of live) {
    if (o.slug === a.slug) continue;
    if (overlap(o.title, a.title) >= 0.7) e(`title looks like a duplicate of "${o.slug}". Update that article instead.`);
  }
}

// Publishing pace: at most MAX_PER_DAY per India day, and at least 2 hours apart.
const dated = live.filter((a) => new Date(a.date) >= RULES_START).map((a) => ({ slug: a.slug, t: new Date(a.date) })).sort((x, y) => x.t - y.t);
const dayKey = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);
const perDay = {};
for (let i = 0; i < dated.length; i++) {
  const k = dayKey(dated[i].t); (perDay[k] ||= []).push(dated[i].slug);
  if (i > 0 && dated[i].t - dated[i - 1].t < MIN_GAP_MS) errors.push(`${dated[i].slug}: published less than 2 hours after ${dated[i - 1].slug}. Space articles at least 2 hours apart (use a future date; the site rebuilds every 2 hours).`);
}
for (const [k, list] of Object.entries(perDay)) if (list.length > MAX_PER_DAY) errors.push(`${k}: ${list.length} articles scheduled; the maximum is ${MAX_PER_DAY} a day (${list.join(', ')}).`);

if (errors.length) {
  console.error(`\nArticle rules failed (see CONTENT-RULES.md):\n- ${errors.join('\n- ')}\n`);
  process.exit(1);
}
console.log(`article rules: ${checked.length} article(s) dated from ${dayKey(RULES_START)} checked, all passed`);
