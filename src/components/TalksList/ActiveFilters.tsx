import type { TalksFilter } from '../../utils/TalksFilter';
import type { YearFilterData } from './YearFilter';
import { FilterChip } from '../ui';

interface ActiveFiltersProps {
  filter: TalksFilter;
  yearFilter: YearFilterData | null;
  onRemoveConference: () => void;
  onRemoveYearFilter: () => void;
  onRemoveHasNotes: () => void;
  onRemoveRating: () => void;
  onRemoveQuickWatch: () => void;
  onRemoveFormat: (format: string) => void;
  onRemoveLanguage: () => void;
  onRemoveQuery: () => void;
}

export function ActiveFilters({
  filter,
  yearFilter,
  onRemoveConference,
  onRemoveYearFilter,
  onRemoveHasNotes,
  onRemoveRating,
  onRemoveQuickWatch,
  onRemoveFormat,
  onRemoveLanguage,
  onRemoveQuery,
}: ActiveFiltersProps) {
  // Check if any filters are active
  const hasActiveFilters =
    filter.conference ||
    yearFilter ||
    filter.hasNotes ||
    filter.quickWatch ||
    filter.rating === 5 ||
    filter.formats.length > 0 ||
    filter.language ||
    filter.query.trim() !== '';

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <div className="mb-6 space-y-2 sm:space-y-3">
      {filter.query.trim() !== '' && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Search:</span>
          <FilterChip
            onRemove={onRemoveQuery}
            ariaLabel="Remove search filter"
          >
            {filter.query}
          </FilterChip>
        </div>
      )}

      {filter.conference && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Conference:</span>
          <FilterChip onRemove={onRemoveConference}>
            {filter.conference}
          </FilterChip>
        </div>
      )}

      {yearFilter && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Year:</span>
          <FilterChip onRemove={onRemoveYearFilter}>
            {yearFilter.type === 'specific' && yearFilter.year ? (
              yearFilter.year
            ) : yearFilter.type === 'before' ? (
              `Before ${yearFilter.year}`
            ) : yearFilter.type === 'after' ? (
              `After ${yearFilter.year}`
            ) : yearFilter.type === 'last2' ? (
              'Last 2 Years'
            ) : (
              'Last 5 Years'
            )}
          </FilterChip>
        </div>
      )}

      {filter.hasNotes && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Filter:</span>
          <FilterChip
            onRemove={onRemoveHasNotes}
            ariaLabel="Remove Has Notes filter"
          >
            Has Notes
          </FilterChip>
        </div>
      )}

      {filter.quickWatch && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Filter:</span>
          <FilterChip
            onRemove={onRemoveQuickWatch}
            ariaLabel="Remove Quick Watch filter"
          >
            Quick Watch
          </FilterChip>
        </div>
      )}

      {filter.rating === 5 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Filter:</span>
          <FilterChip
            onRemove={onRemoveRating}
            ariaLabel="Remove Top Picks filter"
          >
            ⭐ Top Picks
          </FilterChip>
        </div>
      )}

      {filter.formats.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Format:</span>
          {filter.formats.map(fmt => (
            <FilterChip
              key={fmt}
              onRemove={() => onRemoveFormat(fmt)}
            >
              {fmt.charAt(0).toUpperCase() + fmt.slice(1)}
            </FilterChip>
          ))}
        </div>
      )}

      {filter.language && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-500">Language:</span>
          <FilterChip onRemove={onRemoveLanguage}>
            {filter.language}
          </FilterChip>
        </div>
      )}
    </div>
  );
}