import { Lock } from 'iconsax-reactjs';
import type { CutoffMode, MealItem } from '../types/meal';

interface MealCardProps {
  meal: MealItem;
  cutoffMode: CutoffMode;
  onManage: (meal: MealItem) => void;
  priorityImage?: boolean;
  justUpdated?: boolean;
}

export function MealCard({
  meal,
  cutoffMode,
  onManage,
  priorityImage = false,
  justUpdated = false,
}: MealCardProps) {
  const isLocked = meal.alwaysLocked || (meal.dayIndex === 1 && cutoffMode === 'after_cutoff');
  const isSwapped = meal.status === 'swapped';
  const isSkipped = meal.status === 'skipped';
  const isPending = meal.syncState === 'pending';

  const displayTitle = isSwapped ? meal.alternateTitle : meal.title;
  const displaySides = isSwapped ? meal.alternateDishes : meal.dishes;
  const displayImage = isSwapped ? meal.alternateImageUrl : meal.imageUrl;

  const renderStatusPill = () => {
    const animateClass = justUpdated ? 'status-pill--animate' : '';
    if (isPending) {
      return <span className="status-pill status-pill--pending">Saving…</span>;
    }
    if (isSkipped) {
      return (
        <span className={`status-pill status-pill--skipped ${animateClass}`}>
          Skipped · +1 credit
        </span>
      );
    }
    if (isSwapped) {
      return (
        <span className={`status-pill status-pill--swapped ${animateClass}`}>
          Light bowl
        </span>
      );
    }
    if (isLocked) {
      return (
        <span className="status-pill status-pill--locked">
          <Lock size={11} variant="Linear" aria-hidden="true" />
          Closed
        </span>
      );
    }
    return null;
  };

  const buttonLabel = isLocked ? 'View' : isSkipped ? 'Restore' : 'Manage';
  const statusPill = renderStatusPill();

  return (
    <article className={`meal-row ${justUpdated ? 'meal-row--updated' : ''}`}>
      <div className="meal-row-left">
        <div className="meal-slot-row">
          <span
            className={`meal-type-badge ${
              meal.mealType === 'lunch' ? 'meal-type-badge--lunch' : 'meal-type-badge--dinner'
            }`}
          >
            {meal.mealType === 'lunch' ? 'Lunch' : 'Dinner'}
          </span>
          <span className="veg-mark" aria-label="Vegetarian" title="Vegetarian">
            <span className="veg-dot" />
          </span>
          <span className="tabular">{meal.deliveryWindow}</span>
        </div>

        <button
          type="button"
          className="meal-title-btn"
          onClick={() => onManage(meal)}
        >
          <h3 className="meal-row-title">{displayTitle}</h3>
        </button>

        <p className="meal-row-dishes">
          {isSkipped
            ? 'Skipped · +1 credit at cycle end'
            : displaySides.slice(0, 2).join(' · ')}
        </p>

        {statusPill && <div className="meal-row-status">{statusPill}</div>}
      </div>

      <div className="meal-row-media-col">
        <div className="meal-thumb-box">
          <img
            src={displayImage}
            alt={`${displayTitle} tiffin meal`}
            width={296}
            height={272}
            loading={priorityImage ? 'eager' : 'lazy'}
            fetchPriority={priorityImage ? 'high' : 'auto'}
            className={`meal-thumb ${isSkipped ? 'meal-thumb--dimmed' : ''}`}
          />
        </div>

        <button
          type="button"
          className={`meal-action-float ${isLocked ? 'meal-action-float--muted' : ''}`}
          aria-label={
            isLocked
              ? `View ${meal.mealType}`
              : meal.mealType === 'lunch'
                ? 'Manage lunch'
                : 'Manage dinner'
          }
          onClick={() => onManage(meal)}
        >
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
