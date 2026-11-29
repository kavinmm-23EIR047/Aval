/**
 * Text search that ignores capitals on both databases:
 * SQLite does this by default, PostgreSQL needs `mode: 'insensitive'`.
 */
export function like(value: string): { contains: string } {
  const postgres = /^postgres/.test(process.env.DATABASE_URL || '');
  return { contains: value, ...(postgres ? { mode: 'insensitive' } : {}) } as { contains: string };
}
