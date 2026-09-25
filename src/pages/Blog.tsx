import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Section from '../components/Section';
import { getAllPosts, formatDate } from '../lib/blog';

const SANS = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';

export default function Blog() {
  const posts = getAllPosts();

  return (
    <Section maxWidth="lg" noRule>
      <Box component="article">
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        Blog
      </Typography>
      <Typography
        variant="h1"
        component="h1"
        sx={{ mt: 1, mb: 2, maxWidth: 640, fontFamily: SANS, fontWeight: 600 }}
      >
        Notes on building for schools
      </Typography>
      <Typography className="hero-summary" variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 540 }}>
        How we think about sync, grading, and the operational details behind the portal.
      </Typography>

      <Stack spacing={4}>
        {posts.map((post) => (
          <Box
            key={post.slug}
            component={RouterLink}
            to={`/blog/${post.slug}`}
            sx={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              p: { xs: 3, md: 4 },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              bgcolor: 'background.paper',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                borderColor: 'primary.main',
              },
            }}
          >
            <Typography variant="overline" sx={{ color: 'text.secondary' }}>
              {formatDate(post.pubDate)}
            </Typography>
            <Typography
              variant="h4"
              component="h2"
              sx={{ mt: 1, mb: 1.5, fontFamily: SANS, fontWeight: 600 }}
            >
              {post.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2, maxWidth: 620 }}>
              {post.description}
            </Typography>
            {post.tags.length > 0 && (
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {post.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    variant="outlined"
                    sx={{ borderColor: 'divider', color: 'text.secondary' }}
                  />
                ))}
              </Stack>
            )}
          </Box>
        ))}
      </Stack>
      </Box>
    </Section>
  );
}
