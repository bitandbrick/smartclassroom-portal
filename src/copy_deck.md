# Copy deck — Smart Classroom Portal

Use verbatim. Anything in `[square brackets]` is an instruction, not copy.
Voice: plain, specific, unhurried. Sentence case. No exclamation marks. No "revolutionise", "seamless", "empower", "unlock", "game-changing". Numbers earn their place; adjectives mostly don't.

---

## Global

**Nav:** How it works · Pricing · FAQ · **Book a demo**

**Footer tagline:** Google Classroom grades, in Smart Classroom Portal, every 30 minutes.

**Footer legal:** [`TRADEMARK_NOTICE` from content.js, verbatim]

**Footer contact:** info@smartclassroom.wiki

---

## Home

### Hero

**Eyebrow (mono):** GOOGLE CLASSROOM → SMART CLASSROOM PORTAL

**H1:** Nobody should be re-typing grades on a Sunday.

**Lead:** Smart Classroom Portal moves courses, rosters, and assignment grades out of Google Classroom and into your student records — automatically, every thirty minutes. Teachers keep working the way they already work. The office stops keeping a second copy.

**Buttons:** `Book a 15-minute demo` · `See pricing`

**Trust line (mono, small):** 30-DAY MONEY-BACK GUARANTEE · NO CARD TO START · SETUP IN ABOUT 30 MINUTES

### Sync Ledger [the animated element — sample rows]

| Google Classroom | | Smart Classroom Portal |
|---|---|---|
| Aisha Rahman · Unit 3 Quiz | → | 88 / 100 |
| Daniyal Khan · Essay: Sources | → | 74 / 100 |
| Meera Pillai · Lab Report 2 | → | 91 / 100 |
| Yusuf Adan · Unit 3 Quiz | → | 67 / 100 |
| Sara Haddad · Essay: Sources | → | 95 / 100 |
| Tomas Oduya · Lab Report 2 | → | 82 / 100 |

**Status line (mono, counts up):** 6 GRADES SYNCED · LAST RUN 30 MIN AGO

