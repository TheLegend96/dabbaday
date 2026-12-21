import { useId, useState } from 'react';
import { Building, Home2 } from 'iconsax-reactjs';
import { BottomSheet } from './BottomSheet';
import type { UserProfile } from '../types/meal';

type DayKey = UserProfile['routineDays'][number];

const ALL_DAYS: { key: DayKey; short: string }[] = [
  { key: 'Mon', short: 'M' },
  { key: 'Tue', short: 'T' },
  { key: 'Wed', short: 'W' },
  { key: 'Thu', short: 'T' },
  { key: 'Fri', short: 'F' },
  { key: 'Sat', short: 'S' },
  { key: 'Sun', short: 'S' },
];

interface RoutineSheetProps {
  open: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSave: (
    days: UserProfile['routineDays'],
    scope: UserProfile['routineScope'],
    dropOffTag: UserProfile['dropOffTag'],
  ) => void;
}

export function RoutineSheet({ open, profile, onClose, onSave }: RoutineSheetProps) {
  const titleId = useId();
  const [days, setDays] = useState<DayKey[]>(profile.routineDays);
  const [scope, setScope] = useState<UserProfile['routineScope']>(profile.routineScope);
  const [dropOffTag, setDropOffTag] = useState<UserProfile['dropOffTag']>(profile.dropOffTag);

  const toggleDay = (key: DayKey) => {
    setDays((prev) => (prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]));
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Weekday routine"
      subtitle="Auto-scheduled weekly before 9 PM"
      titleId={titleId}
      footer={
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={days.length === 0}
          onClick={() => {
            onSave(days, scope, dropOffTag);
            onClose();
          }}
        >
          {days.length === 0 ? 'Select at least 1 day' : `Save routine (${days.length} days)`}
        </button>
      }
    >
      <div className="kenko-pill-group">
        <button
          type="button"
          className="filter-chip"
          aria-pressed={days.length === 5 && !days.includes('Sat') && !days.includes('Sun')}
          onClick={() => setDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])}
        >
          Mon–Fri
        </button>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={days.length === 6 && !days.includes('Sat')}
          onClick={() => setDays(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'])}
        >
          Sun–Fri
        </button>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={days.length === 7}
          onClick={() => setDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])}
        >
          Every day
        </button>
      </div>

      <div>
        <div className="ios-section-caption">Delivery days</div>
        <div className="routine-days-grid" role="group" aria-label="Select weekly delivery days">
          {ALL_DAYS.map((d) => {
            const active = days.includes(d.key);
            return (
              <button
                key={d.key}
                type="button"
                className="routine-day-chip"
                aria-pressed={active}
                aria-label={d.key}
                onClick={() => toggleDay(d.key)}
              >
                <span style={{ fontSize: '11px', fontWeight: 600 }}>{d.key}</span>
                <span className="routine-day-dot">{d.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="ios-section-caption">Meals included</div>
        <div className="segmented-control" style={{ width: '100%' }} role="group" aria-label="Routine meal scope">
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

      <div>
        <div className="ios-section-caption">Default address</div>
        <div className="kenko-pill-group">
          <button
            type="button"
            className="kenko-pill"
            aria-pressed={dropOffTag === 'Home'}
            onClick={() => setDropOffTag('Home')}
          >
            <Home2 size={15} variant="Bulk" aria-hidden="true" />
            Home
          </button>
          <button
            type="button"
            className="kenko-pill"
            aria-pressed={dropOffTag === 'Office'}
            onClick={() => setDropOffTag('Office')}
          >
            <Building size={15} variant="Bulk" aria-hidden="true" />
            Office
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
