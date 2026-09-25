import type { ComponentType } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import { FEATURES_PAGE, BRAND } from '../content.js';

import SyncAlt from '@mui/icons-material/SyncAlt';
import PictureAsPdf from '@mui/icons-material/PictureAsPdf';
import Dashboard from '@mui/icons-material/Dashboard';
import CloudUpload from '@mui/icons-material/CloudUpload';
import Scale from '@mui/icons-material/Scale';
import EmojiEvents from '@mui/icons-material/EmojiEvents';
import Analytics from '@mui/icons-material/Analytics';
import RateReview from '@mui/icons-material/RateReview';
import FactCheck from '@mui/icons-material/FactCheck';
import CalendarMonth from '@mui/icons-material/CalendarMonth';
import Leaderboard from '@mui/icons-material/Leaderboard';
import Tune from '@mui/icons-material/Tune';
import Hub from '@mui/icons-material/Hub';
import ManageAccounts from '@mui/icons-material/ManageAccounts';
import HowToReg from '@mui/icons-material/HowToReg';
import VerifiedUser from '@mui/icons-material/VerifiedUser';
import Receipt from '@mui/icons-material/Receipt';
import FamilyRestroom from '@mui/icons-material/FamilyRestroom';
import Balance from '@mui/icons-material/Balance';
import Download from '@mui/icons-material/Download';

const ICONS: Record<string, ComponentType<{ sx?: object }>> = {
  SyncAlt, PictureAsPdf, Dashboard, CloudUpload, Scale, EmojiEvents,
  Analytics, RateReview, FactCheck, CalendarMonth, Leaderboard, Tune,
  Hub, ManageAccounts, HowToReg, VerifiedUser, Receipt, FamilyRestroom,
  Balance, Download,
};

const SANS = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';

interface FeatureItem {
  icon: string;
  title: string;
  body: string;
}

interface FeatureSectionData {
  id: string;
  accent: string;
  radius: number;
  title: string;
  intro: string;
  items: FeatureItem[];
  trustNote?: string;
}

function FeatureCard({
  item,
  accent,
  radius,
  muted,
}: {
  item: FeatureItem;
  accent: string;
  radius: number;
  muted?: boolean;
}) {
  const Icon = ICONS[item.icon] ?? Dashboard;
  return (
    <Card
      sx={{
        borderRadius: radius,
        boxShadow: muted ? 'none' : '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.03)',
        border: muted ? `1.5px dashed ${accent}66` : '1px solid',
        borderColor: muted ? `${accent}66` : 'divider',
        bgcolor: muted ? 'transparent' : 'background.paper',
        height: '100%',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        '&:hover': muted
          ? {}
          : { boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transform: 'translateY(-2px)' },
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        {muted && (
          <Chip
            label="Coming Soon"
            size="small"
            sx={{ mb: 2, bgcolor: `${accent}1A`, color: accent, fontWeight: 600 }}
          />
        )}
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${accent}14`,
            color: accent,
            mb: 2,
          }}
        >
          <Icon sx={{ fontSize: 24, opacity: muted ? 0.7 : 1 }} />
        </Box>
        <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1, fontSize: '1.05rem' }}>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          {item.body}
        </Typography>
      </CardContent>
    </Card>
  );
}

function ToolSection({ section }: { section: FeatureSectionData }) {
  return (
    <Section maxWidth="lg" noRule>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: section.accent }} />
        <Typography variant="overline" sx={{ color: section.accent }}>
          {section.title}
        </Typography>
      </Stack>
      <Typography
        variant="h2"
        component="h2"
        sx={{ mb: 5, maxWidth: 680, fontFamily: SANS, fontWeight: 600 }}
      >
        {section.intro}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
        }}
      >
        {section.items.map((item) => (
          <FeatureCard key={item.title} item={item} accent={section.accent} radius={section.radius} />
        ))}
      </Box>
      {section.trustNote && (
        <Box
          sx={{
            mt: 5,
            p: 3,
            borderRadius: section.radius,
            bgcolor: `${section.accent}0A`,
            border: `1px solid ${section.accent}33`,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
            {section.trustNote}
          </Typography>
        </Box>
      )}
    </Section>
  );
}

export default function Features() {
  const cs = FEATURES_PAGE.comingSoon;

  return (
    <>
      <Section maxWidth="lg" noRule>
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          Features
        </Typography>
        <Typography
          variant="h1"
          component="h1"
          sx={{ mt: 1, mb: 3, maxWidth: 720, fontFamily: SANS, fontWeight: 600 }}
        >
          Everything {BRAND} does for your school
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2, maxWidth: 580 }}>
          Teacher tools, leadership oversight, and the operational backbone — all in one place, all
          synced from Google Classroom.
        </Typography>
      </Section>

      {FEATURES_PAGE.sections.map((section) => (
        <ToolSection key={section.id} section={section} />
      ))}

      <Section maxWidth="lg" bg="wash" noRule>
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: cs.accent }} />
          <Typography variant="overline" sx={{ color: cs.accent }}>
            Coming Soon
          </Typography>
        </Stack>
        <Typography
          variant="h2"
          component="h2"
          sx={{ mb: 5, maxWidth: 680, fontFamily: SANS, fontWeight: 600 }}
        >
          On the roadmap
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          }}
        >
          {cs.items.map((item) => (
            <FeatureCard key={item.title} item={item} accent={cs.accent} radius={cs.radius} muted />
          ))}
        </Box>
      </Section>

      <Section maxWidth="md" noRule>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h3" component="h2" sx={{ mb: 2, fontFamily: SANS, fontWeight: 600 }}>
            See it against your school
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 420, mx: 'auto' }}>
            Fifteen minutes on a call, against your actual Google Classroom setup.
          </Typography>
          <Button variant="contained" size="large" component={RouterLink} to="/demo">
            Book a demo
          </Button>
        </Box>
      </Section>
    </>
  );
}
