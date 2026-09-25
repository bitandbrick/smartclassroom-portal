import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { keyframes } from '@emotion/react';

// ── animation keyframes ──────────────────────────────────────────────────────

const particleFlow = keyframes`
  0%   { opacity: 1; transform: translateX(var(--start)) translateY(0px); }
  75%  { opacity: 0.7; }
  100% { opacity: 0; transform: translateX(0px) translateY(115px); }
`;

const slideUpIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ── data ─────────────────────────────────────────────────────────────────────

const GC_ROWS = [
  { name: 'Aisha Rahman',  assignment: 'Unit 3 Quiz',    score: '88/100' },
  { name: 'Daniyal Khan',  assignment: 'Essay: Sources', score: '74/100' },
  { name: 'Meera Pillai',  assignment: 'Lab Report 2',   score: '91/100' },
  { name: 'Yusuf Adan',    assignment: 'Unit 3 Quiz',    score: '67/100' },
  { name: 'Sara Haddad',   assignment: 'Essay',          score: '95/100' },
];

const PARTICLES: { start: string; delay: string; alt: boolean }[] = [
  { start: '-92px', delay: '0.00s', alt: false },
  { start: '-62px', delay: '0.20s', alt: true  },
  { start: '-38px', delay: '0.08s', alt: false },
  { start: '-16px', delay: '0.38s', alt: true  },
  { start:   '0px', delay: '0.14s', alt: false },
  { start:  '16px', delay: '0.28s', alt: true  },
  { start:  '38px', delay: '0.05s', alt: false },
  { start:  '62px', delay: '0.44s', alt: true  },
  { start:  '92px', delay: '0.18s', alt: false },
  { start: '-50px', delay: '0.50s', alt: true  },
  { start:  '50px', delay: '0.32s', alt: false },
];

const REPORT_ROWS = [
  { name: 'Aisha Rahman', grade: 'A',  score: '88' },
  { name: 'Meera Pillai', grade: 'A−', score: '91' },
  { name: 'Sara Haddad',  grade: 'A',  score: '95' },
];

// ── phase timing (ms) ────────────────────────────────────────────────────────

const PHASE_MS = [3400, 2600, 3800];
const ROW_STAGGER = 420;

// ── component ────────────────────────────────────────────────────────────────

type Phase = 0 | 1 | 2;

