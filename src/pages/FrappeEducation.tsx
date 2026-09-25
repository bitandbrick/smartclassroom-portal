import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CodeIcon from '@mui/icons-material/Code';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import GroupsIcon from '@mui/icons-material/Groups';
import ExtensionIcon from '@mui/icons-material/Extension';
import SecurityIcon from '@mui/icons-material/Security';
import Section from '../components/Section';
import { BRAND } from '../content.js';

const BENEFITS = [
  {
    icon: <CodeIcon fontSize="small" />,
    kicker: 'SOURCE ACCESS',
    title: 'Full source code access',
    body: 'Every line of Frappe, ERPNext, and the education modules is yours to read, modify, and extend. No black boxes, no hidden logic, no "trust us."',
  },
  {
    icon: <CloudDoneIcon fontSize="small" />,
    kicker: 'DEPLOYMENT',
    title: 'Deploy anywhere',
    body: 'Run on Frappe Cloud, on your own servers, or in a Docker container. Your infrastructure, your choice. Move between them without losing data.',
  },
  {
    icon: <LockOpenIcon fontSize="small" />,
    kicker: 'FREEDOM',
    title: 'No vendor lock-in',
    body: 'AGPL v3 licensed. You are never trapped by a proprietary vendor. If we disappear tomorrow, your school keeps running on the same code.',
  },
  {
    icon: <GroupsIcon fontSize="small" />,
    kicker: 'COMMUNITY',
    title: 'Active global community',
    body: 'Thousands of developers contribute to Frappe and ERPNext worldwide. Bug fixes, security patches, and new features arrive continuously — not when a vendor decides.',
  },
  {
    icon: <ExtensionIcon fontSize="small" />,
    kicker: 'ARCHITECTURE',
    title: 'Modular app architecture',
    body: 'Each module is a separate Frappe app. Install what you need, skip what you don\'t. Update one module without touching the rest. Build your own.',
  },
  {
    icon: <SecurityIcon fontSize="small" />,
    kicker: 'SECURITY',
    title: 'Enterprise-grade security',
    body: 'Role-based access control, audit trails, encryption at rest. Inherited from ERPNext\'s battle-tested security model, proven across thousands of deployments.',
  },
];

const TECH_STACK = ['Frappe Framework', 'ERPNext', 'Python', 'MariaDB', 'Vue.js', 'REST API'];

const CODE_SNIPPET = `# Smart Classroom Portal — built on Frappe
app_name = "smart_classroom_portal"
app_publisher = "Smart Classroom"
app_description = "Google Classroom sync for schools"
app_version = "1.0.0"

# Extends Frappe Education with Classroom sync
required_apps = ["frappe", "education"]

# Education-specific hooks
doc_events = {
  "Student": {
    "validate": "scp.student.validate_enrollment",
    "on_update": "scp.student.sync_to_classroom"
  },
  "Program Enrollment": {
    "on_submit": "scp.enrollment.create_roster"
  }
}

# Scheduled sync with Google Classroom
scheduler_events = {
  "all": [
    "scp.sync.pull_courses",
    "scp.sync.pull_grades"
  ]
}`;

