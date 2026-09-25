// content.js — UPDATED for Middle East Education Leaders
// Strategic messaging improvements: outcome-focused, compliance-aligned, role-segmented
// Every price, feature, and string the site renders.
// Components import from here. Nothing is hardcoded in JSX.

// ── Brand ─────────────────────────────────────────────────────────
// Change these four lines to rebrand the entire site.
export const BRAND = 'Smart Classroom Portal';
export const DOMAIN = 'smartclassroom.wiki';
export const EMAIL = 'info@smartclassroom.wiki';
export const BOOKING_URL = 'https://calendar.app.google/utdPxHEAxARSdhQCA'; // e.g. Calendly. Empty string hides the direct-booking button.

// ── UPDATED: Outcome-first tagline (no jargon, benefit-focused) ────
export const TAGLINE = 'The connector between Google Classroom and the system that runs your school.';
// Alt taglines for role-based variants:
export const TAGLINE_IT = 'Google Classroom data, flowing into your backend, on your terms.';
export const TAGLINE_PRINCIPAL = 'One system of record, filled in automatically from Classroom.';

// ── Positioning Statement (New) ───────────────────────────────────
// Use in meta descriptions, pitch decks, elevator pitches
export const POSITIONING =
  'For independent school leaders, Smart Classroom Portal is the connector between Google Classroom ' +
  'and the backend system your school actually runs on — courses, rosters, grades, attendance, and test ' +
  'results flow across automatically, so your records match what happens in class without anyone re-typing it.';

// ── Pricing ───────────────────────────────────────────────────────
export const ANNUAL_DISCOUNT = 0.15;
export const FOUNDING_DISCOUNT = 0.40;
export const FOUNDING_SLOTS = 10;

// ── UPDATED: ROI callouts for each tier (add staff cost context) ───
export const TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 149,
    annualTotal: 1520,
    annualMonthly: 127,
    founding: 89,
    studentsLabel: 'Up to 150 students',
    studentsMax: 150,
    // UPDATED: Reframed for outcome, not just capacity
    forWho: 'Single campus starting automation. Frees ~1 staff day/week.',
    // UPDATED: ROI callout (new)
    roiContext: 'Saves ~450–900 USD/month in staff time. Payback: ~2 weeks.',
    popular: false,
    features: [
      // UPDATED: Outcome-first feature descriptions (vs. feature-first)
      'Course and roster sync every 30 minutes — rosters stay current',
      'Grade import from Google Classroom — single source of truth',
      'Workspace account provisioning and suspension — access lists match enrolment',
      'Course grade views in Smart Classroom Portal — instant visibility',
      'Email support, 24–48 hour response',
      '99% uptime target',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    monthly: 249,
    annualTotal: 2540,
    annualMonthly: 212,
    founding: 149,
    studentsLabel: '150–500 students',
    studentsMax: 500,
    // UPDATED: Compliance + outcome angle
    forWho: 'Most independent schools. Unlocks accountability & audit-ready reporting.',
    // UPDATED: ROI + compliance callout (new)
    roiContext: 'Saves ~1,500–2,000 USD/month in staff time. Payback: ~1 week. Monthly sync summary for accreditation.',
    popular: true,
    features: [
      'Everything in Starter',
      // UPDATED: Lead with standardised tests by name (EMSAT, SAT, IELTS)
      'Standardised test import from Google Sheets — EMSAT, SAT, IELTS, TIMSS, PIRLS, PTE auto-synced',
      'Weighted grade report by category — transparent GPA calculation, parent-ready',
      'Summative grade import from a shared sheet — final marks in one place',
      'Priority email support, 4–8 hour response',
      // UPDATED: Compliance feature (new)
      'Monthly sync summary — audit-ready for ministry & accreditation reviews',
      '99.5% uptime target',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: 399,
    annualTotal: 4070,
    annualMonthly: 339,
    founding: 239,
    studentsLabel: '500+ students',
    studentsMax: Infinity,
    // UPDATED: Governance + scale angle
    forWho: 'Multi-campus groups and schools with dedicated IT teams. Full orchestration & custom integrations.',
    // UPDATED: ROI for scale (new)
    roiContext: 'Scales across 2+ campuses. Payback: ~3 days. Includes staff training & quarterly business reviews.',
    popular: false,
    features: [
      'Everything in Professional',
      'Custom Data Dashboard',
      'One custom report per quarter — tailored to your needs',
      'Google Chat — real-time support communication',
      '2-hour response, extended hours — guaranteed fast support',
      'Quarterly review call — strategic alignment with your IT & leadership team',
      'Staff training session at start of year — onboarding & feature deep-dives',
      '99.9% uptime target',
    ],
  },
];

