import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import RemoveIcon from '@mui/icons-material/Remove';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

type CellStatus = 'yes' | 'partial' | 'no' | 'info' | 'confirm';

interface Cell {
  status: CellStatus;
  text: string;
  source?: string;
}

interface Row {
  label: string;
  scp: Cell;
  orison: Cell;
  edunation: Cell;
}

const ROWS: Row[] = [
  {
    label: 'Published pricing',
    scp: {
      status: 'yes',
      text: 'Exact monthly tiers on our Pricing page — no sales call needed to see a number.',
    },
    orison: {
      status: 'no',
      text: 'Not published.'
    },
    edunation: {
      status: 'no',
      text: 'Not published.'
    },
  },
  {
    label: 'Setup / onboarding fee',
    scp: { status: 'no', text: 'None.' },
    orison: { status: 'no', text: 'Includes an additional setup fee.'
  },
    edunation: {
      status: 'no',
      text: 'Setup fee included in the plan.'
    },
  },
  {
    label: 'Contract terms',
    scp: { status: 'yes', text: 'Month-to-month, cancel anytime.' },
    orison: { status: 'no', text: 'Billed Annually.', source: 'https://orisonsoftware.com' },
    edunation: {
      status: 'no',
      text: 'Billed Annually.',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Free trial',
    scp: { status: 'info', text: 'Plan starts at $89 with 30-day money back garuntee' },
    orison: { status: 'no', text: 'Not Avaialble.', source: 'https://orisonsoftware.com' },
    edunation: {
      status: 'yes',
      text: '30-day trial available on request, with full Premium features.',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Billing model',
    scp: { status: 'yes', text: 'Flat Pricing starting at $89' },
    orison: { status: 'no', text: 'Custom Quote.', source: 'https://orisonsoftware.com' },
    edunation: {
      status: 'yes',
      text: 'Per enrolled student.',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Google Classroom sync',
    scp: {
      status: 'yes',
      text: 'Live and automatic — rosters, coursework, and grades pulled directly from Google Classroom every 30 minutes, no manual export/import.',
    },
    orison: {
      status: 'no',
      text: 'No Integration to Google Classroom.',
      source: 'https://orisonsoftware.com',
    },
    edunation: {
      status: 'no',
      text: 'No Integration to Google Classroom. Proprietary LMS',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Reporting / dashboards',
    scp: {
      status: 'yes',
      text: 'Inspection Ready Dashboard available.',
    },
    orison: {
      status: 'no',
      text: 'No BI/Analytics dashboard.',
      source: 'https://orisonsoftware.com',
    },
    edunation: {
      status: 'no',
      text: 'Proprietary reporting module ("INSIGHT").',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Platform',
    scp: {
      status: 'yes',
      text: 'Built on open source. Data owned by School',
    },
    orison: {
      status: 'no',
      text: 'Proprietary, custom-built per client.',
      source: 'https://orisonsoftware.com',
    },
    edunation: {
      status: 'no',
      text: 'Proprietary "EdunationOS" platform.',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Data export / lock-in',
    scp: {
      status: 'yes',
      text: 'Full export any time.',
    },
    orison: { status: 'no', text: 'Proprietary OS.', source: 'https://orisonsoftware.com' },
    edunation: {
      status: 'partial',
      text: 'Proprietary OS',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Inspection readiness',
    scp: {
      status: 'partial',
      text: 'Coming Soon.',
    },
    orison: {
      status: 'no',
      text: 'No dedicated KHDA/DSIB inspection-prep tool.',
      source: 'https://orisonsoftware.com',
    },
    edunation: {
      status: 'yes',
      text: 'Has a dedicated module.',
      source: 'https://edu-nation.net',
    },
  },
  {
    label: 'Parent portal',
    scp: { status: 'yes', text: 'Included.'},
    orison: { status: 'yes', text: 'Included.'},
    edunation: { status: 'yes', text: 'Included'},
  },

];

const PRODUCTS = [
  { key: 'scp', name: 'Smart Classroom Portal', source: '' },
  { key: 'orison', name: 'Orison ERP', source: 'https://orisonsoftware.com' },
  { key: 'edunation', name: 'Edunation', source: 'https://edu-nation.net' },
] as const;

const PRINCIPAL_CARDS = [
  {
    title: 'Pricing you can budget today',
    text: 'You can put a real number in next year\'s budget today — not after three sales calls and a custom quote.',
    color: '#4285F4',
  },
  {
    title: 'Teachers keep using Classroom',
    text: 'Your teachers keep working the way they already do in Classroom. Nothing new to train them on, nothing to re-enter by hand.',
    color: '#34A853',
  },
  {
    title: 'Your data leaves with you',
    text: 'If you ever want to leave, your data leaves with you. Nothing is held hostage in a closed, proprietary database.',
    color: '#FBBC04',
  },
  {
    title: 'Honest about the gaps',
    text: 'If inspection-prep tooling matters to you today, Edunation has a live product for that (ACTUS). Ours is on the roadmap, not yet shipped — we\'d rather tell you that now than after you\'ve signed.',
    color: '#EA4335',
  },
];

function StatusIcon({ status }: { status: CellStatus }) {
  if (status === 'yes') return <CheckIcon sx={{ fontSize: 18, color: '#34A853' }} aria-label="full support" />;
  if (status === 'partial') return <RemoveIcon sx={{ fontSize: 18, color: '#FBBC04' }} aria-label="partial support" />;
  if (status === 'no') return <CloseIcon sx={{ fontSize: 16, color: 'text.disabled' }} aria-label="not supported" />;
  return <HelpOutlineIcon sx={{ fontSize: 16, color: 'text.disabled' }} aria-label="not stated" />;
}

function CellContent({ cell }: { cell: Cell }) {
  return (
    <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ flex: 1 }}>
      <Box sx={{ flexShrink: 0, mt: 0.25 }}>
        <StatusIcon status={cell.status} />
      </Box>
      <Typography
        variant="body2"
        sx={{
          lineHeight: 1.5,
          color: cell.status === 'confirm' ? 'text.disabled' : 'text.primary',
          fontStyle: cell.status === 'confirm' ? 'italic' : 'normal',
        }}
      >
        {cell.text}
        {cell.source && (
          <Link
            href={cell.source}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex',
              verticalAlign: 'middle',
              ml: 0.5,
              borderBottom: 'none',
              color: 'text.secondary',
              '&:hover': { borderBottom: 'none', color: 'primary.main' },
            }}
          >
            <OpenInNewIcon sx={{ fontSize: 13 }} />
          </Link>
        )}
      </Typography>
    </Stack>
  );
}

function DesktopTable() {
  return (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <Box
        component="table"
        sx={{
          width: '100%',
          borderCollapse: 'collapse',
          '& th, & td': {
            borderBottom: '1px solid',
            borderColor: 'divider',
            p: 2,
            verticalAlign: 'top',
            textAlign: 'left',
          },
          '& thead th': {
            position: 'sticky',
            top: 0,
            zIndex: 1,
            bgcolor: 'background.paper',
          },
          '& tbody th': {
            position: 'sticky',
            left: 0,
            bgcolor: 'background.paper',
            zIndex: 1,
            borderRight: '1px solid',
            borderColor: 'divider',
            fontWeight: 600,
            fontSize: '0.85rem',
            minWidth: 180,
            maxWidth: 220,
          },
          '& thead th:first-of-type': {
            borderRight: '1px solid',
            borderColor: 'divider',
            zIndex: 2,
          },
        }}
      >
        <thead>
          <Box component="tr">
            <Box component="th">
              <Typography variant="overline" color="text.secondary">Feature</Typography>
            </Box>
            {PRODUCTS.map((p) => (
              <Box component="th" key={p.key} sx={{ minWidth: 220 }}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Typography variant="overline" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {p.name}
                  </Typography>
                  {p.source && (
                    <Link
                      href={p.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: 'inline-flex',
                        borderBottom: 'none',
                        color: 'text.secondary',
                        '&:hover': { borderBottom: 'none', color: 'primary.main' },
                      }}
                    >
                      <OpenInNewIcon sx={{ fontSize: 12 }} />
                    </Link>
                  )}
                </Stack>
              </Box>
            ))}
          </Box>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <Box component="tr" key={row.label}>
              <Box component="th" scope="row">
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.label}</Typography>
              </Box>
              {PRODUCTS.map((p) => {
                const cell = row[p.key];
                return (
                  <Box
                    component="td"
                    key={p.key}
                    sx={{
                      bgcolor: cell.status === 'confirm' ? 'action.hover' : 'transparent',
                      border: cell.status === 'confirm' ? '2px dashed' : 'none',
                      borderColor: 'divider',
                    }}
                  >
                    <Tooltip
                      title={cell.text}
                      arrow
                      placement="top"
                      componentsProps={{
                        tooltip: {
                          sx: {
                            maxWidth: 320,
                            bgcolor: 'text.primary',
                            color: 'background.paper',
                            fontSize: '0.8rem',
                            p: 1.5,
                            borderRadius: 1,
                          },
                        },
                      }}
                    >
                      <Box sx={{ cursor: 'help' }}>
                        <CellContent cell={cell} />
                      </Box>
                    </Tooltip>
                  </Box>
                );
              })}
            </Box>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}

function MobileCardView() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];

  return (
    <Box>
      {/* Dot indicators */}
      <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 3 }}>
        {PRODUCTS.map((p, i) => (
          <IconButton
            key={p.key}
            onClick={() => setActive(i)}
            size="small"
            sx={{
              p: 0.5,
              width: 28,
              height: 28,
              borderRadius: '50%',
              bgcolor: i === active ? 'primary.main' : 'transparent',
              color: i === active ? 'primary.contrastText' : 'text.disabled',
              '&:hover': { bgcolor: i === active ? 'primary.dark' : 'action.hover' },
            }}
            aria-label={`View ${p.name}`}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: 'currentColor',
              }}
            />
          </IconButton>
        ))}
      </Stack>

      <Typography variant="overline" sx={{ display: 'block', textAlign: 'center', mb: 2, color: 'text.secondary' }}>
        {product.name}
        {product.source && (
          <Link
            href={product.source}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex',
              verticalAlign: 'middle',
              ml: 0.5,
              borderBottom: 'none',
              color: 'text.secondary',
            }}
          >
            <OpenInNewIcon sx={{ fontSize: 12 }} />
          </Link>
        )}
      </Typography>

      <Card>
        <CardContent sx={{ p: 0 }}>
          {ROWS.map((row, i) => (
            <Box key={row.label}>
              {i > 0 && <Divider />}
              <Box sx={{ p: 2 }}>
                <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                  {row.label}
                </Typography>
                <CellContent cell={row[product.key]} />
              </Box>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
}

export default function Compare() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Container sx={{ py: { xs: 8, md: 12 } }}>
      {/* Hero */}
      <Typography variant="h1" component="h1" sx={{ mb: 3, maxWidth: 760 }}>
        Three ways to run your school on software. Here's what each one actually publishes about itself.
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 5, maxWidth: 620 }}>
        A side-by-side look at Smart Classroom Portal, Orison ERP, and Edunation — built from what each vendor states on their own site, so you can compare before the sales call, not during it.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: { xs: 8, md: 10 } }}>
        <Button variant="contained" component={RouterLink} to="/pricing">
          See pricing
        </Button>
        <Button variant="outlined" component={RouterLink} to="/demo">
          Book a 15-minute demo
        </Button>
      </Stack>

      <Divider sx={{ mb: { xs: 6, md: 8 } }} />

      {/* Comparison table */}
      <Typography variant="h2" component="h2" sx={{ mb: 4 }}>
        Side by side
      </Typography>
      {isDesktop ? <DesktopTable /> : <MobileCardView />}

      {/* Footnote / disclosure bar */}
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3, mb: { xs: 8, md: 10 }, maxWidth: 700, lineHeight: 1.6 }}>
        Figures for Orison ERP and Edunation reflect what those companies state on their own websites
        (orisonsoftware.com and edu-nation.net) as of August 2026. Where a company doesn't publish something
        (like pricing), we've said so rather than guessing. Schools should confirm current pricing and features
        directly with those vendors before deciding.
      </Typography>

      <Divider sx={{ mb: { xs: 6, md: 8 } }} />

      {/* Why this matters to a principal */}
      <Typography variant="h2" component="h2" sx={{ mb: 5 }}>
        Why this matters to a principal
      </Typography>
      <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mb: { xs: 8, md: 10 } }}>
        {PRINCIPAL_CARDS.map((card) => (
          <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%', borderTop: '3px solid', borderColor: card.color }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1.5, fontSize: '0.95rem' }}>
                  {card.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.55 }}>
                  {card.text}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ mb: { xs: 6, md: 8 } }} />

      {/* Closing CTA */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center', textAlign: 'center' }}>
        <Button variant="contained" component={RouterLink} to="/pricing">
          See pricing
        </Button>
        <Button variant="outlined" component={RouterLink} to="/demo">
          Book a 15-minute demo
        </Button>
      </Stack>
    </Container>
  );
}
