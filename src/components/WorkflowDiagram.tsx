import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import SchoolIcon from '@mui/icons-material/School';
import UploadFileIcon from '@mui/icons-material/UploadFile';

interface WorkflowNode {
  id: string;
  title: string;
  label: string;
  description: string;
  color: string;
  icon: ReactNode;
}

const NODES: WorkflowNode[] = [
  {
    id: 'admission',
    title: 'Student Admission',
    label: 'Enrolment records',
    description: 'New students enter the school record once, creating the source for classes, rosters, and reporting.',
    color: '#34A853',
    icon: <SchoolIcon />,
  },
  {
    id: 'classroom',
    title: 'Google Classroom',
    label: 'Live grade sync',
    description: 'Courses, rosters, assignments, and grades flow from Google Classroom every 30 minutes.',
    color: '#4285F4',
    icon: <SchoolIcon />,
  },
  {
    id: 'reports',
    title: 'Report Generation Tool',
    label: 'Report cards & transcripts',
    description: 'The portal combines classroom records with external validation to prepare inspection-ready reports.',
    color: '#EA4335',
    icon: <AssessmentIcon />,
  },
  {
    id: 'external',
    title: 'External Grades',
    label: 'Teacher uploads',
    description: 'Teachers upload grades completed outside Google Classroom so the report has the full academic picture.',
    color: '#FBBC04',
    icon: <UploadFileIcon />,
  },
  {
    id: 'tests',
    title: 'Test Scores',
    label: 'IELTS · EMSAT · SAT',
    description: 'External assessment results are matched to students and included as supporting evidence in reports.',
    color: '#9C27B0',
    icon: <AutoGraphIcon />,
  },
  {
    id: 'fees',
    title: 'Fee Management',
    label: 'Student billing',
    description: 'Admissions also feed billing workflows. Fees remain outside the KHDA Readiness Report boundary.',
    color: '#00897B',
    icon: <CurrencyRupeeIcon />,
  },
];

function NodeCard({ node, active, onSelect }: { node: WorkflowNode; active: boolean; onSelect: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      sx={{
        width: '100%',
        minWidth: { md: 170 },
        border: '1px solid',
        borderColor: active ? node.color : 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.primary',
        p: 2,
        textAlign: 'left',
        cursor: 'pointer',
        boxShadow: active ? `0 4px 16px ${node.color}30` : '0 1px 4px rgba(0,0,0,0.05)',
        transform: active ? 'translateY(-2px)' : 'none',
        transition: 'border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease',
        '&:hover, &:focus-visible': { borderColor: node.color, boxShadow: `0 4px 16px ${node.color}25` },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Box sx={{ width: 34, height: 34, borderRadius: 1.5, bgcolor: `${node.color}18`, color: node.color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          {node.icon}
        </Box>
        <Box>
          <Typography component="span" variant="subtitle2" sx={{ display: 'block', fontWeight: 700, lineHeight: 1.2 }}>
            {node.title}
          </Typography>
          <Typography component="span" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, lineHeight: 1.25 }}>
            {node.label}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function Arrow({ vertical = false }: { vertical?: boolean }) {
  return (
    <Box sx={{ color: 'text.disabled', display: 'grid', placeItems: 'center', flexShrink: 0, px: vertical ? 0 : 0.5, py: vertical ? 0.5 : 0 }}>
      {vertical ? <ArrowDownwardIcon fontSize="small" /> : <ArrowForwardIcon fontSize="small" />}
    </Box>
  );
}

export default function WorkflowDiagram() {
  const [selectedId, setSelectedId] = useState('classroom');
  const selected = NODES.find((node) => node.id === selectedId) ?? NODES[1];
  const node = (id: string): WorkflowNode => NODES.find((item) => item.id === id)!;

  return (
    <Box component="figure" sx={{ m: 0, mb: 8 }}>
      <Box sx={{ border: '1.5px dashed', borderColor: 'primary.main', borderRadius: 3, p: { xs: 2, md: 4 }, position: 'relative' }}>
        <Chip label="KHDA Readiness Report" size="small" color="primary" sx={{ position: 'absolute', top: -13, left: { xs: 16, md: 28 }, bgcolor: 'background.default', fontWeight: 700 }} />

        <Box sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: 'minmax(150px, 1fr) 28px minmax(150px, 1fr) 28px minmax(180px, 1.15fr)', alignItems: 'center', gap: 1, minHeight: 190 }}>
          <Stack spacing={1.5} alignItems="stretch">
            <NodeCard node={node('admission')} active={selectedId === 'admission'} onSelect={() => setSelectedId('admission')} />
          </Stack>
          <Arrow />
          <NodeCard node={node('classroom')} active={selectedId === 'classroom'} onSelect={() => setSelectedId('classroom')} />
          <Arrow />
          <Stack spacing={0.5} alignItems="stretch" sx={{ minHeight: 190, justifyContent: 'center' }}>
            <NodeCard node={node('external')} active={selectedId === 'external'} onSelect={() => setSelectedId('external')} />
            <Arrow vertical />
            <NodeCard node={node('reports')} active={selectedId === 'reports'} onSelect={() => setSelectedId('reports')} />
            <Arrow vertical />
            <NodeCard node={node('tests')} active={selectedId === 'tests'} onSelect={() => setSelectedId('tests')} />
          </Stack>
        </Box>

        <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', alignItems: 'stretch' }}>
          <NodeCard node={node('admission')} active={selectedId === 'admission'} onSelect={() => setSelectedId('admission')} />
          <Arrow vertical />
          <NodeCard node={node('classroom')} active={selectedId === 'classroom'} onSelect={() => setSelectedId('classroom')} />
          <Arrow vertical />
          <Stack spacing={1.5} sx={{ ml: 2 }}>
            <NodeCard node={node('external')} active={selectedId === 'external'} onSelect={() => setSelectedId('external')} />
            <NodeCard node={node('tests')} active={selectedId === 'tests'} onSelect={() => setSelectedId('tests')} />
          </Stack>
          <Arrow vertical />
          <NodeCard node={node('reports')} active={selectedId === 'reports'} onSelect={() => setSelectedId('reports')} />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', md: 'center' }, gap: 2, mt: 2 }}>
        <Box sx={{ flex: 1, border: '1px solid', borderColor: selected.color, borderRadius: 2, p: 2, bgcolor: `${selected.color}0A` }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{selected.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{selected.description}</Typography>
        </Box>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, width: 190 }}>
          <Arrow />
          <NodeCard node={node('fees')} active={selectedId === 'fees'} onSelect={() => setSelectedId('fees')} />
        </Box>
      </Box>

      <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, mt: 1.5, ml: 1 }}>
        <Arrow />
        <Box sx={{ flex: 1 }}><NodeCard node={node('fees')} active={selectedId === 'fees'} onSelect={() => setSelectedId('fees')} /></Box>
      </Box>

      <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
        Admissions, classroom activity, teacher uploads, and test scores support inspection-ready reporting. Fee management is connected operationally but excluded from this report scope.
      </Typography>
    </Box>
  );
}
