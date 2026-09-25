import { useEffect } from 'react';
import { DOMAIN, BRAND, FAQS, TIERS } from '../content.js';

interface SeoEntry {
  title: string;
  description: string;
  type?: string;
  jsonLd?: object | object[];
}

const SITE = `https://${DOMAIN}`;
const OG_IMAGE = `${SITE}/og.png`;

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND,
  url: SITE,
  email: `info@${DOMAIN}`,
  logo: `${SITE}/og.png`,
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND,
  url: SITE,
  publisher: { '@type': 'Organization', name: BRAND, url: SITE },
};

const SEO: Record<string, SeoEntry> = {
  '/': {
    title: 'Google Smart Classroom Portal',
    description:
      'Sync courses, rosters, and grades from Google Classroom into Smart Classroom Portal automatically, every 30 minutes. Built for independent K–12 schools. From $149/month.',
    type: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: BRAND,
        applicationCategory: 'EducationApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: TIERS[0].monthly, priceCurrency: 'USD' },
        description:
          'Sync courses, rosters, and grades from Google Classroom into Smart Classroom Portal automatically.',
        url: SITE,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Google Smart Classroom Portal — Google Classroom grades synced automatically',
        description:
          'Sync courses, rosters, and grades from Google Classroom into Smart Classroom Portal automatically, every 30 minutes.',
        url: SITE,
        isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.hero-summary'],
        },
      },
    ],
  },
  '/pricing': {
    title: 'Pricing — Smart Classroom Portal',
    description:
      'Three plans, priced per school, all prices public. $149, $249, or $399 a month. 30-day money-back guarantee. ROI calculator included.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  },
  '/features': {
    title: 'Features — Teacher, SLT & Admin tools — Smart Classroom Portal',
    description:
      'Google Classroom sync, 1-click report cards, school-wide analytics, KHDA compliance, Workspace provisioning, admissions, fee management, and a parent portal — all in one place.',
    type: 'website',
  },
  '/blog': {
    title: 'Blog — Smart Classroom Portal',
    description:
      'Notes on building for schools — sync, grading, and the operational details behind the Smart Classroom Portal.',
    type: 'website',
  },
  '/compare': {
    title: 'Smart Classroom Portal vs Orison ERP vs Edunation — School Software Comparison',
    description:
      'Sourced, numbers-based comparison of Smart Classroom Portal, Orison ERP, and Edunation for UAE and GCC school owners and principals.',
    type: 'website',
  },
  '/how-it-works': {
    title: 'How the sync works — Smart Classroom Portal',
    description:
      'Setup takes about 30 minutes. Read-only Classroom access, careful reconciliation, your own Smart Classroom Portal. The detail, in plain language.',
    type: 'article',
  },
  '/demo': {
    title: 'Book a demo — Smart Classroom Portal',
    description:
      'Fifteen minutes with someone who built the integration. We will tell you plainly whether it fits your school.',
    type: 'website',
  },
  '/frappe-education': {
    title: 'Frappe Education — the open-source foundation — Smart Classroom Portal',
    description:
      'Smart Classroom Portal is built on Frappe Education, the open-source education ERP. Full source code, no vendor lock-in, deploy anywhere. We add the Google Classroom sync layer.',
    type: 'article',
  },
  '/privacy': {
    title: 'Privacy policy — Smart Classroom Portal',
    description: 'Privacy policy and data processing addendum for Smart Classroom Portal.',
    type: 'website',
  },
  '/terms': {
    title: 'Terms of service — Smart Classroom Portal',
    description: 'Terms of service for Smart Classroom Portal.',
    type: 'website',
  },
};

const BREADCRUMB_LABELS: Record<string, string> = {
  '/features': 'Features',
  '/pricing': 'Pricing',
  '/how-it-works': 'How it works',
  '/compare': 'Compare',
  '/demo': 'Book a demo',
  '/frappe-education': 'Frappe Education',
  '/blog': 'Blog',
  '/privacy': 'Privacy',
  '/terms': 'Terms',
};

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string): void {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id: string, data: object): void {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.setAttribute('type', 'application/ld+json');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function removeJsonLd(id: string): void {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function buildBreadcrumb(pathname: string): object | null {
  const label = BREADCRUMB_LABELS[pathname];
  if (!label) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: label, item: `${SITE}${pathname}` },
    ],
  };
}

export function useDocumentTitle(pathname: string): void {
  useEffect(() => {
    const key = pathname.split('#')[0];
    const entry = SEO[key] ?? SEO['/'];

    document.title = entry.title;
    setMeta('name', 'description', entry.description);

    const url = `${SITE}${key === '/' ? '' : key}`;
    setLink('canonical', url);

    setMeta('property', 'og:title', entry.title);
    setMeta('property', 'og:description', entry.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', entry.type ?? 'website');
    setMeta('property', 'og:site_name', BRAND);
    setMeta('property', 'og:image', OG_IMAGE);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', entry.title);
    setMeta('name', 'twitter:description', entry.description);
    setMeta('name', 'twitter:image', OG_IMAGE);

    setJsonLd('org-jsonld', ORG_SCHEMA);
    setJsonLd('website-jsonld', WEBSITE_SCHEMA);

    if (entry.jsonLd) {
      setJsonLd('page-jsonld', entry.jsonLd as object);
    } else {
      removeJsonLd('page-jsonld');
    }

    const breadcrumb = buildBreadcrumb(key);
    if (breadcrumb) {
      setJsonLd('breadcrumb-jsonld', breadcrumb);
    } else {
      removeJsonLd('breadcrumb-jsonld');
    }

    removeJsonLd('article-jsonld');
  }, [pathname]);
}

export function useArticleSchema(post: {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  tags: string[];
} | null): void {
  useEffect(() => {
    if (!post) {
      removeJsonLd('article-jsonld');
      return;
    }
    const url = `${SITE}/blog/${post.slug}`;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.pubDate,
      author: { '@type': 'Organization', name: BRAND, url: SITE },
      publisher: {
        '@type': 'Organization',
        name: BRAND,
        logo: { '@type': 'ImageObject', url: OG_IMAGE },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      keywords: post.tags.join(', '),
    };
    setJsonLd('article-jsonld', schema);
  }, [post]);
}
