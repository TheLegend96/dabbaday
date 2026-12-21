import { ArrowLeft2, InfoCircle, MessageQuestion } from 'iconsax-reactjs';
import { useState } from 'react';
import { EmptyBowlIllustration } from './DabbaIcons';
import { PauseBanner } from './PauseBanner';
import type { CreditRecord, UserProfile } from '../types/meal';

interface CreditsViewProps {
  credits: CreditRecord[];
  profile: UserProfile;
  extendedEndDate: string;
  onBack: () => void;
  onOpenHelp: () => void;
  onOpenPauseSheet: () => void;
}

export function CreditsView({
  credits,
  profile,
  extendedEndDate,
  onBack,
  onOpenHelp,
  onOpenPauseSheet,
}: CreditsViewProps) {
  const [filter, setFilter] = useState<'all' | 'credited' | 'ineligible'>('all');

  const eligibleCredits = credits.filter((c) => c.status === 'credited').length;
  const filteredCredits =
    filter === 'all' ? credits : credits.filter((c) => c.status === filter);

  const shortExtended = extendedEndDate.replace(', 2026', '');
  const shortBase = profile.baseEndDate.replace(', 2026', '');
  const extensionSegmentPct = Math.min(34, Math.max(10, eligibleCredits * 6));
  const baseSegmentPct = 100 - extensionSegmentPct;

  return (
    <div className="credits-root">
      {/* Deep Emerald Top Band fading softly behind the hero card */}
      <div className="meals-details-band">
        <div className="brand-header-inner">
          <div className="meals-details-topbar">
            <button
              type="button"
              className="meals-details-back-btn"
              onClick={onBack}
              aria-label="Go back"
            >
              <ArrowLeft2 size={20} color="#ffffff" variant="Linear" aria-hidden="true" />
              <h1 className="meals-details-title">Meals details</h1>
            </button>

            <button
              type="button"
              className="meals-details-help-btn"
              onClick={onOpenHelp}
              aria-label="Help with meal credits and 9 PM cutoff"
            >
              <MessageQuestion size={18} color="#ffffff" variant="Linear" aria-hidden="true" />
              <span>Help</span>
            </button>
          </div>

          {/* Pure White Floating Credit Hero Card */}
          <div className="credits-hero-card">
            <div className="credits-hero-top">
              <div>
                <div className="credits-hero-eyebrow">Eligible skips banked</div>
                <div className="credits-hero-count tabular">
                  {eligibleCredits} {eligibleCredits === 1 ? 'meal' : 'meals'}
                </div>
              </div>

              <span className="credits-ext-chip tabular">Ends {shortExtended}</span>
            </div>

            <div
              className="credits-ext-bar"
              role="img"
              aria-label={`Meal plan ends ${shortBase}, extended to ${shortExtended}`}
            >
              <div className="credits-ext-base" style={{ width: `${baseSegmentPct}%` }} />
              <div className="credits-ext-added" style={{ width: `${extensionSegmentPct}%` }} />
            </div>

            <div className="credits-ext-labels tabular">
              <span>Meal plan ends {shortBase}</span>
              <span className="credits-ext-plus">
                +{eligibleCredits} {eligibleCredits === 1 ? 'meal' : 'meals'} added
              </span>
            </div>

            <div className="credits-hero-note">
              <InfoCircle size={15} variant="Linear" aria-hidden="true" />
              <span>Skipped meals applied automatically at cycle end.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pause-banner-wrap pause-banner-wrap--credits">
        <PauseBanner
          onClick={onOpenPauseSheet}
          subtitle="Pause upcoming days at once"
        />
      </div>

      {/* Open Pure-White Credit History Section */}
      <section className="credits-history-section" aria-labelledby="credit-history-heading">
        <div className="editorial-section-head">
          <h2 id="credit-history-heading" className="editorial-heading">
            Credit history
          </h2>
        </div>

        <div className="filter-row">
          <button
            type="button"
            className="filter-chip"
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className="filter-chip"
            aria-pressed={filter === 'credited'}
            onClick={() => setFilter('credited')}
          >
            Credited
          </button>
          <button
            type="button"
            className="filter-chip"
            aria-pressed={filter === 'ineligible'}
            onClick={() => setFilter('ineligible')}
          >
            Past 9 PM
          </button>
        </div>

        {filteredCredits.length === 0 ? (
          <div style={{ padding: '28px 0', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
              <EmptyBowlIllustration size={72} />
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600 }}>No matching entries</div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: '10px' }}
              onClick={() => setFilter('all')}
            >
              Show all
            </button>
          </div>
        ) : (
          <ul className="ledger-list">
            {filteredCredits.map((entry) => {
              const isLunch = entry.mealLabel.toLowerCase().includes('lunch');
              return (
                <li key={entry.id} className="ledger-row">
                  <div style={{ minWidth: 0 }}>
                    <div className="meal-slot-row" style={{ marginBottom: '4px' }}>
                      <span
                        className={`meal-type-badge ${
                          isLunch ? 'meal-type-badge--lunch' : 'meal-type-badge--dinner'
                        }`}
                        style={{ fontSize: '15px' }}
                      >
                        {entry.mealLabel}
                      </span>
                      <span className="veg-mark" aria-hidden="true">
                        <span className="veg-dot" />
                      </span>
                      <span className="tabular">{entry.dateLabel}</span>
                    </div>

                    <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {entry.dishTitle}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {entry.explanation}
                    </div>
                  </div>

                  <div style={{ flexShrink: 0 }}>
                    {entry.status === 'credited' ? (
                      <span className="status-pill status-pill--scheduled">+1 credit</span>
                    ) : entry.status === 'pending' ? (
                      <span className="status-pill status-pill--pending">Pending</span>
                    ) : (
                      <span className="status-pill status-pill--locked">Past 9 PM</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
