interface ApiNote {
  id: string;
  data: { target: string; locale: string };
}

/** Bind authored notes to exact public routes, independently of generated files. */
export function indexApiNotes<T extends ApiNote>(notes: T[], targets: Set<string>): Map<string, T[]> {
  const index = new Map<string, T[]>();
  for (const note of notes) {
    const { target, locale } = note.data;
    if (!targets.has(target)) {
      throw new Error(`API note ${note.id} targets a missing page: ${target}`);
    }
    const translations = index.get(target) ?? [];
    if (translations.some((entry) => entry.data.locale === locale)) {
      throw new Error(`Duplicate API notes for ${target} (${locale}): ${note.id}`);
    }
    translations.push(note);
    index.set(target, translations);
  }
  return index;
}

export function selectContentLocale(available: string[], requested: string): string | undefined {
  if (available.includes(requested)) return requested;
  if (available.includes('en')) return 'en';
  return undefined;
}
