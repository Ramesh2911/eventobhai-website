# EventoBhai — Marketing Website

SEO-first Next.js 16 site (App Router). Content comes from the API's CMS (pages, menus, catalog).

## Stack

- Next.js 16 + TypeScript + Tailwind CSS 4
- Server components fetch from `http://localhost:5000/api/v1` (ISR `revalidate`)
- JSON-LD (Organization, Product, CollectionPage, ItemList), Open Graph, `sitemap.xml`, `robots.txt`

## Setup

```bash
npm install
# ensure API server is running on :5000
npm run dev        # http://localhost:3000
npm run build      # production build (verified)
npm start
```

### Env

| Key | Default |
| --- | --- |
| `API_URL` | `http://localhost:5000/api/v1` |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` (set to production domain for canonical/sitemap) |

## Routes

| Route | Data |
| --- | --- |
| `/` | hero, categories, featured, top-rated, why-us |
| `/categories`, `/categories/[slug]` | catalog + SEO meta from CMS |
| `/products`, `/products/[slug]` | filters, pagination, Product JSON-LD |
| `/[slug]` | CMS pages (about, terms, privacy, FAQs…) |
| `/sitemap.xml`, `/robots.txt` | generated |

## Notes

- `cacheComponents` is **off** in `next.config.ts` so classic `revalidate` ISR works (Next 16 default template enables it; it conflicts with `export const revalidate`).
- Page content is admin-entered HTML rendered via `dangerouslySetInnerHTML` (trusted CMS only).
- Header/footer menus load from `GET /website/menus`.
