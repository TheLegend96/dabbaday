import { Clock, Lock } from 'iconsax-reactjs';
import { useState } from 'react';
import type { CutoffMode, MealItem, NavTab } from '../types/meal';
import { MealCard } from './MealCard';
import { PauseBanner } from './PauseBanner';

interface MyMealsViewProps {
  meals: MealItem[];
  selectedDayIndex: number;
  onSelectDay: (dayIndex: number) => void;
  cutoffMode: CutoffMode;
  creditCount: number;
  mealsRemaining?: number;
  recentlyUpdatedMealId: string | null;
  onManageMeal: (meal: MealItem) => void;
  onOpenPauseSheet: () => void;
  onNavigate: (tab: NavTab) => void;
}

export function MyMealsView({
  meals,
  selectedDayIndex,
  onSelectDay,
  cutoffMode,
  creditCount,
  mealsRemaining = 18,
  recentlyUpdatedMealId,
  onManageMeal,
  onOpenPauseSheet,
  onNavigate,
}: MyMealsViewProps) {
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  const days = Array.from(new Set(meals.map((m) => m.dayIndex))).map((idx) => {
    const dayMeals = meals.filter((m) => m.dayIndex === idx);
    const sample = dayMeals[0];
    return {
      dayIndex: idx,
      dayShort: sample.dayShort,
      dateNumber: sample.dateNumber,
      monthShort: sample.monthShort,
      dayFull: sample.dayFull,
      meals: dayMeals,
    };
  });

  const activeDay = days.find((d) => d.dayIndex === selectedDayIndex) ?? days[1];

  const isDayLocked =
    activeDay.meals[0]?.alwaysLocked ||
    (activeDay.dayIndex === 1 && cutoffMode === 'after_cutoff');

  const dayCutoffText =
    activeDay.dayIndex === 1 && cutoffMode === 'after_cutoff'
      ? 'Closed at 9 PM'
      : activeDay.meals[0]?.cutoffText ?? '';

  return (
    <div className="mymeals-root">
      {/* Pure-White Header matching reference */}
      <header className="mymeals-topbar">
        <h1 className="mymeals-title">MY MEALS</h1>
        <button
          type="button"
          className="mymeals-balance-pill tabular"
          onClick={() => onNavigate('credits')}
          aria-label={`${mealsRemaining} meals left, ${creditCount} credits. View meal credits`}
        >
          <span className="mymeals-balance-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 3v7a2.5 2.5 0 0 0 2.5 2.5V21M12 3v7a2.5 2.5 0 0 1-2.5 2.5M9.5 3v4M17.5 3c1.6 2 2 5 2 8v10M17.5 3v18"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            <strong>{mealsRemaining}</strong> Meals
          </span>
        </button>
      </header>

      <div
        className="segmented-control segmented-control--full"
        role="group"
        aria-label="View mode"
      >
        <button
          type="button"
          className="segmented-btn"
          aria-pressed={viewMode === 'day'}
          onClick={() => setViewMode('day')}
        >
          Day
        </button>
        <button
          type="button"
          className="segmented-btn"
          aria-pressed={viewMode === 'week'}
          onClick={() => setViewMode('week')}
        >
          Week
        </button>
      </div>

      {viewMode === 'day' ? (
        <>
          {/* Borderless 7-Day Strip directly on Pure White */}
          <div className="week-strip mymeals-week-strip" role="group" aria-label="Select a day">
            {days.map((day) => {
              const modifiedMeals = day.meals.filter((m) => m.status !== 'scheduled');
              return (
                <button
                  key={day.dayIndex}
                  type="button"
                  className={`day-pill ${day.dayIndex === 0 ? 'day-pill--today' : ''}`}
                  aria-pressed={day.dayIndex === activeDay.dayIndex}
                  aria-label={day.dayFull}
                  onClick={() => onSelectDay(day.dayIndex)}
                >
                  <span className="day-pill-name">{day.dayShort}</span>
                  <span className="day-pill-date">{day.dateNumber}</span>
                  <span className="day-pill-dots" aria-hidden="true">
                    {modifiedMeals.map((m) => (
                      <span
                        key={m.id}
                        className={`day-dot ${
                          m.status === 'swapped' ? 'day-dot--swapped' : 'day-dot--skipped'
                        }`}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <section aria-label={activeDay.dayFull}>
            <div className="editorial-head-row mymeals-day-head">
              <h2 className="editorial-heading" style={{ fontSize: '20px' }}>
                {activeDay.dayFull}
              </h2>
              <span className="mymeals-cutoff-text" role="status">
                {isDayLocked && <Lock size={13} variant="Linear" aria-hidden="true" />}
                <span>{dayCutoffText}</span>
              </span>
            </div>

            <div className="meal-list">
              {activeDay.meals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  cutoffMode={cutoffMode}
                  onManage={onManageMeal}
                  justUpdated={recentlyUpdatedMealId === meal.id}
                />
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="week-list-open">
          {days.map((day) => {
            const locked =
              day.meals[0]?.alwaysLocked ||
              (day.dayIndex === 1 && cutoffMode === 'after_cutoff');
            const rawCutoff = day.meals[0]?.cutoffText ?? '';
            const shortCutoff = rawCutoff
              .replace(/^Open until\s+/i, '')
              .replace(/^9 PM on\s+(.+)$/i, '$1 · 9 PM');

            return (
              <section key={day.dayIndex} className="week-day-open" aria-label={day.dayFull}>
                <div className="week-day-header">
                  <span className="editorial-heading" style={{ fontSize: '17px' }}>
                    {day.dayFull}
                  </span>
                  <span
                    className={`week-cutoff-meta ${locked ? 'week-cutoff-meta--locked' : ''}`}
                    aria-label={locked ? 'Closed' : rawCutoff}
                  >
                    {locked ? (
                      <>
                        <Lock size={13} variant="Linear" aria-hidden="true" />
                        <span>Closed</span>
                      </>
                    ) : (
                      <>
                        <Clock size={14} color="#16a365" variant="Linear" aria-hidden="true" />
                        <span className="tabular">{shortCutoff}</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="week-meal-pills">
                  {day.meals.map((meal) => {
                    const isSwapped = meal.status === 'swapped';
                    const isSkipped = meal.status === 'skipped';
                    return (
                      <button
                        key={meal.id}
                        type="button"
                        className="week-meal-chip"
                        onClick={() => onManageMeal(meal)}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                          <span className="veg-mark" aria-hidden="true">
                            <span className="veg-dot" />
                          </span>
                          <span
                            style={{
                              fontSize: '13px',
                              fontWeight: 500,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              textDecoration: isSkipped ? 'line-through' : 'none',
                              color: isSkipped ? 'var(--text-muted)' : 'var(--text-primary)',
                            }}
                          >
                            {meal.mealType === 'lunch' ? 'Lunch' : 'Dinner'} ·{' '}
                            {isSwapped ? meal.alternateTitle : meal.title}
                          </span>
                        </span>

                        {isSkipped ? (
                          <span className="status-pill status-pill--skipped">Skipped</span>
                        ) : isSwapped ? (
                          <span className="status-pill status-pill--swapped">Light</span>
                        ) : (
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 600,
                              color: locked ? 'var(--text-muted)' : 'var(--accent)',
                              flexShrink: 0,
                            }}
                          >
                            {locked ? 'View' : 'Edit'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <div className="pause-banner-wrap">
        <PauseBanner
          onClick={onOpenPauseSheet}
          subtitle="Pause upcoming days at once"
        />
      </div>
    </div>
  );
}
