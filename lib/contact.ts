import type { Settings } from './store';

/** Contact details from settings, in the shapes the landing page needs. */
export function contactInfo(s: Settings) {
  const phones = [s.contact_phone, s.contact_phone_2].map((p) => (p || '').trim()).filter(Boolean);
  const insta = (s.instagram || '').trim();
  const handle = insta.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[/?#].*$/, '').replace(/^@/, '');
  const whatsapp = (s.whatsapp || '').replace(/\D/g, '');
  const address = (s.address || '').trim();
  // what Google Maps searches for; set map_query to the shop's exact place name or coordinates if the address alone lands in the wrong spot
  const mapQuery = (s.map_query || '').trim() || address;
  return {
    phones,
    tel: (p: string) => `tel:${p.replace(/[^\d+]/g, '').replace(/^(\d{10})$/, '+91$1')}`,
    email: (s.contact_email || '').trim(),
    supportEmail: (s.support_email || 'support@avalboutiques.com').trim(),
    instagramUrl: handle ? `https://instagram.com/${handle}` : '',
    handle,
    whatsappUrl: (text = 'Hi Aval! I would like to know more about your collections.') => (whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}` : ''),
    address,
    mapsUrl: (s.maps_url || '').trim() || (mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : ''),
    mapsEmbed: mapQuery ? `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed` : '',
  };
}

export type Review = { name: string; place: string; text: string };

/** Google rating summary from settings; null when no rating is set. */
export function googleSummary(s: Settings) {
  const rating = parseFloat(s.google_rating || '');
  if (!rating) return null;
  const breakdown = (s.google_rating_breakdown || '').split(',').map((n) => Math.max(0, parseInt(n, 10) || 0));
  while (breakdown.length < 5) breakdown.push(0);
  const maps = (s.maps_url || '').trim();
  return {
    rating: Math.min(5, rating),
    count: parseInt(s.google_review_count || '0', 10) || 0,
    breakdown: breakdown.slice(0, 5),
    allUrl: (s.google_reviews_url || '').trim() || maps,
    writeUrl: (s.google_write_review_url || '').trim() || maps,
  };
}

/** Reviews are kept in settings, one per line: Name | Place | Review */
export function parseReviews(raw = ''): Review[] {
  return raw.split(/\r?\n/).map((l) => l.split('|').map((x) => x.trim())).filter((p) => p.length >= 3 && p[0] && p[2])
    .map(([name, place, ...rest]) => ({ name, place, text: rest.join(' | ') }));
}
