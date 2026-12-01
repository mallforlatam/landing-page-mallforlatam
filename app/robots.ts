import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Cloudflare ("Managed robots.txt") antepone su bloque de bots de IA a
// este archivo; aquí solo se permite el sitio y se declara el sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
