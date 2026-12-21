import { useId, useState, type FormEvent } from 'react';
import {
  ArrowRight2,
  Building,
  Home2,
  MessageQuestion,
  Refresh2,
  Wallet3,
} from 'iconsax-reactjs';
import { BottomSheet } from './BottomSheet';
import type { NavTab, UserProfile } from '../types/meal';

interface ProfileViewProps {
  profile: UserProfile;
  extendedEndDate: string;
  creditCount: number;
  onUpdateProfile: (next: UserProfile, toastText: string) => void;
  onOpenPauseSheet: () => void;
  onOpenHelp: () => void;
  onNavigate: (tab: NavTab) => void;
  onSheetChange?: (open: boolean) => void;
}

type ProfileSheet = 'delivery' | 'preferences' | 'subscription' | null;

function conciseAddress(tag: string, apartment: string): string {
  const shortApt = apartment.split(',')[0].trim();
  return shortApt ? `${tag} · ${shortApt}` : tag;
}

export function ProfileView({
  profile,
  extendedEndDate,
  creditCount,
  onUpdateProfile,
  onOpenPauseSheet,
  onOpenHelp,
  onNavigate,
  onSheetChange,
}: ProfileViewProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [activeSheet, setActiveSheet] = useState<ProfileSheet>(null);
  const [accountError, setAccountError] = useState<string>('');
  const deliveryTitleId = useId();
  const prefTitleId = useId();
  const subTitleId = useId();

  const openSheet = (sheet: ProfileSheet) => {
    setDraft(profile);
    setAccountError('');
    setActiveSheet(sheet);
    onSheetChange?.(true);
  };

  const closeSheet = () => {
    setActiveSheet(null);
    onSheetChange?.(false);
  };

  const handleSaveAccount = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.apartment.trim() || !draft.phone.trim()) {
      setAccountError('Name, mobile and address are required.');
      return;
    }
    setAccountError('');
    onUpdateProfile(draft, 'Profile details updated.');
    closeSheet();
  };

  const handleSavePreferences = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draft, 'Kitchen taste updated.');
    closeSheet();
  };

  const shortExtended = extendedEndDate.replace(', 2026', '');
  const shortBase = profile.baseEndDate.replace(', 2026', '');
  const extensionSegmentPct = creditCount > 0 ? Math.min(34, Math.max(10, creditCount * 6)) : 0;
  const baseSegmentPct = 100 - extensionSegmentPct;

  return (
    <div className="profile-root">
      {/* Emerald Band fading smoothly into Pure White (matches Meals details) */}
      <div className="meals-details-band profile-emerald-band">
        <svg
          className="profile-hero-watermark"
          width="172"
          height="172"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28 46h64a8 8 0 0 1 8 8v34a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14V54a8 8 0 0 1 8-8Z"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <path
            d="M42 46V35a18 18 0 0 1 36 0v11"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        <div className="brand-header-inner">
          <div className="profile-emerald-topbar">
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

          <div className="profile-avatar-identity">
            <button
              type="button"
              className="profile-avatar-circle"
              onClick={() => openSheet('delivery')}
              aria-label="Edit profile and delivery details"
            >
              <img
                src="/images/avatar-aarav.jpg"
                alt={profile.name}
                width={68}
                height={68}
                className="profile-avatar-img"
              />
            </button>

            <div className="profile-avatar-text">
              <h1 className="profile-hero-name">{profile.name}</h1>
              <p className="profile-hero-contact tabular">{profile.phone}</p>
            </div>
          </div>

          {/* Floating Pure-White Subscription Hero Card */}
          <div className="credits-hero-card profile-plan-card">
            <div className="credits-hero-top">
              <div className="profile-plan-count-row">
                <span className="profile-plan-count tabular">{profile.mealsRemaining}</span>
                <span className="profile-plan-unit">meals left</span>
              </div>

              <span className="credits-ext-chip tabular">Ends {shortExtended}</span>
            </div>

            <div
              className="credits-ext-bar"
              role="img"
              aria-label={`Meal plan ends ${shortBase}, extended to ${shortExtended}`}
            >
              <div className="credits-ext-base" style={{ width: `${baseSegmentPct}%` }} />
              {extensionSegmentPct > 0 && (
                <div className="credits-ext-added" style={{ width: `${extensionSegmentPct}%` }} />
              )}
            </div>

            <div className="credits-ext-labels tabular">
              <span>Meal plan ends {shortBase}</span>
              <span className="credits-ext-plus">
                {creditCount > 0
                  ? `+${creditCount} ${creditCount === 1 ? 'meal' : 'meals'} added`
                  : 'On schedule'}
              </span>
            </div>

            <button
              type="button"
              className="profile-plan-manage-btn"
              onClick={() => openSheet('subscription')}
            >
              Manage
            </button>
          </div>
        </div>
      </div>

      {/* Two Quiet Grouped Cards on Pure White */}
      <div className="profile-cards-stack">
        <section className="profile-group-card" aria-label="Preferences and delivery">
          <button
            type="button"
            className="profile-group-row"
            onClick={() => openSheet('preferences')}
          >
            <span className="profile-group-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 15.5h16M6 15.5a6 6 0 0 1 12 0M12 7v2.5M9.5 19h5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="profile-group-label">Meal taste</span>
            <span className="profile-group-value">
              {profile.dietPreference} · {profile.spiceLevel}
            </span>
            <ArrowRight2 size={16} color="#8e94a0" variant="Linear" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="profile-group-row"
            onClick={onOpenPauseSheet}
          >
            <span className="profile-group-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3.5"
                  y="5"
                  width="17"
                  height="15.5"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M8 3.25v3.5M16 3.25v3.5M3.5 9.5h17M9.75 14.5h4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="profile-group-label">Going away?</span>
            <span className="profile-group-value">Pause days</span>
            <ArrowRight2 size={16} color="#8e94a0" variant="Linear" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="profile-group-row"
            onClick={() => openSheet('delivery')}
          >
            <span className="profile-group-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10.2" r="2.2" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            </span>
            <span className="profile-group-label">Addresses</span>
            <span className="profile-group-value">
              {conciseAddress(profile.dropOffTag, profile.apartment)}
            </span>
            <ArrowRight2 size={16} color="#8e94a0" variant="Linear" aria-hidden="true" />
          </button>
        </section>

        <section className="profile-group-card" aria-label="Reminders and support">
          <div className="profile-group-row profile-group-row--switch">
            <span className="profile-group-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.5 16.5h11l-1.2-2.1V10a4.3 4.3 0 0 0-8.6 0v4.4l-1.2 2.1Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.2 19a2 2 0 0 0 3.6 0"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="profile-group-label">WhatsApp nudge</span>
            <span className="profile-group-value tabular">{profile.reminderTime}</span>
            <button
              type="button"
              role="switch"
              className="switch-btn switch-btn--compact"
              aria-checked={profile.reminderEnabled}
              aria-label="Toggle evening WhatsApp reminder"
              onClick={() => {
                const next = { ...profile, reminderEnabled: !profile.reminderEnabled };
                onUpdateProfile(
                  next,
                  next.reminderEnabled
                    ? `Reminders enabled at ${next.reminderTime}.`
                    : 'Reminders paused.',
                );
              }}
            >
              <span className="switch-thumb" />
            </button>
          </div>

          <button
            type="button"
            className="profile-group-row"
            onClick={onOpenHelp}
          >
            <span className="profile-group-icon" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 19.5V18a3 3 0 0 1-2.5-3V7.5a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3V15a3 3 0 0 1-3 3H10l-4 1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.2 9.4a1.9 1.9 0 0 1 3.7.5c0 1.2-1.9 1.6-1.9 2.9M12 15.6h.01"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="profile-group-label">Help</span>
            <span className="profile-group-value">9 PM cutoff</span>
            <ArrowRight2 size={16} color="#8e94a0" variant="Linear" aria-hidden="true" />
          </button>
        </section>
      </div>

      {/* Bottom Sheet: Manage Subscription */}
      <BottomSheet
        open={activeSheet === 'subscription'}
        onClose={closeSheet}
        title="Manage subscription"
        subtitle={`${profile.planName} · ${profile.mealsRemaining} meals left`}
        titleId={subTitleId}
      >
        <div className="profile-sheet-stack">
          <div className="profile-sheet-cycle-note">
            <span>
              Base cycle ends <strong>{shortBase}</strong>. Your{' '}
              <strong>
                {creditCount} eligible {creditCount === 1 ? 'credit' : 'credits'}
              </strong>{' '}
              extend deliveries through <strong>{shortExtended}</strong>.
            </span>
          </div>

          <div className="swish-menu-row">
            <span className="swish-menu-left">
              <Refresh2 size={18} color="#525760" variant="Linear" aria-hidden="true" />
              <span>
                <span className="swish-menu-label">Auto-renew plan</span>
                <span className="swish-menu-sub">Renews after {extendedEndDate}</span>
              </span>
            </span>
            <button
              type="button"
              role="switch"
              className="switch-btn"
              aria-checked={profile.autoRenew}
              aria-label="Toggle plan auto-renewal"
              onClick={() => {
                const next = { ...profile, autoRenew: !profile.autoRenew };
                onUpdateProfile(
                  next,
                  next.autoRenew ? 'Auto-renew enabled.' : 'Auto-renew paused.',
                );
              }}
            >
              <span className="switch-thumb" />
            </button>
          </div>

          <button
            type="button"
            className="swish-menu-btn"
            style={{ borderBlockEnd: 0 }}
            onClick={() => {
              closeSheet();
              onNavigate('credits');
            }}
          >
            <span className="swish-menu-left">
              <Wallet3 size={18} color="#0e8345" variant="Linear" aria-hidden="true" />
              <span>
                <span className="swish-menu-label">View credit ledger</span>
                <span className="swish-menu-sub">Inspect skipped meals &amp; cutoff rules</span>
              </span>
            </span>
            <ArrowRight2 size={16} color="#8e94a0" variant="Linear" aria-hidden="true" />
          </button>
        </div>
      </BottomSheet>

      {/* Bottom Sheet: Delivery Details */}
      <BottomSheet
        open={activeSheet === 'delivery'}
        onClose={closeSheet}
        title="Delivery details"
        subtitle="Where your tiffin is dropped off"
        titleId={deliveryTitleId}
        footer={
          <button type="submit" form="delivery-form" className="btn btn-primary btn-block">
            Save details
          </button>
        }
      >
        <form
          id="delivery-form"
          onSubmit={handleSaveAccount}
          noValidate
          style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <div>
            <div className="ios-section-caption">Deliver to</div>
            <div className="kenko-pill-group">
              <button
                type="button"
                className="kenko-pill"
                aria-pressed={draft.dropOffTag === 'Home'}
                onClick={() => setDraft({ ...draft, dropOffTag: 'Home' })}
              >
                <Home2 size={15} variant="Bulk" aria-hidden="true" />
                Home
              </button>
              <button
                type="button"
                className="kenko-pill"
                aria-pressed={draft.dropOffTag === 'Office'}
                onClick={() => setDraft({ ...draft, dropOffTag: 'Office' })}
              >
                <Building size={15} variant="Bulk" aria-hidden="true" />
                Office
              </button>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="profile-name" className="field-label">Full name</label>
            <input
              id="profile-name"
              type="text"
              className="field-input"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="profile-phone" className="field-label">Mobile</label>
            <input
              id="profile-phone"
              type="tel"
              className="field-input"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="profile-apartment" className="field-label">Address</label>
            <input
              id="profile-apartment"
              type="text"
              className="field-input"
              value={draft.apartment}
              onChange={(e) => setDraft({ ...draft, apartment: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="profile-note" className="field-label">Drop-off note</label>
            <textarea
              id="profile-note"
              className="field-textarea"
              value={draft.deliveryNote}
              onChange={(e) => setDraft({ ...draft, deliveryNote: e.target.value })}
            />
          </div>

          {accountError && (
            <div className="notice-box notice-box--error" role="alert">
              {accountError}
            </div>
          )}
        </form>
      </BottomSheet>

      {/* Bottom Sheet: Kitchen Taste */}
      <BottomSheet
        open={activeSheet === 'preferences'}
        onClose={closeSheet}
        title="Kitchen taste"
        subtitle="Saved defaults for every scheduled tiffin"
        titleId={prefTitleId}
        footer={
          <button type="submit" form="preferences-form" className="btn btn-primary btn-block">
            Save preferences
          </button>
        }
      >
        <form
          id="preferences-form"
          onSubmit={handleSavePreferences}
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          <div>
            <div className="ios-section-caption">Diet style</div>
            <div className="kenko-pill-group">
              {(['Veg', 'Eggetarian', 'Jain Veg'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="kenko-pill"
                  aria-pressed={draft.dietPreference === opt}
                  onClick={() => setDraft({ ...draft, dietPreference: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="ios-section-caption">Spice level</div>
            <div className="kenko-pill-group">
              {(['Mild', 'Medium', 'Warm'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="kenko-pill"
                  aria-pressed={draft.spiceLevel === opt}
                  onClick={() => setDraft({ ...draft, spiceLevel: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="ios-section-caption">Roti &amp; rice</div>
            <div className="kenko-pill-group">
              {(['3 Phulkas + Rice', '4 Phulkas', 'Rice-forward'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="kenko-pill"
                  aria-pressed={draft.rotiPreference === opt}
                  onClick={() => setDraft({ ...draft, rotiPreference: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="pref-notes" className="field-label">Prep note for our kitchen</label>
            <input
              id="pref-notes"
              type="text"
              className="field-input"
              value={draft.allergiesNote}
              onChange={(e) => setDraft({ ...draft, allergiesNote: e.target.value })}
            />
          </div>
        </form>
      </BottomSheet>
    </div>
  );
}
