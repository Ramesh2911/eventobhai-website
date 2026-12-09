import type { MetadataRoute } from 'next';
import { apiGet } from '@/lib/api';
import { absoluteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, pages] = await Promise.all([
    apiGet<any[]>('/catalog/categories'),
    apiGet<any>('/catalog/products?limit=500'),
    apiGet<any[]>('/website/pages'),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/categories'), changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/products'), changeFrequency: 'daily', priority: 0.9 },
  ];

  const catRoutes: MetadataRoute.Sitemap = (categories || []).map((c) => ({
    url: absoluteUrl(`/categories/${c.slug}`),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const prodRoutes: MetadataRoute.Sitemap = ((products?.items ?? []) as any[]).map((p) => ({
    url: absoluteUrl(`/products/${p.slug}`),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const pageRoutes: MetadataRoute.Sitemap = (pages || [])
    .filter((p) => p.is_published !== 0)
    .map((p) => ({
      url: absoluteUrl(`/${p.slug}`),
      changeFrequency: 'monthly',
      priority: 0.5,
    }));

  return [...staticRoutes, ...catRoutes, ...prodRoutes, ...pageRoutes];
}