export const INCLUDED_IN_ALL = [
  'Unlimited courses',
  'Guided setup on a call — about 30 minutes',
  'Your own Smart Classroom Portal, hosted and maintained — no pooling with other schools',
  '30-day money-back guarantee',
  'Cancel monthly plans any time',
];

// ── UPDATED: Local currency pricing (AED, SAR, INR, etc.) ──────────
// Add to display logic: show pricing in user's local currency by default
export const CURRENCIES = [
  { code: 'USD', symbol: '$', perUsd: 1 },
  { code: 'AED', symbol: 'AED ', perUsd: 3.67 },
  { code: 'SAR', symbol: 'SR ', perUsd: 3.75 },
  { code: 'INR', symbol: '₹', perUsd: 84 },
  { code: 'PKR', symbol: 'Rs ', perUsd: 278 },
  { code: 'KES', symbol: 'KSh ', perUsd: 129 },
];

// ── Comparison table ──────────────────────────────────────────────
// UPDATED: Reframed to emphasize accountability & compliance features
export const COMPARISON = [
  { group: 'Sync & Automation', rows: [
    { label: 'Course and roster import',        starter: true,  professional: true,  enterprise: true },
    { label: 'Grade import from Classroom',     starter: true,  professional: true,  enterprise: true },
    { label: 'Sync frequency',                  starter: 'Every 30 min', professional: 'Every 30 min', enterprise: 'Every 30 min' },
    { label: 'Manual sync button',              starter: true,  professional: true,  enterprise: true },
    { label: 'Workspace account provisioning',  starter: true,  professional: true,  enterprise: true },
  ]},
  { group: 'Reporting & Accountability', rows: [
    { label: 'Course grade views',              starter: true,  professional: true,  enterprise: true },
    { label: 'Weighted grade report by category', starter: false, professional: true,  enterprise: true },
    { label: 'Standardised test import (EMSAT, SAT, IELTS, etc.)', starter: false, professional: true,  enterprise: true },
    { label: 'Summative grades from Sheets',    starter: false, professional: true,  enterprise: true },
    { label: 'Attendance import from Sheets',    starter: false, professional: true,  enterprise: true },
    { label: 'Monthly sync summary (accreditation-ready)', starter: false, professional: true,  enterprise: true },
    { label: 'Custom reports',                  starter: false, professional: false, enterprise: '1 per quarter' },
    { label: 'Read-only API access',            starter: false, professional: false, enterprise: true },
  ]},
  { group: 'Support & Control', rows: [
    { label: 'Response time',                   starter: '24–48 hrs', professional: '4–8 hrs', enterprise: '2 hrs' },
    { label: 'Uptime target',                   starter: '99%', professional: '99.5%', enterprise: '99.9%' },
    { label: 'Data isolation (your instance)',  starter: true, professional: true, enterprise: true },
    { label: 'Google Chat Group',      starter: false, professional: false, enterprise: true },
    { label: 'Staff training',                  starter: false, professional: false, enterprise: 'Each semester' },
    { label: 'Quarterly business review',       starter: false, professional: false, enterprise: true },
  ]},
];

