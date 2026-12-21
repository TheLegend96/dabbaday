import { useId } from 'react';
import { Bag2, BoxTick, Location, Reserve, TruckFast } from 'iconsax-reactjs';
import { BottomSheet } from './BottomSheet';
import type { MealItem, UserProfile } from '../types/meal';

export type DeliveryStage = 'preparing' | 'delivering' | 'delivered';

interface LiveTrackerSheetProps {
  open: boolean;
  meal: MealItem;
  profile: UserProfile;
  stage: DeliveryStage;
  onChangeStage: (stage: DeliveryStage) => void;
  onClose: () => void;
}

const STAGES: { id: DeliveryStage; title: string; subtitle: string }[] = [
  { id: 'preparing', title: 'Preparing in kitchen', subtitle: 'Freshly cooked & packed in Bellandur' },
  { id: 'delivering', title: 'Out for delivery', subtitle: 'Rider Arjun · 12 mins away' },
  { id: 'delivered', title: 'Delivered', subtitle: 'Hung on your main door hook' },
];

export function LiveTrackerSheet({
  open,
  meal,
  profile,
  stage,
  onChangeStage,
  onClose,
}: LiveTrackerSheetProps) {
  const titleId = useId();
  const activeIdx = STAGES.findIndex((s) => s.id === stage);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Track tonight's tiffin"
      subtitle={stage === 'delivered' ? 'Arrived at 8:04 PM' : `Arriving ${meal.deliveryWindow}`}
      titleId={titleId}
      footer={
        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
          Done
        </button>
      }
    >
      {/* Meal Summary Card */}
      <div className="ios-group ios-group--padded" style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingBlock: '12px' }}>
        <img
          src={meal.imageUrl}
          alt={meal.title}
          width={60}
          height={60}
          className="sheet-thumb"
        />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
            {meal.title}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
            {meal.dishes.join(' · ')}
          </div>
        </div>
      </div>

      {/* 3-Step Vertical Delivery Timeline */}
      <div className="ios-group ios-group--padded" style={{ paddingBlock: '14px' }}>
        <ol className="tracker-steps" aria-label="Delivery progress">
          {STAGES.map((step, index) => {
            const done = index < activeIdx || stage === 'delivered';
            const current = index === activeIdx && stage !== 'delivered';
            const Icon =
              step.id === 'preparing'
                ? Reserve
                : step.id === 'delivering'
                  ? TruckFast
                  : BoxTick;

            return (
              <li
                key={step.id}
                className={`tracker-step ${done ? 'tracker-step--done' : ''} ${
                  current ? 'tracker-step--current' : ''
                }`}
              >
                <span className="tracker-node" aria-hidden="true">
                  {done ? (
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <Icon size={16} variant={current ? 'Bulk' : 'Linear'} />
                  )}
                </span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: current || done ? 600 : 500 }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {step.subtitle}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Drop-off Address Pill */}
      <div className="notice-box notice-box--info" style={{ background: '#ffffff', border: '0.5px solid var(--border-subtle)' }}>
        <Location size={16} color="#128a48" variant="Bulk" aria-hidden="true" style={{ flexShrink: 0, marginTop: '1px' }} />
        <span>
          <strong style={{ color: 'var(--text-primary)' }}>{profile.dropOffTag}</strong> ·{' '}
          {profile.apartment}, {profile.neighborhood}
        </span>
      </div>

      {/* Quick Stage Switcher */}
      <div>
        <div className="ios-section-caption" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Bag2 size={12} variant="Linear" aria-hidden="true" />
          Preview stage
        </div>
        <div className="segmented-control" style={{ width: '100%' }}>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={stage === 'preparing'}
            onClick={() => onChangeStage('preparing')}
          >
            Preparing
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={stage === 'delivering'}
            onClick={() => onChangeStage('delivering')}
          >
            On the way
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={stage === 'delivered'}
            onClick={() => onChangeStage('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
