---
name: organic-lead-gen
description: >
  Conventions for building trust-and-conversion pages that generate organic inbound
  leads for Smart Classroom Portal — an education-SaaS product sold to K–12 schools.
  Use whenever the user asks to add or improve an About page, mission/vision page,
  leadership/team page, social proof section, impact-numbers section, case study,
  testimonial, comparison page, blog or resources hub, newsletter signup, or any
  page whose goal is to bring in visitors from search and convert them into demo
  requests. Also use when the user says "improve lead generation", "add trust
  signals", "help with SEO", "make the site more convincing", or references a
  competitor's about page for inspiration — even if they don't name this skill.
---

# Organic Lead Generation for Smart Classroom Portal

This skill covers how to build pages and sections that turn the marketing site into an organic lead engine — pages that rank in search, build trust with school administrators, and funnel visitors toward booking a demo. The product is a Google Classroom → student-records sync sold to independent K–12 schools. The buyer is a principal, business manager, or IT lead who needs to trust you before they book a call.

## The guiding principle

Every page on the site should either (a) answer a question a school administrator is searching for, or (b) move a warm visitor one step closer to booking a demo. If a page does neither, it shouldn't exist. The site already has strong product pages (home, pricing, how-it-works, demo). What it's missing is the trust-and-discovery layer: pages that strangers find through search, read, and arrive at the demo form believing you understand their problem.

## Page types to build

### 1. About / Our Story page (`/about`)

Modelled on the Unity Edu about page structure. This is the #1 trust page — it answers "who built this and why should I trust them?" before a school commits their grade data to you.

Required sections, in order:

1. **Hero headline** — one sentence on the mission, not the product. "Built by educators, for educators" style. Use the Newsreader display font for the h1, same as the home page hero.
2. **Our Mission** — 2–3 sentences. What world you're trying to create, not what the software does. Keep it under 80 words.
3. **Our Vision** — 1–2 sentences. The long-term aspiration. Shorter than the mission.
4. **Our Story** — 3–5 paragraphs of narrative prose. How the founders encountered the problem (watching a school re-type grades by hand), what they tried first, what failed, what they learned. Write it like a person talking, not a press release. Include a concrete anecdote — a specific school, a specific Sunday, a specific number of hours wasted. Specificity builds trust; vagueness erodes it.
5. **Timeline** — 4–6 milestones in a vertical or horizontal strip. Each is a year, a short title, and one sentence. Use the mono font for years, same as the stepper numbers on /how-it-works. Don't invent milestones — if there are only two real ones, show two.
6. **Core Values** — 3–4 values, each a title + 2-sentence body. Use a grid with hairline borders, same as the features grid on the home page. Titles in the sans font, kickers in mono.
7. **Leadership / Team** — Photo, name, title, 3–4 sentence bio for each team member. Bios should mention real experience (years in education, schools worked at, systems built). Use circular or square avatars (64–96px), not large hero photos. If there's no team yet, show the founder(s) only — one person with a real bio is better than four empty slots.
8. **Impact numbers** — 3–4 large mono-font figures (schools served, students synced, grades processed, hours saved). Same visual treatment as the problem-section figures on the home page. Only state numbers that are true; if launching, frame them as targets or omit.
9. **Closing CTA** — "See it against your setup" with a contained button to /demo. Same pattern as the home page closing CTA.

### 2. Comparison page (`/compare` or `/alternatives`)

A page that compares Smart Classroom Portal against the tools schools are already using or evaluating. This captures search traffic from queries like "google classroom to erp sync" or "clever vs powerschool" and channels it toward a demo.

Structure:
- A comparison table with the same visual language as the pricing comparison table (hairline borders, mono headers, check/minus icons).
- One row per capability that matters to a school administrator.
- A narrative section above the table explaining when Smart Classroom Portal is the right choice and when it isn't. Honesty here converts — a school that reads "this is not for you if..." and still books is pre-qualified.
- Close with the standard demo CTA.

### 3. Resources / Blog hub (`/resources` or `/blog`)

