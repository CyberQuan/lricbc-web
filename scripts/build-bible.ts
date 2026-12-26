// One-time data-build script for the daily reading page (/reading).
// Bakes the Chinese Bible into src/data/bible/<book number>.json, so the site
// never calls an outside service for it at runtime.
//
// Source: 和合本, the 1919 translation (public domain), from
// github.com/Ezra-Zhao/bible-cuv-dataset, licensed CC BY 4.0. The credit line
// on /reading is required. Do not swap in 新标点和合本 (1988): the Hong Kong
// Bible Society is its copyright agent.
//
// Each file is { chapters: [[verse, ...], ...] }, indexed by chapter and verse.
// An empty string means the verse is merged into the one before (并于上节).
//
// Usage: npx tsx scripts/build-bible.ts
import fs from 'fs';
import path from 'path';
import { BIBLE_BOOKS } from '../src/lib/reading/books';

const CUV_URL =
  'https://raw.githubusercontent.com/Ezra-Zhao/bible-cuv-dataset/5d289d5a9c9984c74b14f227cd4d9f48de10f47a/data/books';
const OUT = path.join(process.cwd(), 'src', 'data', 'bible');

interface CuvVerse {
  book_code: string;
  chapter: number;
  verse: number;
  text: string;
}

// File names in the Chinese dataset, in Bible order.
const CODES =
  'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MAR LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(
    ' ',
  );

// The dataset is converted from Traditional character by character. These
// finish the job, so the text reads as printed Simplified editions do.
const FIXES: [RegExp, string][] = [
  [/遵著书/g, '遵着书'], [/按著名/g, '按着名'], [/著(?![名书])/g, '着'],
  [/藉/g, '借'], [/瞭亮/g, '了亮'], [/𫈟/g, '陈'], [/‧/g, '·'],
];

function cleanZh(text: string): string {
  if (text === '并于上节。') return '';
  return FIXES.reduce((t, [from, to]) => t.replace(from, to), text);
}

async function getText(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });

  for (const [index, book] of BIBLE_BOOKS.entries()) {
    const chapters: string[][] = [];
    for (const line of (await getText(`${CUV_URL}/${CODES[index]}.jsonl`)).split('\n')) {
      if (!line) continue;
      const v = JSON.parse(line) as CuvVerse;
      (chapters[v.chapter - 1] ??= [])[v.verse - 1] = cleanZh(v.text);
    }
    if (chapters.length !== book.chapters) throw new Error(`${book.en}: expected ${book.chapters} chapters, got ${chapters.length}`);
    for (const verses of chapters) {
      if (Array.from(verses).some((v) => v === undefined)) throw new Error(`${book.en}: missing verse`);
    }
    fs.writeFileSync(path.join(OUT, `${index + 1}.json`), JSON.stringify({ chapters }));
  }
  console.log('Done.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
