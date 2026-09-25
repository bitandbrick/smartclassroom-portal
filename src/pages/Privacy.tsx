import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import { EMAIL } from '../content.js';

export default function Privacy() {
  return (
    <Section maxWidth="md">
      <Typography variant="h1" component="h1" sx={{ mb: 4 }}>
        Privacy policy
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mb: 4 }}>
        Our full privacy policy and data processing addendum are being finalised ahead of launch. If you need to review them before then — and if you're a school, you should — email{' '}
        <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link> and we'll send the current drafts.
      </Typography>
    </Section>
  );
}
