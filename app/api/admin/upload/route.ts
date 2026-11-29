import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { adminRoute, fail, ok } from '@/lib/api';

const ALLOWED: Record<string, string> = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif', 'image/svg+xml': '.svg', 'image/avif': '.avif',
};
const MAX = 8 * 1024 * 1024;

export const POST = adminRoute(async (req) => {
  const form = await req.formData();
  const files = form.getAll('files').filter((f): f is File => f instanceof File);
  if (!files.length) return fail('No files received.');
  const dir = path.join(process.cwd(), 'uploads', new Date().toISOString().slice(0, 7));
  await fs.mkdir(dir, { recursive: true });
  const urls: string[] = [];
  for (const f of files.slice(0, 12)) {
    const ext = ALLOWED[f.type];
    if (!ext) return fail(`${f.name}: only JPG, PNG, WEBP, GIF, AVIF or SVG images are allowed.`);
    if (f.size > MAX) return fail(`${f.name} is larger than 8 MB.`);
    const name = crypto.randomBytes(8).toString('hex') + ext;
    await fs.writeFile(path.join(dir, name), Buffer.from(await f.arrayBuffer()));
    urls.push(`/uploads/${path.basename(dir)}/${name}`);
  }
  return ok({ urls });
});
