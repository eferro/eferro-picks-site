import { FilterDropdown, type FilterOption } from '../ui/FilterDropdown';
import { TALK_LANGUAGES, type TalkLanguage } from '../../types/talks';

interface LanguageFilterProps {
  selectedLanguage: TalkLanguage | null;
  onChange: (language: TalkLanguage | null) => void;
}

const languageOptions: FilterOption[] = TALK_LANGUAGES.map(language => ({
  value: language,
  label: language
}));

export function LanguageFilter({ selectedLanguage, onChange }: LanguageFilterProps) {
  return (
    <FilterDropdown
      label="Language"
      selectedValues={selectedLanguage ? [selectedLanguage] : []}
      options={languageOptions}
      onChange={([value]) => onChange(TALK_LANGUAGES.find(language => language === value) ?? null)}
      showAnyOption={true}
    />
  );
}
