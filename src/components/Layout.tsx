import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { BRAND, TAGLINE, TRADEMARK_NOTICE, EMAIL } from '../content.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const NAV_LINKS = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Features', href: '/features' },
  { label: 'Blog', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/pricing#faq' },
];

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <AppBar>
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}
        >
          <Link
            component={RouterLink}
            to="/"
            sx={{ textDecoration: 'none', borderBottom: 'none', '&:hover': { borderBottom: 'none' } }}
          >
            <Typography
              variant="h6"
              component="span"
              sx={{ fontWeight: 600, color: 'text.primary', letterSpacing: '-0.01em' }}
            >
              {BRAND}
            </Typography>
          </Link>

          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: 'none', md: 'flex' } }}
            component="nav"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                component={RouterLink}
                to={item.href}
                sx={{
                  color: 'text.primary',
                  borderBottom: 'none',
                  '&:hover': { borderBottom: 'none', color: 'primary.main' },
                }}
              >
                <Typography variant="body2">{item.label}</Typography>
              </Link>
            ))}
            <Button variant="contained" component={RouterLink} to="/demo">
              Book a demo
            </Button>
          </Stack>

          <IconButton
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280, pt: 2 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, pb: 1 }}>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {NAV_LINKS.map((item) => (
            <ListItem key={item.href} disablePadding>
              <ListItemButton onClick={() => setDrawerOpen(false)}>
                <Link component={RouterLink} to={item.href} sx={{ borderBottom: 'none', '&:hover': { borderBottom: 'none' }, width: '100%' }}>
                  <ListItemText primary={item.label} />
                </Link>
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton onClick={() => setDrawerOpen(false)}>
              <Link component={RouterLink} to="/demo" sx={{ borderBottom: 'none', '&:hover': { borderBottom: 'none' }, width: '100%' }}>
                <ListItemText primary="Book a demo" />
              </Link>
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
}

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        mt: 'auto',
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 4, md: 8 }}
          justifyContent="space-between"
        >
          <Box sx={{ maxWidth: 400 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {BRAND}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {TAGLINE}
            </Typography>
            <Link href={`mailto:${EMAIL}`} sx={{ borderBottom: 'none', '&:hover': { borderBottom: 'none' } }}>
              <Typography variant="body2">{EMAIL}</Typography>
            </Link>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
              gap: { xs: 4, sm: 6 },
              flex: 1,
            }}
          >
            {[
              {
                heading: 'Product',
                links: [
                  { label: 'How it works', href: '/how-it-works' },
                  { label: 'Features', href: '/features' },
                  { label: 'Compare', href: '/compare' },
                  { label: 'Pricing', href: '/pricing' },
                ],
              },
              {
                heading: 'Resources',
                links: [
                  { label: 'Blog', href: '/blog' },
                  { label: 'FAQ', href: '/pricing#faq' },
                  { label: 'Book a demo', href: '/demo' },
                  { label: 'Frappe Education', href: '/frappe-education' },
                ],
              },
              {
                heading: 'Legal',
                links: [
                  { label: 'Privacy', href: '/privacy' },
                  { label: 'Terms', href: '/terms' },
                ],
              },
            ].map((col) => (
              <Box key={col.heading}>
                <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                  {col.heading}
                </Typography>
                <Stack spacing={0.5}>
                  {col.links.map((item) => (
                    <Link
                      key={item.href}
                      component={RouterLink}
                      to={item.href}
                      sx={{ borderBottom: 'none', '&:hover': { borderBottom: 'none' } }}
                    >
                      <Typography variant="body2">{item.label}</Typography>
                    </Link>
                  ))}
                </Stack>
              </Box>
            ))}
          </Box>
        </Stack>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mt: 6, maxWidth: 700, lineHeight: 1.6 }}
        >
          {TRADEMARK_NOTICE}
        </Typography>
      </Container>
    </Box>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />
      <Box component="main" aria-label="Main content" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
