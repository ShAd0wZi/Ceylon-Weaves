import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/checkout/', '/account/', '/cart/'],
    },
    sitemap: 'https://www.ceylonweaves.co.uk/sitemap.xml',
  };
}
