import { ArrowDown2, Clock, Lock, Send2 } from 'iconsax-reactjs';
import { useEffect, useState } from 'react';
import type { DeliveryStage } from './LiveTrackerSheet';
import { MealCard } from './MealCard';
import type { CutoffMode, MealItem, NavTab, UserProfile } from '../types/meal';

interface HomeViewProps {
  meals: MealItem[];
  profile: UserProfile;
  creditCount: number;
  cutoffMode: CutoffMode;
  deliveryStage: DeliveryStage;
  isLoading: boolean;
  recentlyUpdatedMealId: string | null;
  confirmedDates: string[];
  onManageMeal: (meal: MealItem) => void;
  onOpenTracker: () => void;
  onOpenRoutine: () => void;
  onOpenWeekDay: (dayIndex: number) => void;
  onNavigate: (tab: NavTab) => void;
}

function formatCountdownTo9PM(): string {
  const now = new Date();
  const target = new Date(now);
  target.setHours(21, 0, 0, 0);
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) return 'Open until 9 PM';
  const totalMins = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0) return `${hrs}h ${mins}m left`;
  return `${mins}m left`;
}

export function HomeView({
  meals,
  profile,
  creditCount,
  cutoffMode,
  deliveryStage,
  isLoading,
  recentlyUpdatedMealId,
  confirmedDates,
  onManageMeal,
  onOpenTracker,
  onOpenWeekDay,
  onNavigate,
}: HomeViewProps) {
  const [countdown, setCountdown] = useState<string>(formatCountdownTo9PM);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(formatCountdownTo9PM()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const tomorrowMeals = meals.filter((m) => m.dayIndex === 1);
  const tonightDinner = meals.find((m) => m.dayIndex === 0 && m.mealType === 'dinner');
  const weekDayIndices = [0, 2, 3, 4, 5, 6];

  const compactDish = (title: string): string => {
    if (title.length <= 18) return title;
    return title.split('&')[0].trim();
  };

  const heroTitle =
    deliveryStage === 'delivered'
      ? 'Dinner delivered'
      : deliveryStage === 'preparing'
        ? 'Preparing your dinner'
        : 'Dinner is on the way';

  const heroSub =
    deliveryStage === 'delivered'
      ? `${tonightDinner?.title ?? 'Dinner'} · Door hook`
      : tonightDinner?.title ?? 'Rajma Masala & Jeera Aloo';

  return (
    <div>
      {/* Signature Herb-Lime-to-Emerald Brand Header washing into Pure White */}
      <div className="brand-header-band">
        <div className="brand-header-inner">
          <div className="brand-top-bar">
            {/* Rounded Navigation Arrow Tile + Delivery Address */}
            <button
              type="button"
              className="deliver-loc-btn deliver-loc-btn--boxed"
              onClick={() => onNavigate('profile')}
              aria-label={`Delivering to ${profile.dropOffTag}, ${profile.apartment}, ${profile.neighborhood}`}
            >
              <span className="deliver-nav-box" aria-hidden="true">
                <Send2 size={17} variant="Bold" className="deliver-nav-arrow" />
              </span>
              <span className="deliver-loc-text">
                <span className="deliver-loc-row">
                  <span className="deliver-loc-tag">{profile.dropOffTag}</span>
                  <ArrowDown2 size={14} variant="Linear" aria-hidden="true" />
                </span>
                <span className="deliver-loc-addr">
                  {profile.apartment}, {profile.neighborhood}
                </span>
              </span>
            </button>

            <button
              type="button"
              className="mymeals-balance-pill mymeals-balance-pill--on-green tabular"
              onClick={() => onNavigate('credits')}
              aria-label={`${profile.mealsRemaining} meals left, ${creditCount} credits. View meals details`}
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
                <strong>{profile.mealsRemaining}</strong> Meals
              </span>
            </button>
          </div>

          {tonightDinner && (
            <button
              type="button"
              className="hero-delivery-card"
              onClick={onOpenTracker}
            >
              <img
                src="/images/delivery-scooter.jpg"
                alt=""
                width={640}
                height={360}
                className="hero-delivery-img"
                fetchPriority="high"
              />
              <span className="hero-delivery-scrim" aria-hidden="true" />

              <span className="hero-delivery-content">
                <h1 className="hero-delivery-title">{heroTitle}</h1>
                <span className="hero-delivery-sub">{heroSub}</span>
                <span className="hero-track-pill">
                  {deliveryStage === 'delivered' ? 'View details' : 'Track meal'}
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="home-grid">
        <div>
          {/* Unboxed Tomorrow's Meals directly on Pure White (#FFFFFF) */}
          <section aria-label="Tomorrow's meals">
            <div className="editorial-section-head">
              <div className="editorial-head-row">
                <h2 className="editorial-heading">Tomorrow's meals</h2>
                <span
                  className={`cutoff-meta tabular ${
                    cutoffMode === 'after_cutoff' ? 'cutoff-meta--locked' : ''
                  }`}
                  role="status"
                >
                  {cutoffMode === 'after_cutoff' ? (
                    <>
                      <Lock size={14} variant="Linear" aria-hidden="true" />
                      Closed 9 PM
                    </>
                  ) : (
                    <>
                      <Clock size={16} color="#16a365" variant="Linear" aria-hidden="true" />
                      {countdown}
                    </>
                  )}
                </span>
              </div>
              <div className="editorial-sub">
                {cutoffMode === 'after_cutoff'
                  ? 'Sun, Dec 20 · Closed'
                  : 'Sun, Dec 20'}
              </div>
            </div>

            {isLoading ? (
              <div className="meal-list" aria-busy="true" aria-label="Loading tomorrow's meals">
                {[0, 1].map((idx) => (
                  <div key={idx} className="meal-row">
                    <div className="meal-row-left">
                      <div className="skeleton" style={{ height: '14px', width: '32%' }} />
                      <div className="skeleton" style={{ height: '20px', width: '78%' }} />
                      <div className="skeleton" style={{ height: '14px', width: '55%' }} />
                    </div>
                    <div className="meal-row-media-col">
                      <div className="skeleton meal-thumb-box" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="meal-list">
                {tomorrowMeals.map((meal) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    cutoffMode={cutoffMode}
                    onManage={onManageMeal}
                    priorityImage
                    justUpdated={recentlyUpdatedMealId === meal.id}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Weekly Dish Preview & Early Confirmation Strip (Replaces Passive Routine Circles) */}
        <section className="week-stories-section" aria-label="This week">
          <div className="editorial-section-head">
            <h2 className="editorial-heading">This week</h2>
            <div className="editorial-sub" style={{ marginTop: '2px' }}>
              Plan ahead
            </div>
          </div>

          <div className="week-stories-strip" role="list">
            {weekDayIndices.map((dayIdx) => {
              const dayMeals = meals.filter((m) => m.dayIndex === dayIdx);
              if (dayMeals.length === 0) return null;
              const lunch = dayMeals.find((m) => m.mealType === 'lunch');
              const dinner = dayMeals.find((m) => m.mealType === 'dinner');
              const lead = lunch ?? dayMeals[0];
              const isToday = dayIdx === 0;
              const isConfirmed = confirmedDates.includes(lead.dateISO);
              const skippedCount = dayMeals.filter((m) => m.status === 'skipped').length;
              const swappedCount = dayMeals.filter((m) => m.status === 'swapped').length;
              const allSkipped = skippedCount === dayMeals.length;

              // Pick distinct featured dish photography across consecutive days
              const preferredMeal =
                isToday
                  ? dinner ?? lead
                  : dayIdx === 4 && dinner && dinner.status !== 'skipped'
                    ? dinner
                    : lunch && lunch.status !== 'skipped'
                      ? lunch
                      : dinner && dinner.status !== 'skipped'
                        ? dinner
                        : lead;

              const activeImage =
                preferredMeal.status === 'swapped'
                  ? preferredMeal.alternateImageUrl
                  : preferredMeal.imageUrl;
              const activeTitle = isToday
                ? compactDish(preferredMeal.title)
                : compactDish(
                    preferredMeal.status === 'swapped'
                      ? preferredMeal.alternateTitle
                      : preferredMeal.title,
                  );

              let statusText = '2 meals planned';
              let statusTone: 'default' | 'confirmed' | 'paused' = 'default';

              if (isToday) {
                statusText =
                  deliveryStage === 'delivered'
                    ? 'Lunch ✓ · Dinner ✓'
                    : deliveryStage === 'preparing'
                      ? 'Lunch ✓ · Prep'
                      : 'Lunch ✓ · On way';
                statusTone = 'confirmed';
              } else if (allSkipped) {
                statusText = `Paused · +${skippedCount} cr`;
                statusTone = 'paused';
              } else if (isConfirmed) {
                statusText =
                  skippedCount > 0
                    ? `${dayMeals.length - skippedCount} meal · Saved`
                    : 'Confirmed';
                statusTone = 'confirmed';
              } else if (skippedCount > 0) {
                statusText = `${dayMeals.length - skippedCount} meal · +${skippedCount} cr`;
                statusTone = 'paused';
              } else if (swappedCount > 0) {
                statusText = 'Swapped · Tap';
                statusTone = 'paused';
              }

              return (
                <button
                  key={lead.dateISO}
                  type="button"
                  role="listitem"
                  className={`week-story-card ${
                    isConfirmed && !allSkipped ? 'week-story-card--confirmed' : ''
                  } ${allSkipped ? 'week-story-card--paused' : ''}`}
                  onClick={() => onOpenWeekDay(dayIdx)}
                  aria-label={`${isToday ? 'Today, Dec 19' : lead.dayFull}: ${activeTitle}. ${statusText}`}
                >
                  <img
                    src={activeImage}
                    alt=""
                    width={240}
                    height={320}
                    className="week-story-img"
                  />
                  <span className="week-story-scrim" aria-hidden="true" />

                  <div className="week-story-top">
                    <span
                      className={`week-story-tag ${
                        isToday ? 'week-story-tag--today' : ''
                      }`}
                    >
                      {isToday ? `Today · ${lead.dateNumber}` : `${lead.dayShort} ${lead.dateNumber}`}
                    </span>
                  </div>

                  <div className="week-story-bottom">
                    <div className="week-story-title">{activeTitle}</div>
                    <div className={`week-story-meta week-story-meta--${statusTone}`}>
                      {statusText}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