A hub for content that answers questions school administrators search for. Each article should target a specific search intent and end with a soft CTA to /demo.

Topic categories that work for this product:
- **Workflow guides**: "How to export Google Classroom grades to your SIS", "How to calculate weighted GPA in a spreadsheet (and why it goes wrong)"
- **Integration explainers**: "What Google Classroom API scopes mean for your school", "Read-only vs read-write API access explained"
- **Compliance & data**: "Where does student grade data live?", "Google Workspace data residency for schools"
- **Comparison content**: "Smart Classroom Portal vs manual CSV export", "Why syncing every 30 minutes matters"

Each article:
- Uses the same typography and section rhythm as the rest of the site (Newsreader headings, IBM Plex Sans body, mono for code/scores/config).
- Has a table of contents if longer than 800 words.
- Ends with a "Book a demo" CTA and a "Related articles" list.
- Includes JSON-LD structured data (Article schema) for search engines.

### 4. Newsletter signup

A lightweight email capture for visitors who aren't ready for a demo but want to stay in touch. Place it:
- In the footer (compact, one field + button).
- At the bottom of blog articles.
- As a section on the About page.

Keep it to one field (email) and one sentence of value proposition: "One email a month about running Google Classroom at scale. No spam, unsubscribe anytime." Store signups in a Supabase table with the same RLS pattern as the leads table.

## Trust signals to add across existing pages

These don't need their own pages — add them to existing pages to increase conversion:

1. **Social proof strip** — Below the hero on the home page, a single row of 3–4 school names or logos (text, not images, to match the flat design). If you don't have real schools yet, omit this rather than fabricate.
2. **Impact numbers on the home page** — Add a compact band (3 figures) between the problem section and the features grid. Same mono-figure treatment as the problem section.
3. **Founder photo on the About page** — A real photo next to the story. Not a stock illustration.
4. **"Built by" line in the footer** — "Built by [name] in [city]" next to the trademark notice. Makes the product feel made by a person, not a company.
5. **Testimonial quotes** — 1–2 short quotes on the home page safety strip section, or on the pricing page. Real name, role, school. If no testimonials yet, omit.

## SEO foundations

Every page should have:

1. **A unique title tag** — Set via the `useDocumentTitle` hook. Format: `Page Name — Smart Classroom Portal`. Keep under 60 characters.
2. **A unique meta description** — Also in `useDocumentTitle`. 140–160 characters, written as a complete sentence that could appear as a search snippet.
3. **One h1 only** — The page headline. All other headings are h2 or h3.
4. **JSON-LD structured data** — Add to the page component via a `<script type="application/ld+json">` tag in a useEffect. Use:
   - `Organization` schema on the About page (name, url, logo, founder, founding date).
   - `Product` schema on the home page or pricing page (name, description, offers with price ranges).
   - `FAQPage` schema on the pricing FAQ section (each question/answer as a `Question` entity).
   - `Article` schema on blog posts.
5. **Semantic URLs** — `/about`, `/compare`, `/resources/how-to-sync-google-classroom-grades`. Hyphenated, lowercase, no query strings.
6. **Internal linking** — Every page links to at least two other pages. The About page links to /demo and /how-it-works. Blog articles link to /pricing and /demo. The home page links to /about.

## Content voice (applies to all new pages)

The existing site has a distinctive voice — direct, plain-spoken, slightly contrarian, honest about limitations. New pages must match it:

- Write like a person who has watched a school administrator work, not like a marketing department.
- Use concrete numbers, not adjectives. "8–12 hours a week" not "significant time savings".
- Admit limitations openly. "If you're not on Google Workspace, this isn't for you" converts better than pretending to serve everyone.
- No buzzwords. No "revolutionize", "transform", "empower", "seamless", "cutting-edge". The site never uses them and new pages shouldn't either.
- Short sentences. Vary length for rhythm, but default to short.
- British/Commonwealth spelling (the site uses "standardised", "enrolment", "summarised").

## Visual consistency rules

New pages must use the existing design system, not invent new patterns:

