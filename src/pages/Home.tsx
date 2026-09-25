import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import FunnelFlow from '../components/FunnelFlow';
import Section from '../components/Section';
import { PROBLEM, STEPS, FEATURES, SAFETY } from '../content.js';

export default function Home() {
  return (
    <>
      {/* ── 1.1 Hero ── */}
      <Section>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
              Google Classroom → Smart Classroom Portal
            </Typography>
            <Typography variant="h1" component="h1" sx={{ mb: 3 }}>
              Nobody should be re-typing{' '}
              <Box
                component="span"
                sx={[
                  { display: 'inline', pb: 0.25 },
                  (t) => ({ borderBottom: `3px solid ${t.palette.ledger.marker}` }),
                ]}
              >
                grades on a Sunday.
              </Box>
            </Typography>
            <Typography className="hero-summary" variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 520 }}>
              Combine the teaching power of Google Classroom with seamless administrative automation. Smart Classroom Portal automatically syncs courses, rosters, and grades to your student records every 30 minutes. Teachers keep their current workflows, and your office stops managing duplicate spreadsheets.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
              <Button variant="contained" size="large" component={RouterLink} to="/demo">
                Book a 15-minute demo
              </Button>
              <Button variant="outlined" size="large" component={RouterLink} to="/pricing">
                See pricing
              </Button>
            </Stack>
            <Typography className="mono" variant="caption" color="text.secondary">
              30-DAY MONEY-BACK GUARANTEE · NO CARD TO START · SETUP IN ABOUT 30 MINUTES
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <FunnelFlow />
          </Grid>
        </Grid>
      </Section>

      {/* ── 1.2 The problem ── */}
      <Section>
        <Typography variant="h2" component="h2" sx={{ mb: 5 }}>
          The export nobody wants to own
        </Typography>
        <Grid container spacing={{ xs: 2, md: 3 }}>
          {PROBLEM.map((item) => (
            <Grid key={item.label} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  p: 3,
                  height: '100%',
                }}
              >
                <Typography className="mono" variant="h4" sx={{ fontWeight: 500, mb: 1 }}>
                  {item.figure}
                </Typography>
                <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                  {item.unit}
                </Typography>
                <Typography variant="h6" sx={{ mb: 1 }}>{item.label}</Typography>
                <Typography variant="body2" color="text.secondary">{item.body}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
          Estimates, based on what schools tell us on demo calls. Put your own numbers in —{' '}
          <Link component={RouterLink} to="/pricing">the calculator on the pricing page</Link>{' '}
          does the arithmetic.
        </Typography>
      </Section>

      {/* ── 1.3 How it works — condensed ── */}
      <Section>
        <Typography variant="h2" component="h2" sx={{ mb: 5 }}>
          Three things happen, then it keeps happening
        </Typography>
        <Grid container spacing={{ xs: 2, md: 4 }}>
          {STEPS.map((step) => (
            <Grid key={step.n} size={{ xs: 12, md: 4 }}>
              <Box sx={{ pt: 1 }}>
                <Typography className="mono" variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                  {step.n}
                </Typography>
                <Typography variant="h5" sx={{ mb: 1.5 }}>{step.title}</Typography>
                <Typography variant="body2" color="text.secondary">{step.body}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mt: 4 }}>
          <Link component={RouterLink} to="/how-it-works">
            <Typography variant="body2" sx={{ fontWeight: 500 }}>Read the setup in detail →</Typography>
          </Link>
        </Box>
      </Section>

      {/* ── 1.4 Features ── */}
      <Section>
        <Typography variant="h2" component="h2" sx={{ mb: 5 }}>
          What it actually does
        </Typography>
        <Box
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
          }}
        >
          {FEATURES.map((feature, i) => (
            <Box
              key={feature.kicker}
              sx={{
                p: 3,
                borderRight: { xs: 'none', sm: i % 3 !== 2 ? '1px solid' : 'none', md: i % 3 !== 2 ? '1px solid' : 'none' },
                borderBottom: i < FEATURES.length - 1 ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              <Typography className="mono" variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                {feature.kicker}
              </Typography>
              <Typography variant="h6" sx={{ mb: 1 }}>{feature.title}</Typography>
              <Typography variant="body2" color="text.secondary">{feature.body}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      {/* ── 1.5 Safety strip ── */}
      <Section bg="wash">
        <Typography variant="h2" component="h2" sx={{ mb: 5 }}>
          Careful by default
        </Typography>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {SAFETY.map((item, i) => {
            const icons = [
              <LockOutlinedIcon key="0" sx={{ fontSize: 28, color: 'text.secondary' }} />,
              <ArchiveOutlinedIcon key="1" sx={{ fontSize: 28, color: 'text.secondary' }} />,
              <DnsOutlinedIcon key="2" sx={{ fontSize: 28, color: 'text.secondary' }} />,
            ];
            return (
              <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  {icons[i]}
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.body}</Typography>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Section>

      {/* ── 1.6 Closing CTA ── */}
      <Section noRule>
        <Stack spacing={3} alignItems="center" sx={{ textAlign: 'center', py: { xs: 4, md: 8 } }}>
          <Typography variant="h2" component="h2" sx={{ maxWidth: 600 }}>
            Fifteen minutes, and you'll know if it fits
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
            We'll look at your Google Classroom setup, your Admin Console, and tell you plainly whether this helps. If it doesn't, we'll say so — a school running the wrong tool is worse for us than a school running none.
          </Typography>
          <Button variant="contained" size="large" component={RouterLink} to="/demo">
            Book a 15-minute demo
          </Button>
          <Typography className="mono" variant="caption" color="text.secondary">
            NO SLIDES. NO SALES TEAM.
          </Typography>
        </Stack>
      </Section>
    </>
  );
}
