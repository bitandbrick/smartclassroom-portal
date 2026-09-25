import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import WorkflowDiagram from '../components/WorkflowDiagram';

const SETUP_STEPS = [
  { label: 'We create a service account.', body: 'A Google Cloud service account for your domain, with domain-wide delegation switched on. This is the identity the sync uses. It is not a person, and it has no password to leak.' },
  { label: 'You approve the scopes.', body: 'In your Workspace admin console, under Security → API controls, you paste the service account\'s client ID and the six scopes the sync needs. Nothing works until you do this, which is the point: access is granted by you, item by item, and can be revoked by you the same way.' },
  { label: 'We connect your Smart Classroom Portal.', body: 'The credentials go into a single settings record, readable only by a System Manager. We press Test Connection and watch it come back green.' },
  { label: 'We run the first import.', body: 'Courses, then rosters, then grades. This is the moment mismatched emails surface, and we fix them together while we\'re on the call.' },
  { label: 'The schedule takes over.', body: 'From then on it runs every thirty minutes without anyone thinking about it.' },
];

export default function HowItWorks() {
  return (
    <>
      <Section maxWidth="md">
        <Typography variant="h1" component="h1" sx={{ mb: 3 }}>
          How the sync works, in detail
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 560 }}>
          Written for the person who has to approve it, not the person who has to build it.
        </Typography>

        {/* Before you start */}
        <Typography variant="h2" component="h2" sx={{ mb: 3 }}>
          Before you start
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 8, maxWidth: 620 }}>
          You'll need one thing: a Google Workspace account for your school, and an administrator who can approve API access. If you have that, setup is a single call. If you're not sure whether your Workspace is set up for API access, tell us on that call and we'll walk through it together.
        </Typography>

        {/* The setup */}
        <Typography variant="h2" component="h2" sx={{ mb: 4 }}>
          The setup
        </Typography>
        <Stepper orientation="vertical" sx={{ mb: 8 }}>
          {SETUP_STEPS.map((step, i) => (
            <Step key={i} active completed={false}>
              <StepLabel>
                <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>{step.label}</Typography>
              </StepLabel>
              <StepContent>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 560, mt: 1, mb: 3 }}>
                  {step.body}
                </Typography>
              </StepContent>
            </Step>
          ))}
        </Stepper>

        <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
          How does Smart Classroom Portal prepare inspection-ready reports?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 5, maxWidth: 620 }}>
          Student admission creates the record, Google Classroom supplies live classroom evidence, and the report tool combines it with teacher uploads and external test scores. Fee management remains outside the KHDA readiness report scope.
        </Typography>
        <WorkflowDiagram />

        {/* Who owns the data */}
        <Typography variant="h2" component="h2" sx={{ mb: 3 }}>
          Who owns the data
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 8, maxWidth: 620 }}>
          You do. It sits in your Smart Classroom Portal, which we host and maintain on your behalf. You can export any of it to CSV or Excel at any time, and you can take a full backup. If you leave, you keep the data and we delete our copies of your credentials.
        </Typography>

        {/* CTA */}
        <Box sx={{ border: '1px solid', borderColor: 'divider', p: { xs: 3, md: 5 }, textAlign: 'center' }}>
          <Typography variant="h3" component="h3" sx={{ mb: 2 }}>
            See it against your setup
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 420, mx: 'auto' }}>
            Fifteen minutes on a call, against your actual Classroom and Smart Classroom Portal.
          </Typography>
          <Button variant="contained" size="large" component={RouterLink} to="/demo">
            Book a 15-minute demo
          </Button>
        </Box>
      </Section>
    </>
  );
}