export default function FrappeEducation() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <Section maxWidth="lg" bg="wash" noRule>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="overline" color="primary" sx={{ display: 'block', mb: 2 }}>
              Open Source · Frappe Framework
            </Typography>
            <Typography variant="h1" component="h1" sx={{ mb: 3 }}>
              The open-source foundation powering your school's records
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mb: 4 }}>
              {BRAND} is built on Frappe Education — the open-source education ERP that schools
              worldwide self-host and extend. You own your data, you can modify anything, and you
              are never locked to a vendor. We add the Google Classroom sync layer on top.
            </Typography>
            <Button variant="contained" size="large" component={RouterLink} to="/demo">
              Book a demo
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  px: 2, py: 1,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.default',
                  display: 'flex', alignItems: 'center', gap: 1,
                }}
              >
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'error.main', opacity: 0.6 }} />
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'warning.main', opacity: 0.6 }} />
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main', opacity: 0.6 }} />
                <Typography className="mono" variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                  hooks.py
                </Typography>
              </Box>
              <Box
                component="pre"
                sx={{
                  margin: 0, p: 2,
                  fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
                  fontSize: '0.72rem', lineHeight: 1.7,
                  overflow: 'auto',
                  color: 'text.primary',
                }}
              >
                <code>{CODE_SNIPPET}</code>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Section>

      {/* ── What is Frappe Education? ──────────────────────────────── */}
      <Section maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h2" component="h2" sx={{ mb: 3 }}>
              What is Frappe Education?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 520 }}>
              Frappe is a full-stack Python and JavaScript framework for building business
              applications. ERPNext extends it with accounting, HR, procurement, and 30+ other
              modules. Frappe Education adds the student information system — admissions,
              attendance, fees, examinations, and academic planning.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520 }}>
              {BRAND} sits on top of all three. We add the Google Classroom sync layer — courses,
              rosters, and grades flow from Classroom into your Frappe instance automatically,
              so your records always match what happens in class.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              {[
                {
                  layer: 'Frappe Framework',
                  desc: 'Python + JavaScript full-stack framework. REST APIs, role-based access, audit trails.',
                },
                {
                  layer: 'ERPNext',
                  desc: 'Accounting, HR, payroll, procurement, asset management, CRM, and 30+ more modules.',
                },
                {
                  layer: 'Frappe Education',
                  desc: 'Student lifecycle, attendance, fee management, examinations, academic planning.',
                },
                {
                  layer: BRAND,
                  desc: 'Google Classroom sync — courses, rosters, grades, and Workspace accounts, automated.',
                },
              ].map((item, i) => (
                <Box
                  key={item.layer}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    p: 2,
                    ml: i * 2,
                    bgcolor: i === 3 ? 'background.default' : 'background.paper',
                  }}
                >
                  <Typography variant="overline" color={i === 3 ? 'primary' : 'text.secondary'}>
                    {`Layer ${i + 1}`}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, mt: 0.5 }}>{item.layer}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {item.desc}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Section>

      {/* ── Benefits grid ───────────────────────────────────────────── */}
      <Section maxWidth="lg" bg="wash">
        <Typography variant="h2" component="h2" sx={{ mb: 1, textAlign: 'center' }}>
          Why open source matters for your school
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 6, maxWidth: 560, mx: 'auto' }}>
          Frappe and ERPNext give you a truly open, extensible, and future-proof platform.
          Here is what that means in practice.
        </Typography>
        <Grid container spacing={3}>
          {BENEFITS.map((b) => (
            <Grid key={b.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box
                    sx={{
                      width: 36, height: 36,
                      border: '1px solid', borderColor: 'divider',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      mb: 2, color: 'primary.main',
                    }}
                  >
                    {b.icon}
                  </Box>
                  <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                    {b.kicker}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>{b.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{b.body}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* ── Tech stack ──────────────────────────────────────────────── */}
      <Section maxWidth="lg">
        <Typography variant="h2" component="h2" sx={{ mb: 1, textAlign: 'center' }}>
          Built on battle-tested technology
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 5, maxWidth: 520, mx: 'auto' }}>
          Every layer is open source, proven in production, and maintained by an active community.
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" justifyContent="center" useFlexGap>
          {TECH_STACK.map((tech) => (
            <Box
              key={tech}
              sx={{
                border: '1px solid', borderColor: 'primary.main',
                px: 2.5, py: 1,
              }}
            >
              <Typography
                className="mono"
                variant="caption"
                sx={{ color: 'primary.main', fontSize: '0.78rem', letterSpacing: '0.06em' }}
              >
                {tech}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Section>

      {/* ── Closing CTA ────────────────────────────────────────────── */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 6, md: 10 },
        }}
      >
        <Box sx={{ maxWidth: 800, mx: 'auto', px: { xs: 2, sm: 3 }, textAlign: 'center' }}>
          <Typography variant="h3" component="h3" sx={{ color: 'primary.contrastText', mb: 2 }}>
            {BRAND}. Powered by open source.
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mb: 4, maxWidth: 520, mx: 'auto' }}>
            Join schools worldwide who chose open source for complete ownership,
            unlimited customisation, and zero vendor lock-in.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              component={RouterLink}
              to="/pricing"
              sx={{ bgcolor: 'common.white', color: 'primary.main', '&:hover': { bgcolor: 'common.white', opacity: 0.9 } }}
            >
              See pricing
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={RouterLink}
              to="/demo"
              sx={{ borderColor: 'rgba(255,255,255,0.5)', color: 'common.white', '&:hover': { borderColor: 'common.white', bgcolor: 'transparent' } }}
            >
              Book a demo
            </Button>
          </Stack>
          <Typography variant="caption" sx={{ display: 'block', mt: 4, color: 'rgba(255,255,255,0.5)' }}>
            Frappe and ERPNext are independent open-source projects. {BRAND} is not affiliated with Frappe or ERPNext.
          </Typography>
        </Box>
      </Box>
    </>
  );
}
