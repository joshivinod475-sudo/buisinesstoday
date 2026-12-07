import authorData from './data/author.json';

// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — change your name, tagline, email here.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name: 'Buisinesstoday',
  tagline: 'Business news, markets, and money explained clearly.',
  // Short line shown under the logo
  strapline: 'World Business • Economy • Markets • Tech • Startups • Real Estate',
  description:
    'Buisinesstoday covers world business news, the economy, markets and finance, technology and AI, SMEs and startups, and real estate with clear, independent reporting.',
  url: 'https://buisinesstoday.com',
  email: 'aman.etherial1995@gmail.com',
  locale: 'en-IN',
  language: 'en',
  timeZone: 'Asia/Kolkata',
  social: {
    x: '', // e.g. 'https://x.com/yourhandle'
    linkedin: '', // e.g. 'https://www.linkedin.com/company/yourpage'
  },
};

// Google Analytics 4 Measurement ID. The official gtag.js snippet is added to
// the <head> of every page when this is set. G-PMFB4XQHN1 is the ID that was
// configured inside the site's Google Tag Manager container; replace it if your
// GA4 property (Admin → Data streams) shows a different Measurement ID.
export const GA4_ID = 'G-PMFB4XQHN1';

// The in-house desk. Used as the byline only until a real author is set in
// src/data/author.json.
export const DESK = {
  name: 'Editorial Desk',
  slug: 'editorial-desk',
  role: `Editorial Desk, ${SITE.name}`,
  bio: `The Editorial Desk is the in-house news team of ${SITE.name}. It reports and edits stories on business, markets, technology, startups and property, and checks every story against published sources before it goes live.`,
};

// The real author (E-E-A-T). Edit src/data/author.json, not this file.
export const AUTHOR = authorData;
export const AUTHOR_READY = AUTHOR.name.trim() !== '' && AUTHOR.slug.trim() !== '';

/** The byline every article carries: the real author once author.json is filled in, otherwise the desk. */
export const BYLINE = AUTHOR_READY
  ? {
      person: true,
      name: AUTHOR.name,
      slug: AUTHOR.slug,
      role: `${AUTHOR.role}, ${SITE.name}${AUTHOR.city ? ` · ${AUTHOR.city}, India` : ''}`,
      bio: AUTHOR.bio,
      photo: AUTHOR.photo,
      linkedin: AUTHOR.linkedin,
    }
  : { person: false, name: DESK.name, slug: DESK.slug, role: DESK.role, bio: DESK.bio, photo: '/icon-192.png', linkedin: '' };

// Categories live in ONE file: src/data/categories.json (helpers in src/lib/categories.ts).

// How many stories a category page shows before it continues on /page/2/.
export const PAGE_SIZE = 12;
