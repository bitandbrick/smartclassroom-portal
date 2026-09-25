# Update content.js — reposition around "connector," add missing coverage

Edit `content.js` only. Do not touch component/JSX files, styles, or pricing numbers.
Every change below is a find-and-replace or an addition to an existing array — no
structural changes, no new exports beyond what's listed.

---

## 1. Tagline & positioning block

Replace these three lines:

```js
export const TAGLINE = 'Grades flow automatically. Accountability stays clear.';
export const TAGLINE_IT = 'Google Classroom data. Your control. Compliant reporting.';
export const TAGLINE_PRINCIPAL = 'Real-time grades for every student. Audit-ready reports for every parent.';
```

with:

```js
export const TAGLINE = 'The connector between Google Classroom and the system that runs your school.';
export const TAGLINE_IT = 'Google Classroom data, flowing into your backend, on your terms.';
export const TAGLINE_PRINCIPAL = 'One system of record, filled in automatically from Classroom.';
```

Replace the `POSITIONING` block:

```js
export const POSITIONING = 
  'For independent school leaders in UAE and Middle East, Smart Classroom Portal is the ' +
  'automated grade integrity system that eliminates manual work, ensures compliance-ready ' +
  'reporting, and keeps parents informed—built on Google Workspace you already trust.';
```

with:

```js
export const POSITIONING =
  'For independent school leaders, Smart Classroom Portal is the connector between Google Classroom ' +
  'and the backend system your school actually runs on — courses, rosters, grades, attendance, and test ' +
  'results flow across automatically, so your records match what happens in class without anyone re-typing it.';
```

---

## 2. FEATURES — add a "connector" card and an attendance card

In the `FEATURES` array, replace the `GOVERNANCE` object:

```js
  {
    kicker: 'GOVERNANCE',
    title: 'Access control follows enrolment',
    body: 'Student joins → Google account auto-created. Student leaves → account auto-suspended. Your access list matches your enrolment list. Auditable. Always in sync. Never drifting.',
  },
```

with these two objects (keeps the account-provisioning point, but leads with the connector framing and adds attendance, which had no card at all):

```js
  {
    kicker: 'INTEGRATION',
    title: 'One connector, not another silo',
    body: 'Classroom stays Classroom. Your backend stays your backend. Smart Classroom Portal sits between them and keeps records, rosters, and access in step — nothing to log into separately, nothing new for teachers to learn.',
  },
  {
    kicker: 'ATTENDANCE',
    title: 'Attendance, without a second spreadsheet',
    body: 'Bring attendance in the same way test scores and summative grades come in — from a shared sheet, matched to the right student and class automatically.',
  },
  {
    kicker: 'GOVERNANCE',
    title: 'Access control follows enrolment',
    body: 'Student joins → Google account auto-created. Student leaves → account auto-suspended. Your access list matches your enrolment list.',
  },
```

(Net effect: FEATURES grid goes from 6 cards to 7. If the layout assumes a fixed grid size — e.g. a 3-column CSS grid expecting a multiple of 3 — flag that back rather than silently dropping one of the three new/edited cards.)

---

## 3. SYNC_TABLE — add the missing attendance row

In the `SYNC_TABLE` array, add this row after the `Test results` row:

```js
  { object: 'Attendance',      direction: 'Sheets → Smart Classroom Portal',    when: 'On demand', reason: '(One record, not two)' },
```

---

## 4. COMPARISON — add attendance to the Reporting & Accountability group

In the `COMPARISON` array, inside the `'Reporting & Accountability'` group's `rows`, add this row (after `Summative grades from Sheets` is a good spot):

```js
    { label: 'Attendance import from Sheets',    starter: false, professional: true,  enterprise: true },
```

---

## 5. STEPS — soften step 03's closing line

Replace:

```js
    body: 'Weighted GPA, standardised test results, transcripts, monthly sync summaries—all built from records already verified correct. Audit-ready. Parent-ready. Accreditation-ready.',
```

with:

```js
    body: 'Weighted GPA, test results, attendance, transcripts — all built from records that already match what happened in Classroom. Nothing re-entered, nothing re-typed.',
```

---

## Not in scope for this pass (flagging, not asking you to touch)

These lines make claims stronger than what's actually built today (per the current
gsuite_sync feature set) and are worth a dedicated pass before anything close to a
real sales conversation — but leave them as-is for now since this is still a
placeholder/demo site:

- FAQ answers under "Is this compliant with ministry/accreditation requirements?"
- `REGIONS`'s `mention` field (`'KHDA-aligned reporting'`, `'MoE curriculum alignment'`)
- `ROLE_MESSAGING` entries that repeat "ministry audits," "accreditation," "audit trail"

No action needed on these right now — just don't let them get load-bearing in an
actual pitch until the reporting/compliance layer is real.
