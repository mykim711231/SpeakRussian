import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const appSlug = basename(root).toLowerCase();
const doc = join(root, 'Doc');
const dictDir = join(doc, 'Dictionary');
const outDir = join(root, 'app', 'public', 'data');
const course = JSON.parse(readFileSync(join(doc, 'course.json'), 'utf8'));
const lang = course.locale;
const base = lang.split('-')[0].toLowerCase();
const readingKind = { zh: 'pinyin', ja: 'kana', th: 'thai-romanization', ar: 'romanization' }[base] || 'ipa';

const initialOf = (term) => {
  const first = term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toLowerCase();
  return /^[a-z]$/.test(first) ? first : '0';
};

export function parseDictionary(source) {
  const entries = [];
  const parts = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split(/^###\s+/m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    const header = (nl < 0 ? part : part.slice(0, nl)).trim();
    const body = nl < 0 ? '' : part.slice(nl + 1);
    const bar = header.indexOf('|');
    if (bar < 0) continue;
    const headword = header.slice(0, bar).trim();
    const reading = header.slice(bar + 1).trim();
    if (!headword) continue;
    const partOfSpeech = (body.match(/^- 품사:\s*(.*)$/m) || [])[1] || '';
    const etymology = (body.match(/^- 어원:\s*(.*)$/m) || [])[1] || '';
    const lemma = (body.match(/^- 원형:\s*(.*)$/m) || [])[1] || '';
    const status = (body.match(/^- 상태:\s*(\S+)\s*$/m) || [])[1] || 'draft';
    const senses = [...body.matchAll(/^\s+\d+\.\s+(.+)$/gm)].map((m) => m[1].trim());
    const sources = [...body.matchAll(/^  - (.+)$/gm)].map((m) => m[1].trim());
    entries.push({
      id: `${appSlug}:${lang}:${headword}`,
      lang,
      headword,
      reading: { value: reading, kind: readingKind },
      partOfSpeech: partOfSpeech || undefined,
      etymology: etymology || undefined,
      lemma: lemma || undefined,
      senses: senses.map((korean, i) => ({ id: `${appSlug}:${lang}:${headword}:${i + 1}`, order: i + 1, korean })),
      sources,
      status,
    });
  }
  return entries;
}

const byLetter = new Map();
for (const name of readdirSync(dictDir).filter((n) => /^dict-.*\.md$/.test(n))) {
  for (const entry of parseDictionary(readFileSync(join(dictDir, name), 'utf8'))) {
    const letter = initialOf(entry.headword);
    if (!byLetter.has(letter)) byLetter.set(letter, []);
    byLetter.get(letter).push(entry);
  }
}
mkdirSync(outDir, { recursive: true });
const index = [];
let total = 0;
for (const [letter, entries] of byLetter) {
  entries.sort((a, b) => a.headword.localeCompare(b.headword));
  writeFileSync(join(outDir, `dict-${letter}.json`), JSON.stringify(entries));
  index.push({ letter, count: entries.length });
  total += entries.length;
}
index.sort((a, b) => a.letter.localeCompare(b.letter));
writeFileSync(join(outDir, 'dict-index.json'), JSON.stringify({ lang, total, letters: index }));
console.log(`사전 ${total}개 · ${index.length}개 파일`);
