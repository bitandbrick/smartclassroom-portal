export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  tags: string[];
  heroImage: string;
  content: string;
  body: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  tags: string[];
  heroImage: string;
}

const POSTS = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, unknown> = {};

  for (const line of yamlBlock.split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let val: string = m[2].trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1).trim();
      const items = inner
        ? inner.split(',').map((s) => s.trim().replace(/^["']|["']$/g, ''))
        : [];
      data[key] = items;
      continue;
    }

    val = val.replace(/^["']|["']$/g, '');
    data[key] = val;
  }

  return { data, content };
}

function parsePost(path: string, raw: string): BlogPost {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  const { data, content } = parseFrontmatter(raw);
  return {
    slug,
    title: (data.title as string) ?? slug,
    description: (data.description as string) ?? '',
    pubDate: (data.pubDate as string) ?? '',
    tags: (data.tags as string[]) ?? [],
    heroImage: (data.heroImage as string) ?? '',
    content,
    body: raw,
  };
}

const ALL_POSTS: BlogPost[] = Object.entries(POSTS)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1));

export function getAllPosts(): BlogPostMeta[] {
  return ALL_POSTS.map(({ body, content, ...meta }) => meta);
}

export function getPost(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((p) => p.slug === slug);
}

export function estimateReadTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
