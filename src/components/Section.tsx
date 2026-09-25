import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

export default function Section({
  children,
  id,
  maxWidth = 'lg',
  bg,
  noRule,
}: {
  children: React.ReactNode;
  id?: string;
  maxWidth?: 'lg' | 'md' | 'sm' | 'xl';
  bg?: 'wash' | 'default';
  noRule?: boolean;
}) {
  const maxW =
    maxWidth === 'lg' ? 1200
    : maxWidth === 'md' ? 900
    : maxWidth === 'sm' ? 600
    : 1536;

  return (
    <Box
      component="section"
      id={id}
      sx={[
        { py: { xs: 8, md: 14 }, scrollMarginTop: 80 },
        bg === 'wash'
          ? (t) => ({ bgcolor: t.palette.ledger.wash })
          : {},
      ]}
    >
      <Box sx={{ maxWidth: maxW, mx: 'auto', px: { xs: 2, sm: 3 } }}>
        {children}
      </Box>
      {!bg && !noRule && (
        <Divider sx={{ maxWidth: maxW, mx: 'auto', mt: { xs: 8, md: 14 } }} />
      )}
    </Box>
  );
}
