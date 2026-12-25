import { useEffect } from 'react';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ArticleSchemaInput {
  headline: string;
  description: string;
  section?: string;
  authorName?: string;
  datePublished?: string;
  dateModified?: string;
}

export interface FounderProfileInput {
  name: string;
  education: string;
  jobTitle: string;
  email: string;
  image: string;
  orgName: string;
  orgUrl: string;
}

export interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  robots?: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  isToolPage?: boolean;
  toolName?: string;
  faqs?: Array<{ question: string; answer: string }>;
  article?: ArticleSchemaInput;
  founderProfile?: FounderProfileInput;
}

const SITE_DOMAIN = 'https://www.rajlanguagebox.online';
const PARENT_NETWORK_URL = 'https://www.rajtoolbox.com/';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path = '/',
  robots = 'index, follow',
  ogType = 'website',
  ogImage,
  breadcrumbs,
  isToolPage,
  toolName,
  faqs,
  article,
  founderProfile,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_DOMAIN}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'RajLanguageBox');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (ogImage) {
      upsertMeta('property', 'og:image', ogImage);
      upsertMeta('name', 'twitter:image', ogImage);
    }

    upsertCanonical(canonicalUrl);

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_DOMAIN}/#organization`,
        name: 'RajLanguageBox',
        url: `${SITE_DOMAIN}/`,
        email: 'rajdailytools@gmail.com',
        parentOrganization: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: PARENT_NETWORK_URL,
        },
        founder: {
          '@id': `${SITE_DOMAIN}/about-founder/#person`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_DOMAIN}/#website`,
        url: `${SITE_DOMAIN}/`,
        name: 'RajLanguageBox',
        description:
          'Free online language learning guides, translation, grammar, vocabulary, and text utility tools from the RajToolBox Network.',
        publisher: { '@id': `${SITE_DOMAIN}/#organization` },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${SITE_DOMAIN}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
        })),
      });
    }

    if (isToolPage && toolName) {
      graph.push({
        '@type': 'WebApplication',
        name: `${toolName} – RajLanguageBox`,
        url: canonicalUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }

    if (article) {
      graph.push({
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        mainEntityOfPage: canonicalUrl,
        articleSection: article.section || 'Language Guides',
        author: {
          '@type': 'Person',
          name: article.authorName || 'Raj Singh Sengar',
          url: `${SITE_DOMAIN}/about-founder`,
        },
        publisher: { '@id': `${SITE_DOMAIN}/#organization` },
        ...(article.datePublished ? { datePublished: article.datePublished } : {}),
        ...(article.dateModified ? { dateModified: article.dateModified } : {}),
      });
    }

    if (founderProfile) {
      const personId = `${SITE_DOMAIN}/about-founder/#person`;
      graph.push({
        '@type': 'Person',
        '@id': personId,
        name: founderProfile.name,
        jobTitle: founderProfile.jobTitle,
        email: `mailto:${founderProfile.email}`,
        image: founderProfile.image,
        url: canonicalUrl,
        alumniOf: undefined,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: founderProfile.education,
        },
        worksFor: {
          '@type': 'Organization',
          name: founderProfile.orgName,
          url: founderProfile.orgUrl,
        },
      });
      graph.push({
        '@type': 'ProfilePage',
        '@id': `${canonicalUrl}#profilepage`,
        url: canonicalUrl,
        name: title,
        description,
        mainEntity: { '@id': personId },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const scriptId = 'rajlanguagebox-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, robots, ogType, ogImage, breadcrumbs, isToolPage, toolName, faqs, article, founderProfile]);

  return null;
}
