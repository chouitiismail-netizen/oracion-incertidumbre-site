// JSON-LD Schema generators for SEO
// Safe to add - does not modify existing files

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oracion-incertidumbre-site.vercel.app";
const siteName = "Oraciones para la incertidumbre";
const siteDescription = "Oraciones y reflexiones para confiar en Dios cuando el futuro es incierto, tomar decisiones con paz y soltar el control.";

export interface ArticleSchemaProps {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  keywords?: string[];
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

// WebSite schema for homepage
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    description: siteDescription,
    url: baseUrl,
    inLanguage: "es",
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: baseUrl,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// Organization schema
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: baseUrl,
    description: siteDescription,
    sameAs: [
      "https://www.jesuscontigo.org/",
    ],
  };
}

// Article schema for prayer pages
export function generateArticleSchema({
  title,
  description,
  slug,
  publishedAt,
  updatedAt,
  keywords = [],
}: ArticleSchemaProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    url: `${baseUrl}/${slug}`,
    datePublished: publishedAt,
    dateModified: updatedAt,
    inLanguage: "es",
    keywords: keywords.join(", "),
    author: {
      "@type": "Organization",
      name: siteName,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: baseUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/${slug}`,
    },
  };
}

// BreadcrumbList schema
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// WebPage schema for legal pages
export function generateWebPageSchema({
  title,
  description,
  slug,
  updatedAt,
}: {
  title: string;
  description: string;
  slug: string;
  updatedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description,
    url: `${baseUrl}/${slug}`,
    dateModified: updatedAt,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: siteName,
      url: baseUrl,
    },
  };
}
