export const SITE = {
  name: 'EventoBhai',
  tagline: 'आपका Event हमारी जिम्मेदारी',
  description:
    'EventoBhai — fresh vegetables, fruits, flowers & grocery delivered for your events and daily needs. Bulk orders, 20% advance, pan-India vendors.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  phone: '+91 98765 43210',
  email: 'support@eventobhai.com',
  colors: { primary: '#1B5E20', accent: '#F57C00' },
};

export function absoluteUrl(path = '') {
  return `${SITE.url}${path}`;
}
