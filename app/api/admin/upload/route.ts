import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { put } from '@vercel/blob';
import { adminRoute, fail, ok } from '@/lib/api';

const ALLOWED: Record<string, string> = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif', 'image/svg+xml': '.svg', 'image/avif': '.avif',
};
// Vercel rejects request bodies above ~4.5 MB, so keep one limit everywhere.
const MAX = 4 * 1024 * 1024;

export const POST = adminRoute(async (req) => {
  const form = await req.formData();
  const files = form.getAll('files').filter((f): f is File => f instanceof File);
  if (!files.length) return fail('No files received.');

  const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
  if (!useBlob && process.env.VERCEL) {
    return fail('Image storage is not set up. In Vercel: Storage → Create → Blob (public), connect it to this project, then redeploy.');
  }

  const month = new Date().toISOString().slice(0, 7);
  const urls: string[] = [];
  for (const f of files.slice(0, 12)) {
    const ext = ALLOWED[f.type];
    if (!ext) return fail(`${f.name}: only JPG, PNG, WEBP, GIF, AVIF or SVG images are allowed.`);
    if (f.size > MAX) return fail(`${f.name} is larger than 4 MB. Please resize it and try again.`);
    const name = crypto.randomBytes(8).toString('hex') + ext;

    if (useBlob) {
      const blob = await put(`products/${month}/${name}`, f, { access: 'public', contentType: f.type });
      urls.push(blob.url);
    } else {
      const dir = path.join(process.cwd(), 'uploads', month);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, name), Buffer.from(await f.arrayBuffer()));
      urls.push(`/uploads/${month}/${name}`);
    }
  }
  return ok({ urls });
});
