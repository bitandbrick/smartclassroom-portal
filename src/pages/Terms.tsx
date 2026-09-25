import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import { EMAIL } from '../content.js';

export default function Terms() {
  return (
    <Section maxWidth="md">
      <Typography variant="h1" component="h1" sx={{ mb: 4 }}>
        Terms of service
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mb: 4 }}>
        Our terms of service are being finalised ahead of launch. For a copy of the current draft, email{' '}
        <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>.
      </Typography>
    </Section>
  );
}
