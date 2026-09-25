import { useState, type FormEvent } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import { EMAIL, BOOKING_URL, ROLES, SIZES } from '../content.js';

interface FormState {
  name: string;
  email: string;
  school: string;
  role: string;
  size: string;
  current_stack: string;
  message: string;
}

const EMPTY: FormState = {
  name: '',
  email: '',
  school: '',
  role: '',
  size: '',
  current_stack: '',
  message: '',
};

export default function Demo() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [emailError, setEmailError] = useState('');
  const [missing, setMissing] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'email') setEmailError('');
    if (missing.includes(field)) setMissing((prev) => prev.filter((f) => f !== field));
  };

  const validateEmail = () => {
    if (!form.email) return;
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    setEmailError(ok ? '' : 'Enter a work email so we can reply');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const required: (keyof FormState)[] = ['name', 'email', 'school'];
    const missingFields = required.filter((f) => !form[f].trim());
    if (missingFields.length) {
      setMissing(missingFields);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setEmailError('Enter a work email so we can reply');
      return;
    }

    setStatus('submitting');
    try {
      const resp = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (resp.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section>
      <Typography variant="h1" component="h1" sx={{ mb: 3 }}>
        Book fifteen minutes
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 560 }}>
        We'll ask what you're running now, show you the sync against a demo instance, and tell you whether it fits. If we don't hear back from you within one working day, chase us.
      </Typography>

      <Grid container spacing={{ xs: 4, md: 8 }}>
        {/* Form — left column (7) */}
        <Grid size={{ xs: 12, md: 7 }}>
          {status === 'success' ? (
            <Box sx={{ border: '1px solid', borderColor: 'divider', p: { xs: 3, md: 4 } }}>
              <Typography variant="h3" component="h3" sx={{ mb: 3 }}>
                Got it.
              </Typography>
              <Stack spacing={1.5} sx={{ mb: 3 }}>
                <Typography variant="body1">
                  1. You'll get a reply from a person within one working day.
                </Typography>
                <Typography variant="body1">
                  2. We'll suggest two or three times, or you can send yours.
                </Typography>
                <Typography variant="body1">
                  3. The call is fifteen minutes. If it needs to be longer, we'll book longer.
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                Something urgent in the meantime:{' '}
                <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
              </Typography>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2.5}>
                <TextField
                  label="Your name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                  error={missing.includes('name')}
                  helperText={missing.includes('name') ? 'We need your name to know who to ask for.' : ''}
                />
                <TextField
                  label="Work email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  onBlur={validateEmail}
                  required
                  error={!!emailError || missing.includes('email')}
                  helperText={emailError || 'So we can reply. We won\'t add you to a list.'}
                />
                <TextField
                  label="School"
                  value={form.school}
                  onChange={(e) => update('school', e.target.value)}
                  required
                  error={missing.includes('school')}
                  helperText={missing.includes('school') ? 'Which school should we set this up for?' : ''}
                />
                <TextField
                  select
                  label="Your role"
                  value={form.role}
                  onChange={(e) => update('role', e.target.value)}
                >
                  <MenuItem value="">
                    <span>Select a role</span>
                  </MenuItem>
                  {ROLES.map((r) => (
                    <MenuItem key={r} value={r}>{r}</MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Roughly how many students"
                  value={form.size}
                  onChange={(e) => update('size', e.target.value)}
                >
                  <MenuItem value="">
                    <span>Select a range</span>
                  </MenuItem>
                  {SIZES.map((s) => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="What you're using now"
                  value={form.current_stack}
                  onChange={(e) => update('current_stack', e.target.value)}
                  helperText="Classroom, Smart Classroom Portal, spreadsheets, something else — whatever's true."
                />
                <TextField
                  label="Anything we should know before the call"
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  multiline
                  rows={3}
                />

                {status === 'error' && (
                  <Box sx={{ border: '1px solid', borderColor: 'error.main', p: 2 }}>
                    <Typography variant="body2" color="error.main">
                      That didn't send. Nothing you typed is lost — try again, or email us at{' '}
                      <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link> and we'll pick it up from there.
                    </Typography>
                  </Box>
                )}

                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending…' : 'Request a demo'}
                  </Button>
                </Box>
              </Stack>
            </Box>
          )}
        </Grid>

        {/* Reassurance — right column (5) */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={4}>
            <Box>
              <Typography variant="h6" sx={{ mb: 1 }}>No sales team.</Typography>
              <Typography variant="body2" color="text.secondary">
                You'll speak to someone who's worked on the integration.
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ mb: 1 }}>Bring your admin.</Typography>
              <Typography variant="body2" color="text.secondary">
                The Workspace administrator's questions are the ones worth answering, and they're usually the ones we can answer fastest.
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ mb: 1 }}>A no is fine.</Typography>
              <Typography variant="body2" color="text.secondary">
                If your setup doesn't suit this, we'd rather tell you in fifteen minutes than in month three.
              </Typography>
            </Box>

            {BOOKING_URL && (
              <Box sx={{ pt: 2 }}>
                <Button variant="outlined" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Pick a time directly
                </Button>
              </Box>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}
