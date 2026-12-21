import { prisma } from '@/lib/prisma';
import { adminRoute, fail, ok, str } from '@/lib/api';
import { getAdmin, hashPassword, verifyPassword } from '@/lib/auth';

const KEYS = [
  'hero_line_1', 'hero_line_2', 'hero_line_3', 'hero_line_4', 'store_name', 'tagline', 'announcement', 'hero_title', 'hero_subtitle', 'story',
  'shipping_fee', 'free_shipping_min', 'cod_enabled', 'online_enabled',
  'contact_email', 'contact_phone', 'contact_phone_2', 'reviews', 'map_query', 'gstin', 'instagram_reel', 'instagram_reel_2', 'instagram_images', 'maps_url', 'google_rating', 'google_review_count', 'google_rating_breakdown', 'google_reviews_url', 'google_write_review_url', 'address', 'instagram', 'whatsapp',
];

export const PUT = adminRoute(async (req) => {
  const b = await req.json();

  if (b.newPassword !== undefined) {
    const admin = await getAdmin();
    const u = await prisma.user.findUnique({ where: { id: admin!.id } });
    if (!u || !verifyPassword(String(b.currentPassword ?? ''), u.passwordHash)) return fail('Current password is incorrect.');
    if (String(b.newPassword).length < 8) return fail('New password must be at least 8 characters.');
    const email = str(b.email, 200).toLowerCase() || u.email;
    await prisma.user.update({ where: { id: u.id }, data: { passwordHash: hashPassword(String(b.newPassword)), email } });
    return ok();
  }

  for (const key of KEYS) {
    if (key in b) {
      const value = str(b[key], 3000);
      await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
    }
  }
  return ok();
});