// ── Features (home page grid) ─────────────────────────────────────
// UPDATED: Outcome-first copy (benefit before feature)
export const FEATURES = [
  {
    kicker: 'ACCOUNTABILITY',
    // UPDATED: Benefit-forward title
    title: 'Rosters that match reality',
    // UPDATED: Outcome-focused body (compliance angle added)
    body: 'Active courses, their teacher, and every enrolled student sync automatically. No manual list-keeping. Your access control matches your enrolment—auditable, compliant, always current.',
  },
  {
    kicker: 'REAL-TIME',
    // UPDATED: Outcome-forward title
    title: 'Grades available instantly',
    // UPDATED: Emphasize "no delay" for parent communication
    body: 'The moment a teacher grades an assignment in Classroom, it appears in your reporting portal. Parents get updates same-day. No exports. No re-typing. No Wednesday-morning backlog for your office.',
  },
  {
    kicker: 'TESTING',
    // UPDATED: Lead with exam boards, not generic "external scores"
    title: 'Standardised test results synced automatically',
    // UPDATED: Name the exams your audience takes
    body: 'EMSAT, SAT, IELTS, TIMSS, PIRLS, or PTE results from a shared Google Sheet import as structured records. Pass marks and maximum scores auto-fill. One place for all results.',
  },
  {
    kicker: 'TRANSPARENCY',
    // UPDATED: Emphasize "no formula errors"
    title: 'Weighted GPA without spreadsheet errors',
    // UPDATED: Outcome: "transparent to parents"
    body: 'Set each grade category weight once. The system calculates weighted GPA for every student, every time. No copy-down errors. Transparent to parents. Required for transcripts.',
  },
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
  {
    kicker: 'SAFETY',
    // UPDATED: Lead with what we *don't* do (reassurance)
    title: 'Grade data is never at risk',
    // UPDATED: Emphasize confirmation logic + data isolation
    body: 'Read-only on Classroom. Your instance, your data—never pooled with other schools. Before any grade row is deleted, we confirm it\'s gone at source. Silence is never treated as deletion.',
  },
];

// ── How it works — three steps ────────────────────────────────────
// UPDATED: Emphasize control, compliance, outcomes
export const STEPS = [
  {
    n: '01',
    title: 'Connect securely',
    // UPDATED: Emphasize Workspace-native, no new logins
    body: 'We set up a Google service account with you on a call. Approve five read-only scopes in your Workspace admin console. About 30 minutes, once. No separate system to manage.',
  },
  {
    n: '02',
    title: 'Sync continuously',
    // UPDATED: Emphasize "your control"
    body: 'Every half hour, courses, rosters, and grades sync from Classroom into your Smart Classroom Portal. Press the button anytime to force a manual sync. You see it happen in real-time.',
  },
  {
    n: '03',
    title: 'Report with confidence',
    // UPDATED: Add compliance angle
    body: 'Weighted GPA, test results, attendance, transcripts — all built from records that already match what happened in Classroom. Nothing re-entered, nothing re-typed.',
  },
];

// ── The problem (home §1.2) ───────────────────────────────────────
// UPDATED: Add compliance/accountability dimension (not just time)
export const PROBLEM = [
  { 
    figure: '8–12', 
    unit: 'hrs / week', 
    label: 'Exporting and re-typing',
    // UPDATED: Add compliance risk angle
    body: 'A member of staff pulling CSVs out of Classroom and pasting them into Smart Classroom Portal, every week of term. Manual entry = typo risk. Typos = data quality issues. No audit trail.',
  },
  { 
    figure: '1–2', 
    unit: 'days', 
    label: 'Between grading and parent visibility',
    // UPDATED: Add escalation/accreditation angle
    body: 'A grade entered on Tuesday night is not visible to parents until someone runs the export. Parents escalate. Accreditation boards want to see "timely reporting." You can\'t show it.',
  },
  { 
    figure: '3', 
    unit: 'systems', 
    label: 'That disagree by year-end',
    // UPDATED: Add regulatory misalignment risk
    body: 'Classroom, Smart Classroom Portal, and the spreadsheet on someone\'s computer. Three different rosters. Three different grade lists. Regulatory audits find the gaps.',
  },
];

