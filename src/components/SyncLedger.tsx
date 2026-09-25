import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const ROWS = [
  { name: 'Aisha Rahman', assignment: 'Unit 3 Quiz', score: '88 / 100' },
  { name: 'Daniyal Khan', assignment: 'Essay: Sources', score: '74 / 100' },
  { name: 'Meera Pillai', assignment: 'Lab Report 2', score: '91 / 100' },
  { name: 'Yusuf Adan', assignment: 'Unit 3 Quiz', score: '67 / 100' },
  { name: 'Sara Haddad', assignment: 'Essay: Sources', score: '95 / 100' },
  { name: 'Tomas Oduya', assignment: 'Lab Report 2', score: '82 / 100' },
];

const TIMESTAMPS = ['14:02:11', '14:02:11', '14:02:12', '14:02:12', '14:02:13', '14:02:13'];

const ROW_INTERVAL = 900;
const RIGHT_DELAY = 350;
const RESTART_DELAY = 3000;

type CellState = 'hidden' | 'left' | 'done';

export default function SyncLedger() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  const [states, setStates] = useState<CellState[]>(
    prefersReduced ? ROWS.map(() => 'done') : ROWS.map(() => 'hidden'),
  );
  const [syncedCount, setSyncedCount] = useState(prefersReduced ? 6 : 0);

  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      setStates(ROWS.map(() => 'hidden'));
      setSyncedCount(0);
      ROWS.forEach((_, i) => {
        timeouts.push(
          setTimeout(() => {
            if (cancelled) return;
            setStates((prev) => { const next = [...prev]; next[i] = 'left'; return next; });
          }, i * ROW_INTERVAL),
        );
        timeouts.push(
          setTimeout(() => {
            if (cancelled) return;
            setStates((prev) => { const next = [...prev]; next[i] = 'done'; return next; });
            setSyncedCount(i + 1);
          }, i * ROW_INTERVAL + RIGHT_DELAY),
        );
      });
      timeouts.push(
        setTimeout(() => { if (cancelled) return; run(); }, ROWS.length * ROW_INTERVAL + RESTART_DELAY),
      );
    };

    run();
    return () => { cancelled = true; timeouts.forEach(clearTimeout); };
  }, [prefersReduced]);

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      {/* Column headers */}
      {!isMobile && (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ px: 2, py: 1.5, borderRight: '1px solid', borderColor: 'divider' }}>
            <Typography variant="overline" color="text.secondary">Google Classroom</Typography>
          </Box>
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="overline" color="text.secondary">Smart Classroom Portal</Typography>
          </Box>
        </Box>
      )}

      {/* Rows */}
      {ROWS.map((row, i) => {
        const state = states[i];
        const isLast = i === ROWS.length - 1;

        if (isMobile) {
          return (
            <Box
              key={i}
              sx={{ borderBottom: isLast ? 'none' : '1px solid', borderColor: 'divider', px: 2, py: 1.5, minHeight: 56 }}
            >
              <Fade in={state !== 'hidden'} timeout={300}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{row.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{row.assignment}</Typography>
                  </Box>
                  {state === 'done' && (
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
                      <CheckIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                      <Typography className="mono" variant="caption" sx={{ fontWeight: 500 }}>{row.score}</Typography>
                    </Stack>
                  )}
                </Box>
              </Fade>
            </Box>
          );
        }

        return (
          <Box
            key={i}
            sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: isLast ? 'none' : '1px solid', borderColor: 'divider', minHeight: 56 }}
          >
            <Box sx={{ px: 2, py: 1.5, borderRight: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
              <Fade in={state !== 'hidden'} timeout={300}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{row.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{row.assignment}</Typography>
                </Box>
              </Fade>
            </Box>
            <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
              <Fade in={state === 'done'} timeout={300}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CheckIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                  <Typography className="mono" variant="body2" sx={{ fontWeight: 500 }}>{row.score}</Typography>
                </Stack>
              </Fade>
              {state === 'done' && (
                <Fade in timeout={300}>
                  <Typography className="mono" variant="caption" color="text.secondary">{TIMESTAMPS[i]}</Typography>
                </Fade>
              )}
            </Box>
          </Box>
        );
      })}

      {/* Status line */}
      <Box sx={{ px: 2, py: 1.5, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.default' }}>
        <Typography className="mono" variant="caption" color="text.secondary">
          {syncedCount} grades synced · last run 30 min ago
        </Typography>
      </Box>
    </Box>
  );
}