- **Sections**: Use the `Section` component from `src/components/Section.tsx`. Same vertical rhythm (py: xs 8 / md 14). Use `bg="wash"` for one section per page maximum, for visual differentiation.
- **Typography**: Newsreader for h1/h2/h3. IBM Plex Sans for body and h5/h6. IBM Plex Mono for kickers, numbers, timestamps, code. All already configured in `src/theme.js`.
- **Cards**: Flat with 1px hairline border, no shadows. Use `borderColor: 'divider'`.
- **Buttons**: Contained (primary) for the main CTA, outlined for secondary. Same as existing pages.
- **Icons**: Outlined variants from lucide-react or MUI icons, at `text.secondary` color. Never filled, never colored.
- **Tables**: Same pattern as the pricing comparison table — mono headers, hairline borders, sticky header on scroll.
- **Images**: Use the `mcp__image__generate_image` tool for any needed images. Match the flat, minimal aesthetic — no stock photography, no gradients, no shadows.
- **Mobile**: Test every new page at 375px width. The Section component handles padding; grids should use responsive `size` props.

## Lead capture mechanics

All new lead-capture forms should follow the pattern set by the existing demo form:

1. **POST to `/api/leads`** — The edge function already handles validation, rate limiting (5/hour per IP), and storage in the `leads` Supabase table.
2. **Progressive disclosure** — Ask for the minimum on the first form (name, email, school). Additional fields (role, size, current stack) are optional and clearly labelled.
3. **Success state** — Show a confirmation panel with next steps, not a generic "thank you" page. Match the demo form's success panel.
4. **Error state** — Preserve form input, show a readable error with a fallback (email us directly). Never show raw error output.
5. **No dark patterns** — No "limited time" countdowns, no fake scarcity, no pre-checked boxes. The site's honest voice is its competitive advantage; don't undermine it.

## Don't do these things

- Don't add a chatbot widget. The product is sold to administrators who prefer email and scheduled calls.
- Don't add exit-intent popups. They cheapen the brand and the target audience finds them annoying.
- Don't fabricate testimonials, school names, or impact numbers. If you don't have them yet, the page works without them — honesty is the differentiator.
- Don't add a pricing calculator to the About page. Pricing lives on /pricing. The About page is for trust, not transactions.
- Don't use stock photos of smiling students or teachers. The site's visual language is flat, typographic, and minimal — stock photography would break it.
- Don't create pages thinner than 300 words. Thin pages hurt search rankings and don't convince anyone. If you can't write 300 honest words about a topic, the page isn't ready.

## Example: About page section structure

```
Section (default bg)
  └─ h1: "Built by people who watched the export problem happen"
  └─ subtitle1: one-sentence mission statement

Section (default bg)
  └─ h2: "Our Mission"
  └─ body1: 2–3 sentences

Section (default bg)
  └─ h2: "Our Story"
  └─ body1: 3–5 paragraphs of narrative

Section (wash bg)
  └─ h2: "Impact so far"
  └─ Grid: 3–4 mono figures with labels

Section (default bg)
  └─ h2: "Core Values"
  └─ Grid: 3–4 values (kicker + title + body)

Section (default bg)
  └─ h2: "Who built this"
  └─ Grid: team member cards (avatar + name + title + bio)

Section (noRule)
  └─ Closing CTA → /demo
```

## Implementation notes

- Add new page routes to `src/App.tsx` following the existing pattern.
- Add new content arrays/objects to `src/content.js` — never hardcode copy in JSX.
- Add new SEO entries to the `SEO` map in `src/hooks/useDocumentTitle.ts`.
- For new Supabase tables (e.g. newsletter signups), follow the same migration + RLS pattern as the `leads` table: enable RLS, allow anon INSERT, no anon SELECT.
- For JSON-LD, inject via a `useEffect` that creates a `<script>` tag and appends it to `document.head`, cleaning up on unmount.
- Run `npm run build` after adding pages to verify TypeScript and build pass.
- Test new pages in the browser at both desktop (1400px) and mobile (375px) widths.