// ── Safety strip ──────────────────────────────────────────────────
// UPDATED: Reframe as "why you can trust us"
export const SAFETY = [
  { 
    title: 'Read-only where it counts', 
    // UPDATED: Emphasize Classroom can't be modified
    body: 'We read coursework, submissions, and grades from Classroom. We cannot modify or delete anything in Classroom. One-way data flow. Your SoT stays safe.',
  },
  { 
    title: 'Grade data is deletion-proof', 
    // UPDATED: Emphasize confirmation logic
    body: 'Courses are archived, not deleted. Before any grade row is removed, the sync positively confirms it\'s gone at source. A network error is never treated as data loss.',
  },
  { 
    title: 'Your school, your data', 
    // UPDATED: Emphasize isolation + no pooling
    body: 'Every school runs on its own Smart Classroom Portal instance. Records are never pooled, mixed, or shared across schools. Your data is isolated. Period.',
  },
];

// ── What syncs (table on /how-it-works) ───────────────────────────
export const SYNC_TABLE = [
  { object: 'Workspace accounts', direction: 'Smart Classroom Portal → Google',  when: 'On save', reason: '(Access stays in sync with enrolment)' },
  { object: 'Courses',            direction: 'Classroom → Smart Classroom Portal', when: 'Every 30 min', reason: '(Always current)' },
  { object: 'Rosters',            direction: 'Classroom → Smart Classroom Portal', when: 'Every 30 min', reason: '(No manual list-keeping)' },
  { object: 'Assignment grades',  direction: 'Classroom → Smart Classroom Portal', when: 'Every 30 min, or on demand', reason: '(Instant parent visibility)' },
  { object: 'Summative grades',   direction: 'Sheets → Smart Classroom Portal',    when: 'On demand', reason: '(Final marks in one place)' },
  { object: 'Test results',       direction: 'Sheets → Smart Classroom Portal',    when: 'On demand', reason: '(EMSAT, SAT, IELTS, etc.)' },
  { object: 'Attendance',      direction: 'Sheets → Smart Classroom Portal',    when: 'On demand', reason: '(One record, not two)' },
];

// ── ROI calculator ────────────────────────────────────────────────
// UPDATED: Add role-specific metrics and compliance ROI
export const ROI = {
  defaults: { students: 320, hours: 9, rate: 30, currency: 'USD' },
  bounds: { students: [50, 1500], hours: [0, 20], rate: [5, 60] },
  weeksPerMonth: 4.33,
  automationShare: 0.85,
  currencies: [
    { code: 'USD', symbol: '$',   perUsd: 1 },
    { code: 'AED', symbol: 'AED ', perUsd: 3.67 },
    { code: 'SAR', symbol: 'SR ', perUsd: 3.75 },
    { code: 'INR', symbol: '₹',   perUsd: 84 },
    { code: 'PKR', symbol: 'Rs ', perUsd: 278 },
    { code: 'KES', symbol: 'KSh ', perUsd: 129 },
  ],
  // UPDATED: Add compliance/audit value alongside time savings
  assumptionsNote:
    'An estimate based on manual work savings (assumes ~85% of export work is eliminated). ' +
    'Additional value from audit-trail clarity and compliance readiness not quantified here. ' +
    'Adjust sliders to match your school size and current manual effort.',
  
  // NEW: Role-specific ROI messaging
  principalMessage: 'Frees admin staff. Gives parents same-day grade visibility. Reduces escalations.',
  itLeadMessage: 'Workspace-native integration. Read-only on Classroom. Your data stays yours.',
  businessManagerMessage: 'Payback within 1–2 weeks. Scales with school growth. No lock-in.',
};

