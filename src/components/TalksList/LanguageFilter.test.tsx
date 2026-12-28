import { screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { LanguageFilter } from './LanguageFilter';
import { renderWithRouter } from '../../test/router';
import type { TalkLanguage } from '../../types/talks';

async function openMenu() {
  // Headless UI opens the menu through an async transition
  await act(async () => {
    fireEvent.click(screen.getByRole('button'));
  });
}

describe('LanguageFilter', () => {
  it('shows only the label when no language is selected', () => {
    renderWithRouter(<LanguageFilter selectedLanguage={null} onChange={() => {}} />);

    expect(screen.getByRole('button')).toHaveTextContent(/^Language$/);
  });

  it('shows the selected language in the button', () => {
    renderWithRouter(<LanguageFilter selectedLanguage="Spanish" onChange={() => {}} />);

    expect(screen.getByRole('button', { name: 'Language: Spanish' })).toBeInTheDocument();
  });

  it.each<[string, TalkLanguage | null, RegExp, TalkLanguage | null]>([
    ['selects a language', null, /^Spanish/, 'Spanish'],
    ['replaces the selected language', 'Spanish', /^English/, 'English'],
    ['clears the language when it is selected again', 'Spanish', /^Spanish/, null],
    ['clears the language with Any', 'Spanish', /^Any/, null],
  ])('%s', async (_name, selected, option, expected) => {
    const onChange = vi.fn<(language: TalkLanguage | null) => void>();
    renderWithRouter(<LanguageFilter selectedLanguage={selected} onChange={onChange} />);

    await openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: option }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(expected);
  });
});
