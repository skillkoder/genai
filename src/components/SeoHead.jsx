import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  keywords,
  canonicalPath = '/',
  schema = [],
}) {
  useEffect(() => {
    const canonicalUrl = `${siteConfig.domain}${canonicalPath}`;
    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Inject structured data JSON-LD scripts cleanly per route
    const existingSchemas = document.head.querySelectorAll('script[data-seo-schema="true"]');
    existingSchemas.forEach((node) => node.remove());

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      name: siteConfig.brandName,
      alternateName: siteConfig.shortName,
      url: siteConfig.domain,
      logo: `${siteConfig.domain}/images/skillkoder-logo.png`,
      telephone: siteConfig.phoneHref,
      email: siteConfig.email,
      priceRange: '₹20,000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.area}`,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.pincode,
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'City', name: 'Hyderabad' },
        { '@type': 'Country', name: 'India' },
      ],
      availableLanguage: siteConfig.languages,
    };

    const allSchemas = [orgSchema, ...schema];
    allSchemas.forEach((item) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-schema', 'true');
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [title, description, keywords, canonicalPath, schema]);

  return null;
}
