import { useParams, Link as RouterLink, Navigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Section from '../components/Section';
import { getPost, formatDate, estimateReadTime } from '../lib/blog';
import { useArticleSchema } from '../hooks/useDocumentTitle';

const SANS = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  useArticleSchema(post ?? null);

  if (!post) return <Navigate to="/blog" replace />;

  const readTime = estimateReadTime(post.content);

  return (
    <Section maxWidth="md" noRule>
      <Button
        component={RouterLink}
        to="/blog"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 4, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
      >
        Back to Blog
      </Button>

      <Box component="article">
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        {formatDate(post.pubDate)} · {readTime} min read
      </Typography>
      <Typography
        variant="h1"
        component="h1"
        sx={{ mt: 1, mb: 2, fontFamily: SANS, fontWeight: 600, fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
      >
        {post.title}
      </Typography>
      <Typography className="hero-summary" variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 580 }}>
        {post.description}
      </Typography>

      {post.tags.length > 0 && (
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, mb: 5 }}>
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

      <Box
        className="prose-blog"
        sx={{
          maxWidth: 640,
          '& h1, & h2, & h3, & h4': {
            fontFamily: SANS,
            fontWeight: 600,
            mt: 4,
            mb: 2,
            color: 'text.primary',
          },
          '& h1': { fontSize: '1.6rem' },
          '& h2': { fontSize: '1.35rem' },
          '& h3': { fontSize: '1.15rem' },
          '& p': { mb: 2, lineHeight: 1.7, color: 'text.primary' },
          '& ul, & ol': { pl: 3, mb: 2, lineHeight: 1.7 },
          '& li': { mb: 1 },
          '& blockquote': {
            borderLeft: '3px solid',
            borderColor: 'primary.main',
            pl: 3,
            ml: 0,
            my: 3,
            fontStyle: 'italic',
            color: 'text.secondary',
          },
          '& code': {
            fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
            fontSize: '0.85em',
            bgcolor: 'action.hover',
            px: 0.5,
            borderRadius: 0.5,
          },
          '& pre': {
            bgcolor: 'action.hover',
            p: 2,
            borderRadius: 1,
            overflowX: 'auto',
            mb: 2,
          },
          '& table': {
            borderCollapse: 'collapse',
            width: '100%',
            mb: 2,
            '& th, & td': {
              border: '1px solid',
              borderColor: 'divider',
              p: 1.5,
              textAlign: 'left',
            },
            '& th': {
              fontWeight: 600,
              bgcolor: 'action.hover',
            },
          },
          '& a': {
            color: 'primary.main',
            textDecoration: 'underline',
          },
          '& hr': {
            border: 'none',
            borderTop: '1px solid',
            borderColor: 'divider',
            my: 4,
          },
        }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </Box>
      </Box>
    </Section>
  );
}
