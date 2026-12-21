import { useId, useState } from 'react';
import { BottomSheet } from './BottomSheet';
import type { CutoffMode, MealItem } from '../types/meal';

interface GoingAwaySheetProps {
  open: boolean;
  meals: MealItem[];
  cutoffMode: CutoffMode;
  onClose: () => void;
  onConfirmPauseIds: (mealIds: string[]) => void;
}

type MealScope = 'both' | 'lunch' | 'dinner';

export function GoingAwaySheet({
  open,
  meals,
  cutoffMode,
  onClose,
  onConfirmPauseIds,
}: GoingAwaySheetProps) {
  const titleId = useId();
  const minEditableDay = cutoffMode === 'after_cutoff' ? 2 : 1;

  const allDays = Array.from(new Set(meals.map((m) => m.dayIndex))).map((idx) => {
    const sample = meals.find((m) => m.dayIndex === idx)!;
    return {
      dayIndex: idx,
      dayShort: sample.dayShort,
      dateNumber: sample.dateNumber,
      monthShort: sample.monthShort,
      disabled: idx < minEditableDay,
    };
  });

  const [rangeStart, setRangeStart] = useState<number | null>(null);
  const [rangeEnd, setRangeEnd] = useState<number | null>(null);
  const [scope, setScope] = useState<MealScope>('both');

  const handleDayTap = (dayIndex: number, disabled: boolean) => {
    if (disabled) return;
    if (rangeStart === null || (rangeStart !== null && rangeEnd !== null)) {
      setRangeStart(dayIndex);
      setRangeEnd(null);
      return;
    }
    if (dayIndex < rangeStart) {
      setRangeEnd(rangeStart);
      setRangeStart(dayIndex);
    } else {
      setRangeEnd(dayIndex);
    }
  };

  const applyPreset = (start: number, end: number) => {
    const clampedStart = Math.max(minEditableDay, start);
    const clampedEnd = Math.min(6, Math.max(clampedStart, end));
    setRangeStart(clampedStart);
    setRangeEnd(clampedEnd);
  };

  const effectiveEnd = rangeStart !== null ? (rangeEnd ?? rangeStart) : null;

  const selectedMeals =
    rangeStart !== null && effectiveEnd !== null
      ? meals.filter(
          (m) =>
            m.dayIndex >= rangeStart &&
            m.dayIndex <= effectiveEnd &&
            m.status !== 'skipped' &&
            (scope === 'both' || m.mealType === scope),
        )
      : [];

  const formatRangeLabel = () => {
    if (rangeStart === null || effectiveEnd === null) return '';
    const s = allDays.find((d) => d.dayIndex === rangeStart);
    const e = allDays.find((d) => d.dayIndex === effectiveEnd);
    if (!s || !e) return '';
    if (s.dayIndex === e.dayIndex) return `${s.dayShort}, ${s.monthShort} ${s.dateNumber}`;
    return `${s.dayShort} ${s.dateNumber} – ${e.dayShort} ${e.dateNumber}`;
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Pause meals"
      subtitle="December 2026"
      titleId={titleId}
      headerRight={
        <button
          type="button"
          style={{
            border: 0,
            background: 'none',
            color: rangeStart !== null ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: '14px',
            fontWeight: 600,
            cursor: rangeStart !== null ? 'pointer' : 'default',
            padding: '8px 0',
          }}
          disabled={rangeStart === null}
          onClick={() => {
            setRangeStart(null);
            setRangeEnd(null);
          }}
        >
          Clear
        </button>
      }
      footer={
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={selectedMeals.length === 0}
          onClick={() => {
            onConfirmPauseIds(selectedMeals.map((m) => m.id));
            setRangeStart(null);
            setRangeEnd(null);
            onClose();
          }}
        >
          {selectedMeals.length > 0
            ? `Pause ${selectedMeals.length} ${selectedMeals.length === 1 ? 'meal' : 'meals'}`
            : 'Pick dates to pause'}
        </button>
      }
    >
      <div className="kenko-pill-group">
        {cutoffMode !== 'after_cutoff' && (
          <button
            type="button"
            className="filter-chip"
            aria-pressed={rangeStart === 1 && effectiveEnd === 1}
            onClick={() => applyPreset(1, 1)}
          >
            Tomorrow
          </button>
        )}
        <button
          type="button"
          className="filter-chip"
          aria-pressed={rangeStart === minEditableDay && effectiveEnd === minEditableDay + 2}
          onClick={() => applyPreset(minEditableDay, minEditableDay + 2)}
        >
          Next 3 days
        </button>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={rangeStart === 2 && effectiveEnd === 6}
          onClick={() => applyPreset(2, 6)}
        >
          Mon–Fri
        </button>
      </div>

      <div className="ios-group ios-group--padded" style={{ paddingBlock: '12px' }}>
        <div className="range-week-grid" role="group" aria-label="Select pause dates">
          {allDays.map((d) => {
            const isStart = rangeStart === d.dayIndex;
            const isEnd = effectiveEnd === d.dayIndex && rangeStart !== null;
            const inRange =
              rangeStart !== null &&
              effectiveEnd !== null &&
              d.dayIndex > rangeStart &&
              d.dayIndex < effectiveEnd;
            const hasBand =
              rangeStart !== null &&
              effectiveEnd !== null &&
              rangeStart !== effectiveEnd &&
              d.dayIndex >= rangeStart &&
              d.dayIndex <= effectiveEnd;

            return (
              <div
                key={d.dayIndex}
                className={`range-cell ${hasBand ? 'range-cell--band' : ''} ${
                  isStart ? 'range-cell--start' : ''
                } ${isEnd ? 'range-cell--end' : ''} ${inRange ? 'range-cell--mid' : ''}`}
              >
                <span className="range-day-label">{d.dayShort}</span>
                <button
                  type="button"
                  disabled={d.disabled}
                  aria-pressed={isStart || isEnd || inRange}
                  aria-label={`${d.dayShort}, ${d.monthShort} ${d.dateNumber}`}
                  className={`range-date-btn ${isStart || isEnd ? 'range-date-btn--edge' : ''}`}
                  onClick={() => handleDayTap(d.dayIndex, d.disabled)}
                >
                  {d.dateNumber}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="ios-section-caption">Which meals?</div>
        <div className="segmented-control" style={{ width: '100%' }} role="group" aria-label="Meal scope">
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={scope === 'both'}
            onClick={() => setScope('both')}
          >
            Both
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={scope === 'lunch'}
            onClick={() => setScope('lunch')}
          >
            Lunch only
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={scope === 'dinner'}
            onClick={() => setScope('dinner')}
          >
            Dinner only
          </button>
        </div>
      </div>

      {rangeStart !== null && (
        <div
          className="ios-group ios-group--padded"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBlock: '12px',
            fontSize: '13px',
          }}
        >
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {formatRangeLabel()}
          </span>
          <span className="tabular" style={{ fontWeight: 600, color: 'var(--accent)' }}>
            {selectedMeals.length > 0
              ? `${selectedMeals.length} ${selectedMeals.length === 1 ? 'meal' : 'meals'} → +${selectedMeals.length} credit${selectedMeals.length === 1 ? '' : 's'}`
              : 'Already paused'}
          </span>
        </div>
      )}
    </BottomSheet>
  );
}