export default function FunnelFlow() {
  const theme = useTheme();
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  const [phase, setPhase] = useState<Phase>(prefersReduced ? 2 : 0);
  const [visibleRows, setVisibleRows] = useState(prefersReduced ? GC_ROWS.length : 0);
  const [outputsVisible, setOutputsVisible] = useState<boolean[]>(
    prefersReduced ? [true, true, true] : [false, false, false],
  );

  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      setPhase(0);
      setVisibleRows(0);
      setOutputsVisible([false, false, false]);

      GC_ROWS.forEach((_, i) => {
        timers.push(
          setTimeout(() => {
            if (!cancelled) setVisibleRows(i + 1);
          }, 300 + i * ROW_STAGGER),
        );
      });

      timers.push(setTimeout(() => { if (!cancelled) setPhase(1); }, PHASE_MS[0]));
      timers.push(setTimeout(() => { if (!cancelled) setPhase(2); }, PHASE_MS[0] + PHASE_MS[1]));

      [0, 1, 2].forEach((i) =>
        timers.push(
          setTimeout(() => {
            if (!cancelled) setOutputsVisible((prev) => { const n = [...prev]; n[i] = true; return n; });
          }, PHASE_MS[0] + PHASE_MS[1] + 200 + i * 340),
        ),
      );

      timers.push(
        setTimeout(() => { if (!cancelled) run(); }, PHASE_MS[0] + PHASE_MS[1] + PHASE_MS[2]),
      );
    };

    run();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [prefersReduced]);

  const BOARD  = theme.palette.primary.main;
  const RULE   = theme.palette.divider;
  const MARKER = '#F2C14E';

  return (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        position: 'relative',
        minHeight: 460,
      }}
    >
      {/* ── Phase 0 : Google Classroom ─────────────────────────────── */}
      <Fade in={phase === 0} timeout={400}>
        <Box
          sx={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            pointerEvents: phase === 0 ? 'auto' : 'none',
          }}
        >
          {/* GC header bar */}
          <Box
            sx={{
              px: 2, py: 1.5,
              background: '#1A73E8',
              display: 'flex', alignItems: 'center', gap: 1.5,
              borderBottom: '1px solid', borderColor: 'divider',
            }}
          >
            {/* Multicolour "G" badge */}
            <Box
              sx={{
                width: 28, height: 28, borderRadius: '50%',
                bgcolor: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="9" fill="white"/>
                <path d="M9 4.5C7.07 4.5 5.5 6.07 5.5 9C5.5 11.93 7.07 13.5 9 13.5C10.6 13.5 11.8 12.5 12.1 11H9V9H14C14.05 9.3 14.1 9.65 14.1 10C14.1 12.83 12.1 14.5 9 14.5C6.52 14.5 4.5 12.49 4.5 10C4.5 7.51 6.52 5.5 9 5.5C10.17 5.5 11.22 5.93 12.02 6.65L13.44 5.23C12.26 4.13 10.71 3.5 9 3.5C5.69 3.5 3 6.19 3 9.5C3 12.81 5.69 15.5 9 15.5C12.31 15.5 15 12.81 15 9.5C15 9.16 14.97 8.82 14.92 8.5H9V10.5H12.46C12.05 11.89 10.64 13 9 13C6.79 13 5 11.21 5 9C5 6.79 6.79 5 9 5C10.09 5 11.08 5.42 11.83 6.11L13.25 4.69C12.13 3.65 10.64 3 9 3C5.69 3 3 5.69 3 9C3 12.31 5.69 15 9 15C12.31 15 15 12.31 15 9C15 8.65 14.97 8.32 14.92 8H9V9.5H13.5C13.33 10.78 12.29 11.75 11 11.92V9H9V11.5H7.5V9H9Z" fill="#1A73E8"/>
              </svg>
            </Box>
            <Box>
              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.82rem', lineHeight: 1.2 }}>
                Google Classroom
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.68rem', fontFamily: '"IBM Plex Mono"', letterSpacing: '0.06em' }}>
                Grade 7 Science · Term 2
              </Typography>
            </Box>
            <Box sx={{ ml: 'auto', bgcolor: 'rgba(255,255,255,0.15)', px: 1, py: 0.25, borderRadius: 0.5 }}>
              <Typography sx={{ color: '#fff', fontSize: '0.68rem', fontFamily: '"IBM Plex Mono"', letterSpacing: '0.06em' }}>
                LIVE
              </Typography>
            </Box>
          </Box>

          {/* Column headers */}
          <Box
            sx={{
              display: 'grid', gridTemplateColumns: '1fr 1fr 76px',
              px: 2, py: 1,
              bgcolor: 'background.default',
              borderBottom: '1px solid', borderColor: 'divider',
            }}
          >
            {['Student', 'Assignment', 'Score'].map((h) => (
              <Typography key={h} variant="overline" color="text.secondary">{h}</Typography>
            ))}
          </Box>

          {/* Data rows */}
          <Box sx={{ flex: 1 }}>
            {GC_ROWS.map((row, i) => (
              <Fade key={i} in={visibleRows > i} timeout={280}>
                <Box
                  sx={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr 76px',
                    px: 2, py: 1.25,
                    borderBottom: i < GC_ROWS.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                    minHeight: 50,
                    alignItems: 'center',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{row.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{row.assignment}</Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="flex-end">
                    {visibleRows > i && (
                      <Box
                        sx={{
                          width: 14, height: 14, borderRadius: '50%',
                          bgcolor: '#1A73E8',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </Box>
                    )}
                    <Typography className="mono" variant="body2" sx={{ fontWeight: 600 }}>{row.score}</Typography>
                  </Stack>
                </Box>
              </Fade>
            ))}
          </Box>

          {/* Footer */}
          <Box sx={{ px: 2, py: 1.25, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.default' }}>
            <Typography className="mono" variant="caption" color="text.secondary">
              {visibleRows} of {GC_ROWS.length} grades loaded · syncing every 30 min
            </Typography>
          </Box>
        </Box>
      </Fade>

      {/* ── Phase 1 : Funnel ───────────────────────────────────────── */}
      <Fade in={phase === 1} timeout={400}>
        <Box
          sx={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            p: 3, gap: 0,
            pointerEvents: phase === 1 ? 'auto' : 'none',
          }}
        >
          {/* Data source chips */}
          <Stack direction="row" spacing={0.75} sx={{ mb: 2 }} flexWrap="wrap" justifyContent="center" useFlexGap>
            {['Grades', 'Rosters', 'Courses', 'Assignments'].map((label) => (
              <Box
                key={label}
                sx={{
                  border: '1px solid', borderColor: '#1A73E8',
                  px: 1.25, py: 0.25, borderRadius: 0.5,
                }}
              >
                <Typography
                  className="mono"
                  variant="caption"
                  sx={{ color: '#1A73E8', fontSize: '0.65rem', letterSpacing: '0.06em' }}
                >
                  {label}
                </Typography>
              </Box>
            ))}
          </Stack>

          {/* Funnel + particles */}
          <Box sx={{ position: 'relative', width: '100%', maxWidth: 280, height: 230 }}>
            {/* SVG Funnel */}
            <svg
              width="100%"
              height="210"
              viewBox="0 0 280 210"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: 'absolute', top: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="funnelFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={BOARD} stopOpacity="0.06" />
                  <stop offset="100%" stopColor={BOARD} stopOpacity="0.20" />
                </linearGradient>
              </defs>
              {/* Funnel body: wide trapezoid → narrow tube */}
              <path
                d="M 10 32 L 270 32 L 168 120 L 168 200 L 112 200 L 112 120 Z"
                fill="url(#funnelFill)"
                stroke={RULE}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Top rim */}
              <line x1="10" y1="32" x2="270" y2="32" stroke={RULE} strokeWidth="1" />
              {/* Horizontal tick marks at source level */}
              <line x1="10" y1="20" x2="10" y2="32" stroke={RULE} strokeWidth="1" />
              <line x1="270" y1="20" x2="270" y2="32" stroke={RULE} strokeWidth="1" />
            </svg>

            {/* Flowing particles */}
            {PARTICLES.map((p, i) => (
              <Box
                key={i}
                component="span"
                style={{ '--start': p.start } as React.CSSProperties}
                sx={{
                  position: 'absolute',
                  top: 36,
                  left: '50%',
                  ml: '-4px',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: p.alt ? 'secondary.main' : 'primary.main',
                  animation: `${particleFlow} 1.5s ${p.delay} ease-in infinite`,
                  opacity: 0,
                  display: 'block',
                }}
              />
            ))}

            {/* Spout label */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                textAlign: 'center',
              }}
            >
              <Typography
                className="mono"
                variant="caption"
                sx={{ color: BOARD, fontSize: '0.65rem', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}
              >
                YOUR RECORDS
              </Typography>
            </Box>
          </Box>

          {/* Destination labels */}
          <Stack
            direction="row"
            spacing={0.75}
            sx={{ mt: 1.5 }}
            flexWrap="wrap"
            justifyContent="center"
            useFlexGap
          >
            {['Report Card', 'Dashboard', 'School Improvement'].map((label) => (
              <Box
                key={label}
                sx={{
                  border: '1px solid', borderColor: BOARD,
                  px: 1.25, py: 0.25, borderRadius: 0.5,
                }}
              >
                <Typography
                  className="mono"
                  variant="caption"
                  sx={{ color: BOARD, fontSize: '0.65rem', letterSpacing: '0.06em' }}
                >
                  {label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Fade>

      {/* ── Phase 2 : Outputs ──────────────────────────────────────── */}
      <Fade in={phase === 2} timeout={500}>
        <Box
          sx={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            p: 2, gap: 1.5,
            pointerEvents: phase === 2 ? 'auto' : 'none',
          }}
        >
          <Typography variant="overline" color="text.secondary">
            Smart Classroom Portal
          </Typography>

          {/* ① Report Card */}
          <Fade in={outputsVisible[0]} timeout={320}>
            <Box
              sx={{
                border: '1px solid', borderColor: 'divider',
                p: 1.75, flex: 1,
                ...(outputsVisible[0] && { animation: `${slideUpIn} 0.32s ease both` }),
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.25 }}>
                <Typography variant="overline" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                  Report Card
                </Typography>
                <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
                <Typography className="mono" variant="caption" sx={{ color: BOARD, fontSize: '0.65rem' }}>
                  TERM 2
                </Typography>
              </Stack>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto 40px',
                  rowGap: 0.75,
                  columnGap: 1,
                  alignItems: 'center',
                }}
              >
                {REPORT_ROWS.map((r) => (
                  <Box key={r.name} sx={{ display: 'contents' }}>
                    <Typography variant="caption">{r.name}</Typography>
                    <Box
                      sx={{
                        bgcolor: BOARD, color: '#fff',
                        px: 0.75, py: 0.1,
                        borderRadius: 0.5,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        minWidth: 28,
                      }}
                    >
                      <Typography
                        className="mono"
                        variant="caption"
                        sx={{ fontWeight: 700, fontSize: '0.7rem', lineHeight: 1.4 }}
                      >
                        {r.grade}
                      </Typography>
                    </Box>
                    <Typography
                      className="mono"
                      variant="caption"
                      color="text.secondary"
                      sx={{ textAlign: 'right' }}
                    >
                      {r.score}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Fade>

          {/* ② Dashboard */}
          <Fade in={outputsVisible[1]} timeout={320}>
            <Box
              sx={{
                border: '1px solid', borderColor: 'divider',
                p: 1.75, flex: 1,
                ...(outputsVisible[1] && { animation: `${slideUpIn} 0.32s ease both` }),
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.25 }}>
                <Typography variant="overline" color="text.secondary">
                  Dashboard
                </Typography>
                <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
              </Stack>
              <Stack direction="row" spacing={2.5} alignItems="flex-start">
                {[
                  { label: 'Class Avg', value: '82%', accent: BOARD },
                  { label: 'Synced',    value: '47',  accent: undefined },
                  { label: 'Courses',   value: '6',   accent: MARKER },
                ].map((stat) => (
                  <Box key={stat.label}>
                    <Typography
                      className="mono"
                      sx={{
                        fontFamily: '"IBM Plex Mono"',
                        fontWeight: 600,
                        fontSize: '1.35rem',
                        lineHeight: 1.1,
                        color: stat.accent ?? 'text.primary',
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Fade>

          {/* ③ School Improvement */}
          <Fade in={outputsVisible[2]} timeout={320}>
            <Box
              sx={{
                border: '1px solid', borderColor: 'divider',
                p: 1.75, flex: 1,
                ...(outputsVisible[2] && { animation: `${slideUpIn} 0.32s ease both` }),
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.25 }}>
                <Typography variant="overline" color="text.secondary">
                  School Improvement
                </Typography>
                <Box sx={{ flex: 1, height: '1px', bgcolor: 'divider' }} />
              </Stack>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box>
                  <Stack direction="row" alignItems="baseline" spacing={0.5}>
                    <Typography
                      className="mono"
                      sx={{
                        fontFamily: '"IBM Plex Mono"',
                        fontWeight: 700,
                        fontSize: '1.5rem',
                        lineHeight: 1.1,
                        color: BOARD,
                      }}
                    >
                      +8
                    </Typography>
                    <Typography variant="caption" color="text.secondary">pts</Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">Q2 vs Q1</Typography>
                </Box>

                {/* Sparkline */}
                <Box sx={{ flex: 1, height: 36 }}>
                  <svg width="100%" height="36" viewBox="0 0 100 36" fill="none" preserveAspectRatio="none">
                    <polyline
                      points="0,32 18,26 35,20 52,16 72,10 100,4"
                      stroke={BOARD}
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="100" cy="4" r="3" fill={BOARD} />
                    <polyline
                      points="0,32 18,26 35,20 52,16 72,10 100,4"
                      stroke={BOARD}
                      strokeWidth="6"
                      strokeOpacity="0.08"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </Box>

                <Stack alignItems="flex-end">
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <TrendingUpIcon sx={{ fontSize: 16, color: BOARD }} />
                    <Typography
                      className="mono"
                      variant="caption"
                      sx={{ fontWeight: 700, color: BOARD }}
                    >
                      12 students
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    C → B or above
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Fade>
        </Box>
      </Fade>
    </Box>
  );
}
