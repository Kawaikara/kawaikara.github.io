import { readFileSync } from 'node:fs';
import { Converter } from 'typedoc';

const normalize = (text) =>
  text.replace(/[`]/g, '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();

function commentParts(text) {
  return text
    .split(
      /(?:^|\s+)@(?:param\s+\S+\s*-?|returns|throws|see|deprecated|internal)\s*/,
    )
    .map((part) => part.trim());
}

export function load(app) {
  const catalog = JSON.parse(
    readFileSync(process.env.KAWAI_DOC_TRANSLATIONS_FILE, 'utf8'),
  );
  const translations = new Map();
  for (const [english, korean] of Object.entries(catalog)) {
    const source = commentParts(english);
    const target = commentParts(korean);
    if (source.length !== target.length)
      throw new Error(`Translation tags differ: ${english}`);
    source.forEach((part, index) =>
      translations.set(normalize(part), target[index]),
    );
  }
  app.converter.on(Converter.EVENT_RESOLVE_END, (context) => {
    const missing = new Set();
    function translate(parts) {
      const source = normalize(parts.map((part) => part.text).join(''));
      if (!source) return parts;
      const translated = translations.get(source);
      if (translated !== undefined) return [{ kind: 'text', text: translated }];
      // Symbol-only references and code examples are not prose to translate.
      if (/^[\w.$<>:/-]+$/.test(source)) return parts;
      missing.add(source);
      return parts;
    }
    for (const reflection of Object.values(context.project.reflections)) {
      const comment = reflection.comment;
      if (!comment) continue;
      comment.summary = translate(comment.summary);
      for (const tag of comment.blockTags) {
        if (tag.tag === '@example' || tag.tag === '@see') continue;
        tag.content = translate(tag.content);
      }
    }
    if (missing.size)
      throw new Error(
        `Missing Korean API translations:\n${[...missing].join('\n')}`,
      );
  });
}
