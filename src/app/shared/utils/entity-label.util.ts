export function getEntityLabel(
  value: unknown,
  keys: string[] = ['name', 'email', 'key', 'id', '_id']
): string {
  if (value == null) {
    return '—';
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }

  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    for (const key of keys) {
      const candidate = record[key];
      if (typeof candidate === 'string' || typeof candidate === 'number') {
        return String(candidate);
      }
    }
  }

  return '—';
}