import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { BagCross1, Clock, InfoCircle, Lock, Refresh2, Reserve } from 'iconsax-reactjs';
import { BottomSheet } from './BottomSheet';
import type { CutoffMode, MealItem, MealPlanStatus, NetworkMode } from '../types/meal';

interface MealManagementSheetProps {
  meal: MealItem | null;
  cutoffMode: CutoffMode;
  networkMode: NetworkMode;
  baseEndDate: string;
  extendedEndDate: string;
  mealsRemaining?: number;
  onClose: () => void;
  onSaveMeal: (
    mealId: string,
    nextStatus: MealPlanStatus,
    skipReason?: string,
  ) => Promise<boolean>;
  onResetNetworkMode: () => void;
}

type SkipAnimStage = 'idle' | 'tick' | 'flip' | 'fly' | 'landed';

interface FlightSpec {
  pillLeft: number;
  pillTop: number;
  pillWidth: number;
  pillHeight: number;
  coinStartLeft: number;
  coinStartTop: number;
  dx: number;
  dy: number;
  scaleTo: number;
}

const SKIP_REASONS = ['Eating out', 'Cooking', 'Travelling'];

function CutleryMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3v7a2.5 2.5 0 0 0 2.5 2.5V21M12 3v7a2.5 2.5 0 0 1-2.5 2.5M9.5 3v4M17.5 3c1.6 2 2 5 2 8v10M17.5 3v18"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MealManagementSheet({
  meal,
  cutoffMode,
  networkMode,
  baseEndDate,
  extendedEndDate,
  mealsRemaining = 18,
  onClose,
  onSaveMeal,
  onResetNetworkMode,
}: MealManagementSheetProps) {
  const titleId = useId();
  const [selectedStatus, setSelectedStatus] = useState<MealPlanStatus>(meal?.status ?? 'scheduled');
  const [skipReason, setSkipReason] = useState<string>(meal?.skipReason ?? '');
  const [phase, setPhase] = useState<'editing' | 'pending' | 'success' | 'error'>('editing');
  const [skipStage, setSkipStage] = useState<SkipAnimStage>('idle');
  const [flightSpec, setFlightSpec] = useState<FlightSpec | null>(null);
  const [didEarnCredit, setDidEarnCredit] = useState(false);
  const [preSaveBalance, setPreSaveBalance] = useState<number>(mealsRemaining);

  const coinAnchorRef = useRef<HTMLDivElement>(null);
  const flightLayerRef = useRef<HTMLDivElement>(null);

  const isLocked =
    meal !== null &&
    (meal.alwaysLocked || (meal.dayIndex === 1 && cutoffMode === 'after_cutoff'));

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (phase !== 'success' || selectedStatus !== 'skipped' || !didEarnCredit || prefersReducedMotion) {
      return;
    }

    const measureFlight = () => {
      const layer = flightLayerRef.current;
      const anchor = coinAnchorRef.current;
      const pillEl = document.querySelector('.mymeals-balance-pill') as HTMLElement | null;
      const iconEl = pillEl?.querySelector('.mymeals-balance-icon') as HTMLElement | null;
      if (!layer || !anchor || !pillEl || !iconEl) return;

      const layerRect = layer.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const pillRect = pillEl.getBoundingClientRect();
      const iconRect = iconEl.getBoundingClientRect();

      if (pillRect.width <= 0 || iconRect.width <= 0) return;

      const onScreen = pillRect.bottom > 0 && pillRect.top < window.innerHeight;
      const targetPillLeft = onScreen
        ? pillRect.left - layerRect.left
        : layerRect.width - pillRect.width - 20;
      const targetPillTop = onScreen ? pillRect.top - layerRect.top : 16;

      const iconOffsetX = iconRect.left - pillRect.left;
      const iconOffsetY = iconRect.top - pillRect.top;

      const coinStartLeft = anchorRect.left - layerRect.left;
      const coinStartTop = anchorRect.top - layerRect.top;

      const startCenterX = coinStartLeft + anchorRect.width / 2;
      const startCenterY = coinStartTop + anchorRect.height / 2;
      const endCenterX = targetPillLeft + iconOffsetX + iconRect.width / 2;
      const endCenterY = targetPillTop + iconOffsetY + iconRect.height / 2;

      setFlightSpec({
        pillLeft: targetPillLeft,
        pillTop: targetPillTop,
        pillWidth: pillRect.width,
        pillHeight: pillRect.height,
        coinStartLeft,
        coinStartTop,
        dx: endCenterX - startCenterX,
        dy: endCenterY - startCenterY,
        scaleTo: +(iconRect.width / anchorRect.width).toFixed(3),
      });
    };

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(measureFlight);
    });

    const tFlip = window.setTimeout(() => setSkipStage('flip'), 560);
    const tFly = window.setTimeout(() => setSkipStage('fly'), 1080);
    const tLand = window.setTimeout(() => setSkipStage('landed'), 1640);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(tFlip);
      window.clearTimeout(tFly);
      window.clearTimeout(tLand);
    };
  }, [phase, selectedStatus, didEarnCredit, prefersReducedMotion]);

  const handleConfirm = async () => {
    if (!meal || isLocked) return;
    const willEarnCredit = meal.status !== 'skipped' && selectedStatus === 'skipped';
    setPreSaveBalance(mealsRemaining);
    setDidEarnCredit(willEarnCredit);
    setFlightSpec(null);
    setPhase('pending');
    const ok = await onSaveMeal(
      meal.id,
      selectedStatus,
      selectedStatus === 'skipped' ? skipReason : undefined,
    );
    if (ok) {
      setSkipStage(willEarnCredit ? (prefersReducedMotion ? 'landed' : 'tick') : 'idle');
      setPhase('success');
    } else {
      setPhase('error');
    }
  };

  const handleUndoSkip = async () => {
    if (!meal || isLocked) return;
    setDidEarnCredit(false);
    setSkipStage('idle');
    setFlightSpec(null);
    setPhase('pending');
    setSelectedStatus('scheduled');
    const ok = await onSaveMeal(meal.id, 'scheduled');
    setPhase(ok ? 'editing' : 'error');
  };

  const cutoffMessage = meal
    ? meal.alwaysLocked
      ? meal.cutoffText
      : meal.dayIndex === 1 && cutoffMode === 'after_cutoff'
        ? 'Closed at 9 PM tonight'
        : meal.cutoffText
    : '';

  const previewSwapped =
    meal !== null &&
    (phase === 'error' ? meal.status === 'swapped' : selectedStatus === 'swapped');
  const previewSkipped =
    meal !== null &&
    (phase === 'error' ? meal.status === 'skipped' : selectedStatus === 'skipped');
  const previewTitle = meal ? (previewSwapped ? meal.alternateTitle : meal.title) : '';
  const previewImage = meal ? (previewSwapped ? meal.alternateImageUrl : meal.imageUrl) : '';
  const previewDishes = meal
    ? (previewSwapped ? meal.alternateDishes : meal.dishes).join(' · ')
    : '';
  const mealName = meal?.mealType === 'lunch' ? 'Lunch' : 'Dinner';

  const getReceiptHeading = () => {
    if (selectedStatus === 'skipped') return `${mealName} skipped`;
    if (selectedStatus === 'swapped') return 'Switched to light bowl';
    return `${mealName} kept as planned`;
  };

  const getReceiptSubtext = () => {
    if (selectedStatus === 'skipped') return '1 meal credit added to cycle end';
    if (selectedStatus === 'swapped') return `${meal?.alternateTitle} confirmed`;
    return 'Scheduled for delivery';
  };

  const heroTop =
    meal && phase !== 'success' ? (
      <div className="toing-dish-hero">
        <img
          key={previewImage}
          src={previewImage}
          alt={previewTitle}
          className={`toing-dish-hero-img ${previewSkipped ? 'toing-dish-hero-img--skipped' : ''}`}
        />
        <span className="toing-dish-hero-pill">
          {previewSwapped ? 'Light bowl' : `${meal.dayShort} · ${mealName}`}
        </span>
      </div>
    ) : undefined;

  const footer =
    phase === 'success' ? (
      <>
        {selectedStatus === 'skipped' && (
          <button type="button" className="btn btn-secondary" onClick={handleUndoSkip}>
            Undo skip
          </button>
        )}
        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
          Done
        </button>
      </>
    ) : isLocked ? (
      <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
        Done
      </button>
    ) : (
      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={handleConfirm}
        disabled={phase === 'pending'}
      >
        {phase === 'pending'
          ? 'Saving change…'
          : phase === 'error'
            ? 'Try again'
            : 'Update meal'}
      </button>
    );

  const showFlightOverlay =
    phase === 'success' && selectedStatus === 'skipped' && didEarnCredit;

  const displayedPillCount =
    skipStage === 'landed' ? preSaveBalance + 1 : preSaveBalance;

  const topLayerSlot = showFlightOverlay ? (
    <div ref={flightLayerRef} className="meal-flight-layer" aria-hidden="true">
      {flightSpec && (skipStage === 'flip' || skipStage === 'fly' || skipStage === 'landed') && (
        <div
          className={`flight-pill-spotlight tabular ${
            skipStage === 'landed' ? 'flight-pill-spotlight--hit' : ''
          }`}
          style={{
            left: `${flightSpec.pillLeft}px`,
            top: `${flightSpec.pillTop}px`,
            minWidth: `${flightSpec.pillWidth}px`,
            height: `${flightSpec.pillHeight}px`,
          }}
        >
          <span className="mymeals-balance-icon">
            <CutleryMark size={15} />
          </span>
          <span className="flight-pill-label">
            <strong
              key={displayedPillCount}
              className={skipStage === 'landed' ? 'flight-count-roll' : ''}
            >
              {displayedPillCount}
            </strong>{' '}
            Meals
          </span>
          {skipStage === 'landed' && <span className="flight-plus-float">+1</span>}
        </div>
      )}

      {flightSpec && skipStage === 'fly' && (
        <div
          className="flight-coin-orb"
          style={
            {
              left: `${flightSpec.coinStartLeft}px`,
              top: `${flightSpec.coinStartTop}px`,
              '--dx': `${flightSpec.dx}px`,
              '--dy': `${flightSpec.dy}px`,
              '--scale-to': `${flightSpec.scaleTo}`,
            } as CSSProperties
          }
        >
          <CutleryMark size={30} />
        </div>
      )}
    </div>
  ) : undefined;

  return (
    <BottomSheet
      open={meal !== null}
      onClose={onClose}
      title={phase === 'success' ? 'Meal updated' : undefined}
      subtitle={phase === 'success' && meal ? `${meal.dayFull} · ${mealName}` : undefined}
      titleId={titleId}
      heroTop={heroTop}
      topLayerSlot={topLayerSlot}
      lockedDismiss={phase === 'pending'}
      footer={meal ? footer : undefined}
    >
      {meal &&
        (phase === 'success' ? (
          <div className="confirm-receipt">
            <div ref={coinAnchorRef} className="skip-coin-stage" aria-hidden="true">
              {!prefersReducedMotion && <span className="confirm-ripple-ring" />}

              {selectedStatus === 'skipped' && didEarnCredit ? (
                <>
                  {/* Calm ghost placeholder shown once the yellow coin detaches upward */}
                  <div
                    className={`skip-coin-ghost ${
                      skipStage === 'fly' || skipStage === 'landed' ? 'skip-coin-ghost--visible' : ''
                    }`}
                  >
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path
                        d="M7 14.5L11.8 19.3L21 10"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* 3D Two-Faced Token: Green Tick -> 180deg Flip -> Yellow Meal Coin */}
                  {(skipStage === 'tick' ||
                    skipStage === 'flip' ||
                    (!flightSpec && skipStage !== 'idle')) && (
                    <div
                      className={`skip-coin-3d ${
                        skipStage === 'tick' ? 'skip-coin-3d--pop' : ''
                      } ${skipStage === 'flip' ? 'skip-coin-3d--flipped' : ''}`}
                    >
                      <div className="skip-coin-face skip-coin-face--green">
                        <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
                          <path
                            d="M6.5 14.5L11.5 19.5L21.5 9.5"
                            stroke="#ffffff"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="seal-check"
                          />
                        </svg>
                      </div>
                      <div className="skip-coin-face skip-coin-face--yellow">
                        <CutleryMark size={30} />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Reused Beat-1 Green Tick Seal for Keep as planned & Light bowl */
                <div className="skip-coin-3d skip-coin-3d--pop">
                  <div className="skip-coin-face skip-coin-face--green">
                    <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
                      <path
                        d="M6.5 14.5L11.5 19.5L21.5 9.5"
                        stroke="#ffffff"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="seal-check"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            <div className="confirm-rise">
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {getReceiptHeading()}
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--text-secondary)' }}>
                {getReceiptSubtext()}
              </p>
            </div>

            {selectedStatus === 'skipped' && (
              <span className="status-pill status-pill--scheduled confirm-rise tabular">
                {`${baseEndDate.replace(', 2026', '')} → ${extendedEndDate}`}
              </span>
            )}

            <dl className="receipt-summary kv-list confirm-rise">
              <div className="kv-row">
                <dt className="kv-label">Meal</dt>
                <dd className="kv-value" style={{ margin: 0 }}>
                  {meal.dayFull} · {mealName}
                </dd>
              </div>
              <div className="kv-row">
                <dt className="kv-label">Status</dt>
                <dd className="kv-value" style={{ margin: 0 }}>
                  {selectedStatus === 'skipped'
                    ? 'Skipped (+1 credit)'
                    : selectedStatus === 'swapped'
                      ? meal.alternateTitle
                      : meal.title}
                </dd>
              </div>
              <div className="kv-row">
                <dt className="kv-label">Saved</dt>
                <dd className="kv-value" style={{ margin: 0, color: 'var(--text-muted)' }}>
                  Local prototype
                </dd>
              </div>
            </dl>
          </div>
        ) : (
          <>
            {/* Swiggy Toing Clean Dish Summary right beneath full-bleed photo */}
            <div className="toing-dish-meta">
              <div className="toing-dish-top-row">
                <div className="toing-dish-slot">
                  <span className="veg-mark" aria-hidden="true">
                    <span className="veg-dot" />
                  </span>
                  <span className="toing-dish-window tabular">
                    {meal.deliveryWindow}
                  </span>
                  <span className="toing-dish-dot">·</span>
                  <span className="toing-dish-kcal tabular">
                    {meal.macroTag}
                  </span>
                </div>

                {!isLocked && (
                  <span className="toing-cutoff-inline tabular">
                    <Clock size={13} color="#0e8345" variant="Linear" aria-hidden="true" />
                    <span>Changes close 9 PM</span>
                  </span>
                )}
              </div>

              <h1 id={titleId} className="toing-dish-title">
                {previewTitle}
              </h1>

              <p className="toing-dish-desc">
                {previewDishes}
              </p>
            </div>

            {isLocked && (
              <div className="notice-box notice-box--locked" role="status">
                <Lock size={16} variant="Linear" aria-hidden="true" style={{ flexShrink: 0, marginTop: '1px' }} />
                <div>
                  <strong>{cutoffMessage}</strong> · Kitchen prep has started.
                </div>
              </div>
            )}

            {phase === 'error' && (
              <div className="notice-box notice-box--error" role="alert">
                <InfoCircle size={16} variant="Bulk" aria-hidden="true" style={{ flexShrink: 0, marginTop: '1px' }} />
                <div>
                  <strong>Update failed.</strong> Meal unchanged.
                  {networkMode === 'error' && (
                    <div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ marginTop: '8px' }}
                        onClick={() => {
                          onResetNetworkMode();
                          setPhase('editing');
                        }}
                      >
                        Restore normal & retry
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Clean Unboxed Options directly on Pure White */}
            {!isLocked && (
              <fieldset className="toing-option-list" disabled={phase === 'pending'}>
                <legend className="visually-hidden">
                  Choose an option for {meal.dayFull} {meal.mealType}
                </legend>

                <label
                  className={`toing-option-row ${selectedStatus === 'scheduled' ? 'toing-option-row--selected' : ''}`}
                >
                  <span className="option-content">
                    <span className="option-icon-wrap" aria-hidden="true">
                      <Reserve size={17} variant="Bulk" />
                    </span>
                    <span>
                      <span className="option-title" style={{ display: 'block' }}>
                        Keep as planned
                      </span>
                      <span className="option-desc">{meal.deliveryWindow}</span>
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="meal-action"
                    className="option-radio"
                    checked={selectedStatus === 'scheduled'}
                    onChange={() => setSelectedStatus('scheduled')}
                  />
                </label>

                <label
                  className={`toing-option-row ${selectedStatus === 'swapped' ? 'toing-option-row--selected' : ''}`}
                >
                  <span className="option-content">
                    <span className="option-icon-wrap" aria-hidden="true">
                      <Refresh2 size={17} variant="Bulk" />
                    </span>
                    <span>
                      <span className="option-title" style={{ display: 'block' }}>
                        Switch to light bowl
                      </span>
                      <span className="option-desc">{meal.alternateTitle}</span>
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="meal-action"
                    className="option-radio"
                    checked={selectedStatus === 'swapped'}
                    onChange={() => setSelectedStatus('swapped')}
                  />
                </label>

                <label
                  className={`toing-option-row ${selectedStatus === 'skipped' ? 'toing-option-row--selected' : ''}`}
                >
                  <span className="option-content">
                    <span className="option-icon-wrap" aria-hidden="true">
                      <BagCross1 size={17} variant="Bulk" />
                    </span>
                    <span>
                      <span className="option-title" style={{ display: 'block' }}>
                        Skip this meal
                      </span>
                      <span className="option-desc">+1 meal credit at cycle end</span>
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="meal-action"
                    className="option-radio"
                    checked={selectedStatus === 'skipped'}
                    onChange={() => setSelectedStatus('skipped')}
                  />
                </label>
              </fieldset>
            )}

            {!isLocked && selectedStatus === 'skipped' && (
              <div className="filter-row" style={{ marginBottom: 0 }}>
                {SKIP_REASONS.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    className="filter-chip"
                    aria-pressed={skipReason === reason}
                    onClick={() => setSkipReason(skipReason === reason ? '' : reason)}
                    disabled={phase === 'pending'}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            )}
          </>
        ))}
    </BottomSheet>
  );
}