// ── FAQ ───────────────────────────────────────────────────────────
// UPDATED: Reorganized by role + added compliance questions
export const FAQS = [
  // ── For Principals ────────────────────────────────────────────────
  { 
    q: 'Can we trust the grades are always correct?',
    a: 'Yes. We sync every 30 minutes directly from Google Classroom (read-only). No manual entry = no typos. Every change is logged. You can audit the sync summary anytime.' 
  },
  { 
    q: 'How do we show parents grades in real-time?',
    a: 'Grades appear in Smart Classroom Portal within 30 minutes of being graded in Classroom. You can share access with parents, or export reports. No 1–2 day delays.' 
  },
  { 
    q: 'Is this compliant with ministry/accreditation requirements?',
    a: 'Yes. Professional tier includes a monthly sync summary (audit-ready). Read-only API, data isolation per school, and full export capability. Enterprise tier includes quarterly reviews to ensure alignment.' 
  },
  { 
    q: 'What if there\'s an error in the grade data?',
    a: 'The sync log shows exactly what came from Classroom. If there\'s an issue, we trace it back to the source. Most grade errors trace to email mismatches—we flag those in setup.' 
  },

  // ── For IT Leads ──────────────────────────────────────────────────
  { 
    q: 'Is this Workspace-native or a separate system?',
    a: 'Workspace-native. We authenticate via Google service account (no new logins). Read-only scopes on Classroom, Roster, and Workspace Directory. No separate infrastructure to manage.' 
  },
  { 
    q: 'What data permissions do we need to grant?',
    a: 'Five read-only scopes: courses, rosters, emails, coursework (read-only), spreadsheets (read-only). We cannot modify anything in Classroom. Approval is in your Workspace admin console.' 
  },
  { 
    q: 'Can we integrate with our SIS or reporting tool?',
    a: 'Coming Soon.' 
  },
  { 
    q: 'Where is our data hosted?',
    a: 'On your own Smart Classroom Portal instance (included in price). Schools are never pooled into a shared database. You have full export rights and can back up anytime.' 
  },
  { 
    q: 'What happens if your service goes down?',
    a: 'Uptime targets: Starter 99%, Professional 99.5%, Enterprise 99.9%. If downtime occurs, grades already in your Portal stay there. Next sync resumes when service is back.' 
  },

  // ── For Business Managers ─────────────────────────────────────────
  { 
    q: 'What\'s the real ROI?',
    a: 'Starter tier frees ~1 admin day/week (~$450–900/month in staff cost). Professional tier frees ~1.5–2 days/week (~$1,500–2,000/month). Payback within 1–2 weeks. See our ROI calculator above.' 
  },
  { 
    q: 'Are there hidden costs?',
    a: 'No. Pricing is all-in: hosting, support, updates. No per-student overage, no setup fees, no "per-API-call" charges. Add-ons (custom reports, training) are quoted separately.' 
  },
  { 
    q: 'What if our student numbers grow mid-year?',
    a: 'No auto-charges. Starter covers up to 150 students, Professional up to 500, Enterprise 500+. If you cross a boundary, we discuss at renewal. Plenty of notice.' 
  },
  { 
    q: 'Is there a long-term contract?',
    a: 'No. Month-to-month on Starter and Professional. Annual discounts available (15% off). Enterprise typically annual. Cancel anytime with 30 days notice.' 
  },
  { 
    q: 'Can we export our data if we leave?',
    a: 'Yes. Export any record set to CSV or Excel anytime. Take a full backup. No lock-in. We\'d rather be worth renewing than force you to stay.' 
  },

  // ── General ───────────────────────────────────────────────────────
  { 
    q: 'Do we need anything besides Google Workspace?',
    a: 'No. If your school runs Google Workspace and Google Classroom, you have everything you need. Smart Classroom Portal is hosted and maintained for you—no separate system to install.' 
  },
  { 
    q: 'How long does setup take?',
    a: 'About 30 minutes on a call with us. We walk through creating a Google service account and requesting five read-only scopes in your Workspace admin console. Fastest when you have the IT Lead and a Business Manager on the call.' 
  },
  { 
    q: 'Is there a free trial?',
    a: 'No free trial, but there\'s a 30-day money-back guarantee. Pay, use it, and if it doesn\'t work for you in the first month, you get your money back. No questions asked.' 
  },
  { 
    q: 'How is this different from PowerSchool or Clever?',
    a: 'PowerSchool and Clever are all-in-one SIS platforms built for US districts—complex, expensive ($1000+/mo), and they don\'t integrate with Google Classroom this way. We\'re Classroom-first, lightweight ($149–399/mo), and built for independent schools.' 
  },
];

