import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, it, expect } from 'vitest';
import { TALK_LANGUAGES } from './types/talks';

interface RawTalk {
  title: string;
  language?: unknown;
}

describe('public/data/talks.json', () => {
  it('states a valid language for every talk', () => {
    const talks: RawTalk[] = JSON.parse(
      readFileSync(join(process.cwd(), 'public', 'data', 'talks.json'), 'utf-8')
    );
    const validLanguages: readonly unknown[] = TALK_LANGUAGES;

    const invalid = talks
      .filter(talk => !validLanguages.includes(talk.language))
      .map(talk => `${talk.title} (${String(talk.language)})`);

    expect(talks.length).toBeGreaterThan(0);
    expect(invalid).toEqual([]);
  });
});
