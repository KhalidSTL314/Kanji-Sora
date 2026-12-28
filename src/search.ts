import type { Kanji } from './api/kanji'

// Matches regardless of case, width, katakana/hiragana, and okurigana markers.
const normalize = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[.\-\s]/g, '')

export function filterKanji(list: Kanji[], query: string, level: string) {
  const q = normalize(query)
  return list.filter(
    (k) =>
      (!level || String(k.jlpt) === level) &&
      [k.character, ...k.meanings, ...k.onyomi, ...k.kunyomi].some((t) => normalize(t).includes(q)),
  )
}