*[These are invented example rows and should read as such — do not label them as a real school's data.]*

### The problem

**H2:** The export nobody wants to own

[Three cells — figures and bodies come from `PROBLEM` in content.js]

**Note under the row:** Estimates, based on what schools tell us on demo calls. Put your own numbers in — [the calculator on the pricing page](/pricing) does the arithmetic.

### How it works — condensed

**H2:** Three things happen, then it keeps happening

[`STEPS` from content.js — numbered 01 / 02 / 03]

**Link:** Read the setup in detail →

### Features

**H2:** What it actually does

[`FEATURES` from content.js]

### Safety strip

**H2:** Careful by default

[`SAFETY` from content.js]

### Closing CTA

**H2:** Fifteen minutes, and you'll know if it fits

**Body:** We'll look at your Classroom setup and your Smart Classroom Portal together and tell you plainly whether this helps. If it doesn't, we'll say so — a school running the wrong tool is worse for us than a school running none.

**Button:** `Book a 15-minute demo`

**Under button (mono):** NO SLIDES. NO SALES TEAM.

---

## Pricing

**H1:** Three plans. All prices on this page.

**Lead:** Priced per school, not per student, so your bill doesn't move every time a family enrols. Everything is included in every plan except where the table says otherwise.

**Toggle labels:** Monthly · Annual — save 15%

### Founding-school banner

**Mono label:** FOUNDING SCHOOLS · 10 PLACES

**Body:** The first ten schools get 40% off for twelve months, in exchange for a twelve-month commitment and a candid conversation every few weeks about what's broken. Starter $89, Professional $149, Enterprise $239 per month.

### Tiers

[`TIERS` from content.js. Professional flagged MOST POPULAR.]

**Under the cards:** Every plan includes: [`INCLUDED_IN_ALL` as an inline list]

### Comparison

**H2:** Line by line

[`COMPARISON` from content.js]

### Calculator

**H2:** Work out your own number

**Lead:** Move the sliders to match your school. The assumptions are written underneath so you can argue with them.

**Slider labels:** Students · Hours a week on manual grade and roster work · Hourly cost of that person's time

**Output labels (mono):** CURRENT MONTHLY COST · RECOMMENDED PLAN · ESTIMATED MONTHLY SAVING · PAYS FOR ITSELF IN

**Assumptions note:** [`ROI.assumptionsNote` from content.js]

### FAQ

**H2:** Questions we actually get

[`FAQS` from content.js]

---

## How it works

**H1:** How the sync works, in detail

**Lead:** Written for the person who has to approve it, not the person who has to build it.

### Before you start

You'll need one thing: a Google Workspace account for your school, and an administrator who can approve API access. If you have that, setup is a single call. If you're not sure whether your Workspace is set up for API access, tell us on that call and we'll walk through it together.

### The setup

[Vertical `Stepper`, five steps]

1. **We create a service account.** A Google Cloud service account for your domain, with domain-wide delegation switched on. This is the identity the sync uses. It is not a person, and it has no password to leak.
2. **You approve the scopes.** In your Workspace admin console, under Security → API controls, you paste the service account's client ID and the six scopes listed below. Nothing works until you do this, which is the point: access is granted by you, item by item, and can be revoked by you the same way.
3. **We connect your Smart Classroom Portal.** The credentials go into a single settings record, readable only by a System Manager. We press Test Connection and watch it come back green.
4. **We run the first import.** Courses, then rosters, then grades. This is the moment mismatched emails surface, and we fix them together while we're on the call.
5. **The schedule takes over.** From then on it runs every thirty minutes without anyone thinking about it.

### What syncs, and when

[`SYNC_TABLE` from content.js]

**Note:** Account changes go out to Google. Everything else comes in from Google. That asymmetry is deliberate: your student record system is the authority on who exists, and Classroom is the authority on what they scored.

### When something goes wrong

Networks fail and APIs rate-limit. The interesting question is not whether that happens but what the sync does when it does.

A naive integration treats "I didn't see that assignment this time" as "that assignment was deleted", and quietly removes real grades. Ours distinguishes three cases for every assignment:

- **The assignment is gone from Classroom.** Its grade rows are removed. This is a real deletion and it is meant to propagate.
- **The assignment is there, but we couldn't read its submissions.** Nothing is touched. The state is unknown, so the sync leaves it alone until the next run can say for certain.
- **The assignment is there and we read it cleanly.** Grades that no longer exist at source are cleared. A grade a teacher deliberately removed disappears; one that failed to load does not.

Rate limits are retried with a widening gap rather than hammered. A single bad row — a malformed date, an email with a typo — is logged and skipped rather than aborting the whole import. Two hundred good rows still land.

### What we can and cannot see

[`SCOPES` from content.js, in a mono table]

The coursework scope is read-only. There is no path by which this software changes a grade inside Google Classroom.

### Who owns the data

You do. It sits in your Smart Classroom Portal, which we host and maintain on your behalf. You can export any of it to CSV or Excel at any time, and you can take a full backup. If you leave, you keep the data and we delete our copies of your credentials.

**CTA:** `Book a 15-minute demo`

---

## Book a demo

**H1:** Book fifteen minutes

**Lead:** We'll ask what you're running now, show you the sync against a demo instance, and tell you whether it fits. If we don't hear back from you within one working day, chase us.

**Field labels:** Your name · Work email · School · Your role · Roughly how many students · What you're using now · Anything we should know before the call

**Field help — email:** So we can reply. We won't add you to a list.

**Field help — current stack:** Classroom, Smart Classroom Portal, spreadsheets, something else — whatever's true.

**Button:** `Request a demo`

**Success panel:**
**H3:** Got it.
1. You'll get a reply from a person within one working day.
2. We'll suggest two or three times, or you can send yours.
3. The call is fifteen minutes. If it needs to be longer, we'll book longer.

Something urgent in the meantime: info@smartclassroom.wiki

**Error state:** That didn't send. Nothing you typed is lost — try again, or email us at info@smartclassroom.wiki and we'll pick it up from there.

**Right column:**
- **No sales team.** You'll speak to someone who's worked on the integration.
- **Bring your admin.** The Workspace administrator's questions are the ones worth answering, and they're usually the ones we can answer fastest.
- **A no is fine.** If your setup doesn't suit this, we'd rather tell you in fifteen minutes than in month three.

---

## Legal stubs

**Privacy · H1:** Privacy policy

**Body:** Our full privacy policy and data processing addendum are being finalised ahead of launch. If you need to review them before then — and if you're a school, you should — email info@smartclassroom.wiki and we'll send the current drafts.

**Terms · H1:** Terms of service

**Body:** Our terms of service are being finalised ahead of launch. For a copy of the current draft, email info@smartclassroom.wiki.

---

## SEO metadata

| Route | Title | Meta description |
|---|---|---|
| `/` | Smart Classroom Portal — Google Classroom grades synced automatically | Sync courses, rosters, and grades from Google Classroom into Smart Classroom Portal automatically, every 30 minutes. Built for independent K–12 schools. From $149/month. |
| `/pricing` | Pricing — Smart Classroom Portal | Three plans, priced per school, all prices public. $149, $249, or $399 a month. 30-day money-back guarantee. |
| `/how-it-works` | How the sync works — Smart Classroom Portal | Setup takes about 30 minutes. Read-only Classroom access, careful reconciliation, your own Smart Classroom Portal. The detail, in plain language. |
| `/demo` | Book a demo — Smart Classroom Portal | Fifteen minutes with someone who built the integration. We'll tell you plainly whether it fits your school. |

**OG image:** `/og.png`, 1200×630. Placeholder for now: the wordmark on the paper background with the tagline in mono beneath. No stock photography of children — for a product handling student data, that reads badly and creates its own consent problem.
