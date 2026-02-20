export function formatDate(d: Date, locale = 'en'): string {
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}

// v2
