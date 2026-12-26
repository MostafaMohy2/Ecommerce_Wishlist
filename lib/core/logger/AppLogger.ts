const REDACTED_KEYS = new Set([
  'password',
  'repassword',
  'token',
  'authorization',
  'phone',
  'email',
]);

function redactValue(value: unknown, depth = 0): unknown {
  if (depth > 4 || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(item => redactValue(item, depth + 1));
  }
  const output: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    output[key] = REDACTED_KEYS.has(key.toLowerCase())
      ? '[REDACTED]'
      : redactValue(entry, depth + 1);
  }
  return output;
}

function log(level: 'd' | 'i' | 'w' | 'e', tag: string, args: unknown[]): void {
  if (!__DEV__) {
    return;
  }
  const sanitized = args.map(arg => redactValue(arg));
  const prefix = `[${level.toUpperCase()}][${tag}]`;
  if (level === 'e') {
    console.error(prefix, ...sanitized);
  } else if (level === 'w') {
    console.warn(prefix, ...sanitized);
  } else {
    console.log(prefix, ...sanitized);
  }
}

export const AppLogger = {
  d: (tag: string, ...args: unknown[]): void => log('d', tag, args),
  i: (tag: string, ...args: unknown[]): void => log('i', tag, args),
  w: (tag: string, ...args: unknown[]): void => log('w', tag, args),
  e: (tag: string, ...args: unknown[]): void => log('e', tag, args),
};
