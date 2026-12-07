# Buisinesstoday content rules

These rules apply to every new article from 8 December 2026. `scripts/check-articles.mjs` runs before every build and **stops the build** if a new article breaks a rule it can check automatically. Run `npm run check:articles` while writing to check early.

## 1. Allowed topics
Only these:
- business
- economy
- markets
- banking
- personal finance
- startups and SMEs
- the business side of technology and AI
- real-estate **market** news (not celebrity homes)

Politics is allowed only when the main angle is a direct business or economic impact.

## 2. Never publish
- other websites or domain names ("xyz.com review", "is xyz legit")
- celebrities
- sports
- entertainment (films, TV, music, games)
- travel
- restaurants
- religion
- health or medical advice
- government or military login portals
- product "reviews" of sites

## 3. Every article must have
- **A "What this means for India" or "What this means for you" section** (an H2), with original analysis, not a rewrite.
- **At least 2 linked sources**, including 1 primary source where one exists: a company press release, a regulator, a filing or official data.
- **A key data table**, or an H2 "Key numbers" section, built from the sourced figures.
- **At least 800 words.** No filler FAQs that repeat the body.
- **The real author byline.** It comes automatically from `src/data/author.json`.
- **The published date, and an `updated:` date** whenever the story changes.
- **2–4 internal links** to related articles on the site.

## 4. Original wording
Never copy sentences from source articles. Write everything in original wording.

## 5. Pace
- No more than **4 articles a day**, published **at least 2 hours apart**. Never publish in batches.
- To schedule an article, give it a future `date:`. It stays hidden until a build runs after that time. The deploy workflow rebuilds every 2 hours.

## 6. No duplicates
Before publishing, check that the story is not already on the site. If it is, update the existing article and add an `updated:` date instead of writing a new one. The checker flags titles that closely match an existing article.

## Removing an article
1. Delete its `.md` file.
2. Add `{ "slug": "...", "path": "<main category>" }` to `src/data/removed-articles.json`.

The build then makes both its category address and its old `/articles/` address return **410 Gone**.
