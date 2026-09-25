import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import MinusIcon from '@mui/icons-material/Remove';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { TIERS, INCLUDED_IN_ALL, COMPARISON, FAQS, ROI, FOUNDING_SLOTS } from '../content.js';

type Billing = 'monthly' | 'annual';

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly');

  const [students, setStudents] = useState(ROI.defaults.students);
  const [hours, setHours] = useState(ROI.defaults.hours);
  const [rate, setRate] = useState(ROI.defaults.rate);
  const [currency, setCurrency] = useState(ROI.defaults.currency);

  const cur = ROI.currencies.find((c) => c.code === currency)!;
  const monthlyCost = hours * rate * ROI.weeksPerMonth;
  const monthlySaving = monthlyCost * ROI.automationShare;
  const recommendedTier = TIERS.find((t) => students <= t.studentsMax) ?? TIERS[TIERS.length - 1];
  const tierPrice = billing === 'annual' ? recommendedTier.annualMonthly : recommendedTier.monthly;
  const paybackDays = tierPrice > 0 ? Math.ceil((tierPrice / Math.max(monthlySaving, 0.01)) * 30) : 0;

  const fmt = (usdVal: number) => {
    const local = usdVal * cur.perUsd;
    return `${cur.symbol}${local.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  return (
    <Container sx={{ py: { xs: 8, md: 12 } }}>
      {/* ── 2.1 Header + toggle ── */}
      <Typography variant="h1" component="h1" sx={{ mb: 3 }}>
        Three plans. All prices on this page.
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 620 }}>
        Priced per school, not per student, so your bill doesn't move every time a family enrols. Everything is included in every plan except where the table says otherwise.
      </Typography>
      <ToggleButtonGroup
        exclusive
        value={billing}
        onChange={(_, v: Billing | null) => v && setBilling(v)}
      >
        <ToggleButton value="monthly">Monthly</ToggleButton>
        <ToggleButton value="annual">Annual — save 15%</ToggleButton>
      </ToggleButtonGroup>

      <Divider sx={{ my: { xs: 6, md: 8 } }} />

      {/* ── 2.2 Founding-school banner ── */}
      <Box sx={{ border: '1px solid', borderColor: 'divider', p: 3, mb: { xs: 6, md: 8 } }}>
        <Typography className="mono" variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          FOUNDING SCHOOLS · {FOUNDING_SLOTS} PLACES
        </Typography>
        <Typography variant="body1">
          The first ten schools get 40% off for twelve months, in exchange for a twelve-month commitment and a candid conversation every few weeks about beta features. Starter $89, Professional $149, Enterprise $239 per month.
        </Typography>
      </Box>

      {/* ── 2.3 Tier cards ── */}
      <Grid container spacing={{ xs: 2, md: 3 }} alignItems="stretch" sx={{ mb: { xs: 4, md: 6 } }}>
        {TIERS.map((tier) => {
          const price = billing === 'annual' ? tier.annualMonthly : tier.monthly;
          return (
            <Grid key={tier.id} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  border: tier.popular ? '2px solid' : '1px solid',
                  borderColor: tier.popular ? 'primary.main' : 'divider',
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {tier.popular && (
                  <Box
                    sx={[
                      { display: 'inline-block', px: 1.5, py: 0.5, mb: 2, alignSelf: 'flex-start' },
                      (t) => ({ bgcolor: t.palette.ledger.marker }),
                    ]}
                  >
                    <Typography className="mono" variant="overline" sx={{ fontSize: '0.65rem' }}>
                      MOST POPULAR
                    </Typography>
                  </Box>
                )}
                <Typography variant="h5" sx={{ mb: 1 }}>{tier.name}</Typography>
                <Stack direction="row" spacing={0.5} alignItems="baseline" sx={{ mb: 0.5 }}>
                  <Typography className="mono" variant="h3" sx={{ fontWeight: 500 }}>${price}</Typography>
                  <Typography variant="body2" color="text.secondary">/month</Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                  {billing === 'annual' ? `Billed annually ($${tier.annualTotal}/yr)` : 'Billed monthly'}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{tier.forWho}</Typography>
                <Typography className="mono" variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
                  {tier.studentsLabel}
                </Typography>
                <Stack spacing={1} sx={{ flex: 1, mb: 3 }}>
                  {tier.features.map((f) => (
                    <Stack key={f} direction="row" spacing={1} alignItems="flex-start">
                      <CheckIcon sx={{ fontSize: 16, color: 'primary.main', mt: 0.25, flexShrink: 0 }} />
                      <Typography variant="body2">{f}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <Button
                  variant={tier.popular ? 'contained' : 'outlined'}
                  fullWidth
                  component={RouterLink}
                  to="/demo"
                >
                  Book a demo
                </Button>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      <Typography variant="body2" color="text.secondary" sx={{ mb: { xs: 6, md: 8 } }}>
        Every plan includes:{' '}
        {INCLUDED_IN_ALL.map((item, i) => (
          <span key={item}>{item}{i < INCLUDED_IN_ALL.length - 1 ? ' · ' : ''}</span>
        ))}
      </Typography>

      <Divider sx={{ mb: { xs: 6, md: 8 } }} />

      {/* ── 2.4 Comparison table ── */}
      <Typography variant="h2" component="h2" sx={{ mb: 4 }}>
        Line by line
      </Typography>
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          overflowX: 'auto',
          mb: { xs: 6, md: 10 },
          WebkitOverflowScrolling: 'touch',
          '&::-webkit-scrollbar': { height: 6 },
          '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: 3 },
        }}
      >
        <Table size="small" stickyHeader sx={{ minWidth: 600 }}>
          <TableHead>
            <TableRow>
              <TableCell>Feature</TableCell>
              <TableCell align="center">Starter</TableCell>
              <TableCell align="center">Professional</TableCell>
              <TableCell align="center">Enterprise</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {COMPARISON.map((group) => (
              <>
                <TableRow key={group.group}>
                  <TableCell
                    colSpan={4}
                    sx={[
                      {
                        fontFamily: 'mono',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      },
                      (t) => ({ bgcolor: t.palette.ledger.wash }),
                    ]}
                  >
                    {group.group}
                  </TableCell>
                </TableRow>
                {group.rows.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell>{row.label}</TableCell>
                    {[row.starter, row.professional, row.enterprise].map((val, i) => (
                      <TableCell key={i} align="center">
                        {val === true ? (
                          <CheckIcon sx={{ fontSize: 18, color: 'primary.main' }} />
                        ) : val === false ? (
                          <MinusIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                        ) : (
                          <Typography className="mono" variant="body2">{val}</Typography>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* ── 2.5 ROI calculator ── */}
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Work out your own number
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 560 }}>
        Move the sliders to match your school. The assumptions are written underneath so you can argue with them.
      </Typography>

      <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: { xs: 6, md: 10 } }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={5}>
            <FormControl>
              <FormLabel sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>Students</Typography>
              </FormLabel>
              <Slider
                value={students}
                onChange={(_, v) => setStudents(v as number)}
                min={ROI.bounds.students[0]}
                max={ROI.bounds.students[1]}
                step={10}
                valueLabelDisplay="on"
              />
            </FormControl>

            <FormControl>
              <FormLabel sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>Hours a week on manual grade and roster work</Typography>
              </FormLabel>
              <Slider
                value={hours}
                onChange={(_, v) => setHours(v as number)}
                min={ROI.bounds.hours[0]}
                max={ROI.bounds.hours[1]}
                step={1}
                valueLabelDisplay="on"
                valueLabelFormat={(v) => `${v}h`}
              />
            </FormControl>

            <FormControl>
              <FormLabel sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>Hourly cost of that person's time</Typography>
              </FormLabel>
              <Slider
                value={rate}
                onChange={(_, v) => setRate(v as number)}
                min={ROI.bounds.rate[0]}
                max={ROI.bounds.rate[1]}
                step={1}
                valueLabelDisplay="on"
                valueLabelFormat={(v) => `${cur.symbol}${v}`}
              />
            </FormControl>

            <FormControl size="small" sx={{ maxWidth: 200 }}>
              <FormLabel sx={{ mb: 1 }}>
                <Typography variant="caption" color="text.secondary">Currency (approximate)</Typography>
              </FormLabel>
              <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {ROI.currencies.map((c) => (
                  <MenuItem key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ border: '1px solid', borderColor: 'divider', p: 3, bgcolor: 'background.paper' }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography className="mono" variant="overline" color="text.secondary">Current monthly cost</Typography>
                <Typography className="mono" variant="h4" sx={{ fontWeight: 500 }}>{fmt(monthlyCost)}</Typography>
              </Box>
              <Box>
                <Typography className="mono" variant="overline" color="text.secondary">Recommended plan</Typography>
                <Typography variant="h6">{recommendedTier.name}</Typography>
                <Typography className="mono" variant="body1" sx={{ fontWeight: 500 }}>{fmt(tierPrice)}/mo</Typography>
              </Box>
              <Box>
                <Typography className="mono" variant="overline" color="text.secondary">Estimated monthly saving</Typography>
                <Typography className="mono" variant="h4" sx={{ fontWeight: 500 }}>{fmt(monthlySaving)}</Typography>
              </Box>
              <Box>
                <Typography className="mono" variant="overline" color="text.secondary">Pays for itself in</Typography>
                <Typography className="mono" variant="h4" sx={{ fontWeight: 500 }}>{paybackDays} days</Typography>
              </Box>
            </Stack>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, lineHeight: 1.6 }}>
            {ROI.assumptionsNote}
          </Typography>
        </Grid>
      </Grid>

      <Divider sx={{ mb: { xs: 6, md: 8 } }} />

      {/* ── 2.6 FAQ ── */}
      <Box id="faq" sx={{ scrollMarginTop: 80 }}>
        <Typography variant="h2" component="h2" sx={{ mb: 4 }}>
          Questions we actually get
        </Typography>
        {FAQS.map((faq, i) => (
          <Accordion key={faq.q} defaultExpanded={i === 0}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>{faq.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary">{faq.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}