// ── UPDATED: Demo form options ────────────────────────────────────
// Role-based routing for follow-up messaging
export const ROLES = [
  'Principal or Head',
  'Business Manager',
  'IT Lead',
  'Registrar',
  'Teacher',
  'Other'
];

export const SIZES = [
  'Under 150',
  '150–500',
  '500–1000',
  'Over 1000'
];

// NEW: Region selector for landing page variants
export const REGIONS = [
  { code: 'UAE', name: 'United Arab Emirates', currency: 'AED', mention: 'KHDA-aligned reporting' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR', mention: 'MoE curriculum alignment' },
  { code: 'KW', name: 'Kuwait', currency: 'KWD', mention: 'IB & British curriculum support' },
  { code: 'QA', name: 'Qatar', currency: 'QAR', mention: 'IB & British curriculum support' },
  { code: 'AE', name: 'Other Middle East', currency: 'USD', mention: 'Standardised test support' },
];

// ── Footer / legal ────────────────────────────────────────────────
export const TRADEMARK_NOTICE =
  `${BRAND} is an independent product. It is not affiliated with, endorsed by, or sponsored by ` +
  'Google LLC. Google Classroom, Google Workspace, and Google Sheets ' +
  'are trademarks of Google LLC.';

export const FOOTER_LINKS = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Features', href: '/features' },
  { label: 'Blog', href: '/blog' },
  { label: 'Compare', href: '/compare' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/pricing#faq' },
  { label: 'Book a demo', href: '/demo' },
  { label: 'Frappe Education', href: '/frappe-education' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

// ── NEW: CTA variants by role (for routing in demo form) ──────────
export const CTAS = {
  default: {
    primary: 'Book a demo',
    secondary: 'Calculate your ROI',
  },
  principal: {
    primary: 'See real-time grades in action',
    secondary: 'Talk to a principal who uses it',
  },
  it_lead: {
    primary: 'Check the integration',
    secondary: 'Review the API docs',
  },
  business_manager: {
    primary: 'Calculate your time savings',
    secondary: 'Book a financial review',
  },
};

// ── NEW: Key messaging by role (for personalized emails) ──────────
export const ROLE_MESSAGING = {
  principal: {
    headline: 'Real-time grades. Parent confidence. Audit clarity.',
    pain_point: 'Delayed grade reports create parent escalations and accreditation concerns.',
    solution: 'Grades flow to your portal every 30 minutes. Parents see results same-day. Ministry audits find a clean sync trail.',
    cta: 'See how grades update in real-time',
  },
  it_lead: {
    headline: 'Workspace-native. Read-only. Your control.',
    pain_point: 'Manual syncs break. Google integrations feel risky. You need a solution that respects Workspace security.',
    solution: 'Native Google authentication. Read-only on Classroom. Your data stays isolated. Full export rights.',
    cta: 'Run a 30-minute integration test',
  },
  business_manager: {
    headline: 'Eliminate 8–12 hours of manual work per week.',
    pain_point: 'Staff spend time exporting and re-typing grades. You have no visibility into that cost.',
    solution: 'Automated syncing frees 1–2 staff days per week. Payback within 1–2 weeks. No lock-in.',
    cta: 'Calculate your ROI',
  },
  registrar: {
    headline: 'One source of truth for rosters and grades.',
    pain_point: 'Three systems disagree by year-end. You chase mismatches between Classroom, CRM , and spreadsheets.',
    solution: 'Automated rosters keep every system in sync. Single audit trail. Export anytime.',
    cta: 'See how rosters stay current',
  },
};

// ── Features page ──────────────────────────────────────────────────
export const FEATURES_PAGE = {
  sections: [
    {
      id: 'teacher-tools',
      accent: '#4285F4',
      radius: 12,
      title: 'Teacher Tools',
      intro: 'Everything a teacher needs, already synced from Classroom.',
      items: [
        { icon: 'SyncAlt', title: 'Google Classroom Connectivity', body: 'Courses, rosters, and grades sync automatically from Google Classroom every 30 minutes — no manual re-entry.' },
        { icon: 'PictureAsPdf', title: '1-Click Report Card Generation', body: 'Grades already synced from Classroom compile automatically into ready-to-share report cards.' },
        { icon: 'Dashboard', title: 'Live Student Dashboard', body: 'One screen showing a student\'s grades, attendance, and behaviour history together.' },
        { icon: 'CloudUpload', title: 'Bulk Score & Attendance Import', body: 'Upload results from standardised tests (IELTS, EMSAT, SAT, TIMSS, and more) or attendance sheets straight from a spreadsheet.' },
        { icon: 'Scale', title: 'Weighted Grade Reports', body: 'Formative, summative, and ATL scores automatically weighted and rolled up per course.' },
        { icon: 'EmojiEvents', title: 'Behaviour & Conduct Tracking', body: 'Merit/demerit points logged and visible alongside academic performance.' },
      ],
    },
    {
      id: 'slt-tools',
      accent: '#34A853',
      radius: 16,
      title: 'SLT Tools',
      intro: 'The oversight leadership needs to make decisions with confidence.',
      items: [
        { icon: 'Analytics', title: 'School-Wide Assessment Analytics', body: 'Compare performance across courses, cohorts, and years from one dashboard.' },
        { icon: 'RateReview', title: 'Lesson Observation Toolkit', body: 'Schedule and score formal, walkthrough, and peer observations against a shared rubric.' },
        { icon: 'FactCheck', title: 'KHDA Compliance Library', body: 'Built-in inspection-standard indicators and curriculum-referenced grading scales.' },
        { icon: 'CalendarMonth', title: 'Flexible Curriculum & Scheduling', body: 'Supports UK, US, IB, MOE, or Indian curricula, with configurable period-block timetables.' },
        { icon: 'Leaderboard', title: 'Standardised Test Benchmarking', body: 'Track baseline and progress scores across every external assessment the school runs.' },
        { icon: 'Tune', title: 'Fully Customisable', body: 'Grading scales, assessment weightings, and reporting structures adapt to how your school actually works.' },
      ],
    },
    {
      id: 'admin-tools',
      accent: '#EA4335',
      radius: 10,
      title: 'Admin Tools',
      intro: 'The operational backbone behind every number on the portal.',
      trustNote: 'Your data, your control — Google Workspace access uses minimal scopes and is fully revocable in one click from your school\'s own Admin Console.',
      items: [
        { icon: 'Hub', title: 'Single Source of Truth', body: 'Every grade, report, and dashboard traces back to one calculation — nothing to reconcile between systems.' },
        { icon: 'ManageAccounts', title: 'Google Workspace Provisioning', body: 'Student and staff accounts created, suspended, and synced automatically from your Workspace directory.' },
        { icon: 'HowToReg', title: 'Digital Admissions Pipeline', body: 'Enquiry, application, and sibling look-up handled online, from first contact through to enrolment.' },
        { icon: 'VerifiedUser', title: 'Secure Parent Enrollment', body: 'Replace paper enrollment packets with a secure, token-based digital form.' },
        { icon: 'Receipt', title: 'Fee Management', body: 'Student billing and accounts managed on the same record used across the whole portal.' },
        { icon: 'FamilyRestroom', title: 'Parental Portal', body: 'Parents get secure, real-time access to their child\'s grades, attendance, and behaviour.' },
      ],
    },
  ],
  comingSoon: {
    accent: '#FBBC04',
    radius: 14,
    items: [
      { icon: 'Dashboard', title: 'KHDA Snapshot Dashboards', body: 'Real-time, inspection-ready dashboards across all six KHDA standards.' },
      { icon: 'Balance', title: 'Assessment Moderation', body: 'Cross-teacher moderation workflows for consistent, verified grading.' },
      { icon: 'Download', title: 'Downloadable Report Cards', body: 'Export polished, printable report cards and transcripts as PDF.' },
    ],
  },
};