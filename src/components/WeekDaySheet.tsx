import { useId, useState } from 'react';
import { Notification, TickCircle, TruckFast } from 'iconsax-reactjs';
import { BottomSheet } from './BottomSheet';
import type { DeliveryStage } from './LiveTrackerSheet';
import type { MealItem, MealPlanStatus, UserProfile } from '../types/meal';

export interface WeekDayMealUpdate {
  mealId: string;
  status: MealPlanStatus;
  skipReason?: string;
}

interface WeekDaySheetProps {
  open: boolean;
  dayIndex: number | null;
  meals: MealItem[];
  profile: UserProfile;
  deliveryStage: DeliveryStage;
  isConfirmed: boolean;
  onClose: () => void;
  onOpenTracker: () => void;
  onConfirmDay: (dateISO: string, dayLabel: string, updates: WeekDayMealUpdate[]) => void;
}

export function WeekDaySheet({
  open,
  dayIndex,
  meals,
  profile,
  deliveryStage,
  isConfirmed,
  onClose,
  onOpenTracker,
  onConfirmDay,
}: WeekDaySheetProps) {
  const titleId = useId();
  const dayMeals = dayIndex !== null ? meals.filter((m) => m.dayIndex === dayIndex) : [];
  const leadMeal = dayMeals[0] ?? null;

  const [draftStatuses, setDraftStatuses] = useState<Record<string, MealPlanStatus>>(() => {
    const initial: Record<string, MealPlanStatus> = {};
    for (const meal of dayMeals) {
      initial[meal.id] = meal.status;
    }
    return initial;
  });

  if (!open || dayIndex === null || !leadMeal) {
    return null;
  }

  const isToday = dayIndex === 0;
  const lunchMeal = dayMeals.find((m) => m.mealType === 'lunch');
  const dinnerMeal = dayMeals.find((m) => m.mealType === 'dinner');

  const dinnerStatusText =
    deliveryStage === 'delivered'
      ? 'Delivered at 8:04 PM'
      : deliveryStage === 'preparing'
        ? `Preparing · ${dinnerMeal?.deliveryWindow ?? '7:45–8:30 PM'}`
        : `Out for delivery · ${dinnerMeal?.deliveryWindow ?? '7:45–8:30 PM'}`;

  const handleConfirm = () => {
    const updates: WeekDayMealUpdate[] = dayMeals.map((meal) => {
      const status = draftStatuses[meal.id] ?? meal.status;
      return {
        mealId: meal.id,
        status,
        skipReason: status === 'skipped' ? 'Planned ahead' : undefined,
      };
    });
    onConfirmDay(leadMeal.dateISO, leadMeal.dayFull, updates);
    onClose();
  };

  if (isToday) {
    return (
      <BottomSheet
        open={open}
        onClose={onClose}
        title={leadMeal.dayFull}
        subtitle={`Delivered to ${profile.dropOffTag} · ${profile.apartment}`}
        titleId={titleId}
        footer={
          deliveryStage !== 'delivered' ? (
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => {
                onClose();
                onOpenTracker();
              }}
            >
              <TruckFast size={18} variant="Linear" aria-hidden="true" />
              <span>Track tonight&apos;s dinner</span>
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
              Done
            </button>
          )
        }
      >
        <div className="weekday-sheet-stack">
          {lunchMeal && (
            <div className="weekday-today-row">
              <img
                src={lunchMeal.imageUrl}
                alt={lunchMeal.title}
                width={56}
                height={56}
                className="sheet-thumb"
              />
              <div className="weekday-today-body">
                <div className="weekday-meal-eyebrow">
                  <span className="meal-type-badge meal-type-badge--lunch">Lunch</span>
                  <span className="weekday-window tabular">{lunchMeal.deliveryWindow}</span>
                </div>
                <div className="weekday-meal-title">{lunchMeal.title}</div>
                <div className="weekday-meal-sides">{lunchMeal.dishes.join(' · ')}</div>
                <div className="weekday-status-chip weekday-status-chip--done">
                  <TickCircle size={14} color="#0e8345" variant="Bold" aria-hidden="true" />
                  <span>Delivered at 1:05 PM</span>
                </div>
              </div>
            </div>
          )}

          {dinnerMeal && (
            <div className="weekday-today-row weekday-today-row--last">
              <img
                src={dinnerMeal.imageUrl}
                alt={dinnerMeal.title}
                width={56}
                height={56}
                className="sheet-thumb"
              />
              <div className="weekday-today-body">
                <div className="weekday-meal-eyebrow">
                  <span className="meal-type-badge meal-type-badge--dinner">Dinner</span>
                  <span className="weekday-window tabular">{dinnerMeal.deliveryWindow}</span>
                </div>
                <div className="weekday-meal-title">{dinnerMeal.title}</div>
                <div className="weekday-meal-sides">{dinnerMeal.dishes.join(' · ')}</div>
                <div
                  className={`weekday-status-chip ${
                    deliveryStage === 'delivered'
                      ? 'weekday-status-chip--done'
                      : 'weekday-status-chip--live'
                  }`}
                >
                  {deliveryStage === 'delivered' ? (
                    <TickCircle size={14} color="#0e8345" variant="Bold" aria-hidden="true" />
                  ) : (
                    <TruckFast size={14} color="#0e8345" variant="Linear" aria-hidden="true" />
                  )}
                  <span>{dinnerStatusText}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </BottomSheet>
    );
  }

  const skippedCount = dayMeals.filter((m) => (draftStatuses[m.id] ?? m.status) === 'skipped').length;
  const confirmCtaLabel =
    skippedCount === dayMeals.length
      ? `Pause ${leadMeal.dayShort}, Dec ${leadMeal.dateNumber} (+${skippedCount} credits)`
      : isConfirmed
        ? `Update ${leadMeal.dayShort}, Dec ${leadMeal.dateNumber}`
        : `Confirm ${leadMeal.dayShort}, Dec ${leadMeal.dateNumber}`;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={leadMeal.dayFull}
      subtitle={leadMeal.cutoffText}
      titleId={titleId}
      footer={
        <button type="button" className="btn btn-primary btn-block" onClick={handleConfirm}>
          {confirmCtaLabel}
        </button>
      }
    >
      <div className="weekday-sheet-stack">
        {/* Explicit WhatsApp Reminder Suppression Status */}
        <div
          className={`weekday-ping-banner ${
            isConfirmed ? 'weekday-ping-banner--quiet' : ''
          }`}
        >
          {isConfirmed ? (
            <TickCircle size={17} color="#0e8345" variant="Bold" aria-hidden="true" />
          ) : (
            <Notification size={17} color="#525760" variant="Linear" aria-hidden="true" />
          )}
          <span>
            {isConfirmed
              ? `Set early — no ${profile.reminderChannel} check-in will be sent the night before.`
              : `Confirm now to lock this menu and skip the evening ${profile.reminderChannel} check-in.`}
          </span>
        </div>

        {dayMeals.map((meal) => {
          const status = draftStatuses[meal.id] ?? meal.status;
          const activeImg = status === 'swapped' ? meal.alternateImageUrl : meal.imageUrl;
          const activeTitle = status === 'swapped' ? meal.alternateTitle : meal.title;
          const activeSides = status === 'swapped' ? meal.alternateDishes : meal.dishes;
          const isLunch = meal.mealType === 'lunch';

          return (
            <div key={meal.id} className="weekday-future-meal">
              <div className="weekday-future-head">
                <img
                  src={activeImg}
                  alt={activeTitle}
                  width={54}
                  height={54}
                  className={`sheet-thumb ${status === 'skipped' ? 'sheet-thumb--muted' : ''}`}
                />
                <div className="weekday-today-body">
                  <div className="weekday-meal-eyebrow">
                    <span
                      className={`meal-type-badge ${
                        isLunch ? 'meal-type-badge--lunch' : 'meal-type-badge--dinner'
                      }`}
                    >
                      {isLunch ? 'Lunch' : 'Dinner'}
                    </span>
                    <span className="weekday-window tabular">{meal.deliveryWindow}</span>
                  </div>
                  <div className="weekday-meal-title">{activeTitle}</div>
                  <div className="weekday-meal-sides">{activeSides.join(' · ')}</div>
                </div>
              </div>

              <div className="weekday-choice-row" role="group" aria-label={`${meal.mealType} option`}>
                <button
                  type="button"
                  className="weekday-choice-pill"
                  aria-pressed={status === 'scheduled'}
                  onClick={() => setDraftStatuses((prev) => ({ ...prev, [meal.id]: 'scheduled' }))}
                >
                  Keep regular
                </button>
                <button
                  type="button"
                  className="weekday-choice-pill"
                  aria-pressed={status === 'swapped'}
                  onClick={() => setDraftStatuses((prev) => ({ ...prev, [meal.id]: 'swapped' }))}
                >
                  Swap · {meal.alternateTitle.split(' ')[0]} bowl
                </button>
                <button
                  type="button"
                  className="weekday-choice-pill weekday-choice-pill--skip"
                  aria-pressed={status === 'skipped'}
                  onClick={() => setDraftStatuses((prev) => ({ ...prev, [meal.id]: 'skipped' }))}
                >
                  Skip (+1 cr)
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </BottomSheet>
  );
}
