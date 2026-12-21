import { useEffect, useMemo, useState } from 'react';
import { Calendar, Home2, Reserve, TickCircle, User } from 'iconsax-reactjs';
import { CreditsHelpSheet } from './components/CreditsHelpSheet';
import { CreditsView } from './components/CreditsView';
import { DemoControlsSheet } from './components/DemoControlsSheet';
import { GoingAwaySheet } from './components/GoingAwaySheet';
import { HomeView } from './components/HomeView';
import { LiveTrackerSheet, type DeliveryStage } from './components/LiveTrackerSheet';
import { MealManagementSheet } from './components/MealManagementSheet';
import { MyMealsView } from './components/MyMealsView';
import { ProfileView } from './components/ProfileView';
import { RoutineSheet } from './components/RoutineSheet';
import { WeekDaySheet, type WeekDayMealUpdate } from './components/WeekDaySheet';
import { INITIAL_CREDITS, INITIAL_MEALS, INITIAL_PROFILE } from './data/mockDabbaDay';
import type {
  CreditRecord,
  CutoffMode,
  MealItem,
  MealPlanStatus,
  NavTab,
  NetworkMode,
  PrimaryTab,
  UserProfile,
} from './types/meal';

const TAB_TITLES: Record<NavTab, string> = {
  home: "Tomorrow's meals · DabbaDay",
  meals: 'My meals · DabbaDay',
  credits: 'Meals details · DabbaDay',
  profile: 'Profile · DabbaDay',
};

function getInitialTab(): NavTab {
  if (typeof window === 'undefined') return 'home';
  const param = new URLSearchParams(window.location.search).get('tab');
  if (param === 'home' || param === 'meals' || param === 'credits' || param === 'profile') {
    return param;
  }
  return 'home';
}

function computeExtendedEndDate(eligibleMeals: number): string {
  const baseDate = new Date(2026, 11, 29);
  const extraDays = Math.ceil(eligibleMeals / 2);
  const isHalfDay = eligibleMeals % 2 === 1;
  const extended = new Date(baseDate);
  extended.setDate(baseDate.getDate() + extraDays);
  const formatted = extended.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return isHalfDay ? `${formatted} (lunch)` : formatted;
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(getInitialTab);
  const [prevPrimaryTab, setPrevPrimaryTab] = useState<PrimaryTab>(() => {
    const initial = getInitialTab();
    return initial === 'credits' ? 'home' : initial;
  });
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS);
  const [credits, setCredits] = useState<CreditRecord[]>(INITIAL_CREDITS);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(1);
  const [managingMealId, setManagingMealId] = useState<string | null>(null);
  const [weekDayIndex, setWeekDayIndex] = useState<number | null>(null);
  const [confirmedDates, setConfirmedDates] = useState<string[]>([]);
  const [recentlyUpdatedMealId, setRecentlyUpdatedMealId] = useState<string | null>(null);

  // Bottom Sheets (drive underlying viewport depth scale)
  const [trackerOpen, setTrackerOpen] = useState<boolean>(false);
  const [routineOpen, setRoutineOpen] = useState<boolean>(false);
  const [tripSheetOpen, setTripSheetOpen] = useState<boolean>(false);
  const [profileSheetOpen, setProfileSheetOpen] = useState<boolean>(false);
  const [helpOpen, setHelpOpen] = useState<boolean>(false);
  const [demoOpen, setDemoOpen] = useState<boolean>(false);

  const [deliveryStage, setDeliveryStage] = useState<DeliveryStage>('delivering');
  const [cutoffMode, setCutoffMode] = useState<CutoffMode>('before_cutoff');
  const [networkMode, setNetworkMode] = useState<NetworkMode>('normal');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  const isAnySheetOpen =
    managingMealId !== null ||
    weekDayIndex !== null ||
    trackerOpen ||
    routineOpen ||
    tripSheetOpen ||
    profileSheetOpen ||
    helpOpen ||
    demoOpen;

  const showMobileTabBar = activeTab !== 'credits';

  useEffect(() => {
    document.title = TAB_TITLES[activeTab];
  }, [activeTab]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!recentlyUpdatedMealId) return;
    const timer = window.setTimeout(() => setRecentlyUpdatedMealId(null), 1800);
    return () => window.clearTimeout(timer);
  }, [recentlyUpdatedMealId]);

  const navigate = (tab: NavTab) => {
    if (tab !== 'credits') {
      setPrevPrimaryTab(tab);
    }
    setActiveTab(tab);
    setProfileSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const eligibleCreditCount = useMemo(
    () => credits.filter((c) => c.status === 'credited').length,
    [credits],
  );

  const extendedEndDate = useMemo(
    () => computeExtendedEndDate(eligibleCreditCount),
    [eligibleCreditCount],
  );

  const managingMeal = useMemo(
    () => meals.find((m) => m.id === managingMealId) ?? null,
    [meals, managingMealId],
  );

  const tonightDinner = useMemo(
    () => meals.find((m) => m.dayIndex === 0 && m.mealType === 'dinner') ?? meals[1],
    [meals],
  );

  const handleSaveMeal = async (
    mealId: string,
    nextStatus: MealPlanStatus,
    skipReason?: string,
  ): Promise<boolean> => {
    const targetMeal = meals.find((m) => m.id === mealId);
    if (!targetMeal) return false;

    setMeals((prev) =>
      prev.map((m) => (m.id === mealId ? { ...m, syncState: 'pending' } : m)),
    );

    await new Promise((resolve) => window.setTimeout(resolve, 420));

    if (networkMode === 'error') {
      setMeals((prev) =>
        prev.map((m) => (m.id === mealId ? { ...m, syncState: 'error' } : m)),
      );
      return false;
    }

    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              status: nextStatus,
              syncState: 'confirmed',
              skipReason: nextStatus === 'skipped' ? skipReason : undefined,
            }
          : m,
      ),
    );

    setCredits((prev) => {
      const withoutMeal = prev.filter((c) => c.mealId !== mealId);
      if (nextStatus !== 'skipped') {
        return withoutMeal;
      }
      const newEntry: CreditRecord = {
        id: `cr-${mealId}`,
        mealId,
        dateLabel: `${targetMeal.monthShort} ${targetMeal.dateNumber}`,
        mealLabel: targetMeal.mealType === 'lunch' ? 'Lunch' : 'Dinner',
        dishTitle: targetMeal.title,
        status: 'credited',
        explanation: skipReason
          ? `Skipped before 9 PM (${skipReason}).`
          : 'Skipped before 9 PM.',
        mealDelta: 1,
      };
      return [newEntry, ...withoutMeal];
    });

    const balanceDelta =
      (nextStatus === 'skipped' ? 1 : 0) - (targetMeal.status === 'skipped' ? 1 : 0);
    if (balanceDelta !== 0) {
      setProfile((prev) => ({
        ...prev,
        mealsRemaining: Math.max(0, prev.mealsRemaining + balanceDelta),
      }));
    }

    setRecentlyUpdatedMealId(mealId);
    return true;
  };

  const handlePauseMealIds = (mealIds: string[]) => {
    if (mealIds.length === 0) return;

    const toPause = meals.filter((m) => mealIds.includes(m.id));
    const addedBalance = toPause.filter((m) => m.status !== 'skipped').length;
    setMeals((prev) =>
      prev.map((m) =>
        mealIds.includes(m.id)
          ? { ...m, status: 'skipped', syncState: 'confirmed', skipReason: 'Away' }
          : m,
      ),
    );

    setCredits((prev) => {
      const filtered = prev.filter((c) => !c.mealId || !mealIds.includes(c.mealId));
      const additions: CreditRecord[] = toPause.map((targetMeal) => ({
        id: `cr-${targetMeal.id}`,
        mealId: targetMeal.id,
        dateLabel: `${targetMeal.monthShort} ${targetMeal.dateNumber}`,
        mealLabel: targetMeal.mealType === 'lunch' ? 'Lunch' : 'Dinner',
        dishTitle: targetMeal.title,
        status: 'credited',
        explanation: 'Paused before 9 PM.',
        mealDelta: 1,
      }));
      return [...additions, ...filtered];
    });

    if (addedBalance > 0) {
      setProfile((prev) => ({
        ...prev,
        mealsRemaining: prev.mealsRemaining + addedBalance,
      }));
    }

    setToastMessage(
      `${mealIds.length} ${mealIds.length === 1 ? 'meal' : 'meals'} paused · +${mealIds.length} credit${mealIds.length === 1 ? '' : 's'}.`,
    );
  };

  const handleConfirmWeekDay = (
    dateISO: string,
    dayLabel: string,
    updates: WeekDayMealUpdate[],
  ) => {
    const updateMap = new Map(updates.map((u) => [u.mealId, u]));
    const updatedMeals = meals.filter((m) => updateMap.has(m.id));
    const balanceDelta = updatedMeals.reduce((sum, m) => {
      const next = updateMap.get(m.id)?.status;
      if (!next) return sum;
      return sum + (next === 'skipped' ? 1 : 0) - (m.status === 'skipped' ? 1 : 0);
    }, 0);

    setMeals((prev) =>
      prev.map((m) => {
        const next = updateMap.get(m.id);
        if (!next) return m;
        return {
          ...m,
          status: next.status,
          syncState: 'confirmed',
          skipReason: next.status === 'skipped' ? next.skipReason : undefined,
        };
      }),
    );

    setCredits((prev) => {
      const updatedIds = new Set(updates.map((u) => u.mealId));
      const remaining = prev.filter((c) => !c.mealId || !updatedIds.has(c.mealId));
      const additions: CreditRecord[] = updatedMeals
        .filter((m) => updateMap.get(m.id)?.status === 'skipped')
        .map((targetMeal) => ({
          id: `cr-${targetMeal.id}`,
          mealId: targetMeal.id,
          dateLabel: `${targetMeal.monthShort} ${targetMeal.dateNumber}`,
          mealLabel: targetMeal.mealType === 'lunch' ? 'Lunch' : 'Dinner',
          dishTitle: targetMeal.title,
          status: 'credited',
          explanation: 'Skipped before 9 PM (Planned ahead).',
          mealDelta: 1,
        }));
      return [...additions, ...remaining];
    });

    if (balanceDelta !== 0) {
      setProfile((prev) => ({
        ...prev,
        mealsRemaining: Math.max(0, prev.mealsRemaining + balanceDelta),
      }));
    }

    setConfirmedDates((prev) => (prev.includes(dateISO) ? prev : [...prev, dateISO]));

    const skippedCount = updates.filter((u) => u.status === 'skipped').length;
    if (skippedCount === updates.length) {
      setToastMessage(`${dayLabel} paused · +${skippedCount} credits at cycle end.`);
    } else if (profile.reminderEnabled) {
      setToastMessage(`${dayLabel} set — no WhatsApp ping needed.`);
    } else {
      setToastMessage(`${dayLabel} confirmed.`);
    }
  };

  const handleUpdateProfile = (next: UserProfile, toastText: string) => {
    setProfile(next);
    setToastMessage(toastText);
  };

  const triggerLoadingPreview = () => {
    setIsLoading(true);
    setActiveTab('home');
    window.setTimeout(() => setIsLoading(false), 1200);
  };

  const resetDemo = () => {
    setMeals(INITIAL_MEALS);
    setCredits(INITIAL_CREDITS);
    setProfile(INITIAL_PROFILE);
    setConfirmedDates([]);
    setWeekDayIndex(null);
    setCutoffMode('before_cutoff');
    setNetworkMode('normal');
    setDeliveryStage('delivering');
    setSelectedDayIndex(1);
    setRecentlyUpdatedMealId(null);
    setToastMessage('Prototype reset.');
  };

  const bottomNavItems: { id: PrimaryTab; label: string; icon: typeof Home2 }[] = [
    { id: 'home', label: 'Home', icon: Home2 },
    { id: 'meals', label: 'My Meals', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="app-shell">
      <div className={`ios-viewport ${isAnySheetOpen ? 'ios-viewport--sheet-open' : ''}`}>
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to content
        </a>

        {/* Desktop / Tablet Navigation (hidden on mobile < 768px) */}
        <header className="top-header">
          <div className="top-header-inner">
            <button
              type="button"
              className="brand-mark"
              onClick={() => navigate('home')}
              aria-label="DabbaDay home"
            >
              <span className="brand-icon" aria-hidden="true">
                <Reserve size={16} variant="Bulk" />
              </span>
              <span>DabbaDay</span>
            </button>

            <nav className="desktop-nav" aria-label="Primary">
              <ul className="desktop-nav-list">
                {bottomNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="nav-link-btn"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => navigate(item.id)}
                      >
                        <Icon size={17} variant={active ? 'Bold' : 'Linear'} aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              type="button"
              className="credits-pill-btn tabular"
              aria-current={activeTab === 'credits' ? 'page' : undefined}
              onClick={() => navigate('credits')}
            >
              <TickCircle size={17} color="#16a365" variant="Bold" aria-hidden="true" />
              <span>
                {eligibleCreditCount} {eligibleCreditCount === 1 ? 'credit' : 'credits'}
              </span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main
          id="main-content"
          className={`main-content ${!showMobileTabBar ? 'main-content--no-tabbar' : ''}`}
          tabIndex={-1}
        >
          {activeTab === 'home' && (
            <HomeView
              meals={meals}
              profile={profile}
              creditCount={eligibleCreditCount}
              cutoffMode={cutoffMode}
              deliveryStage={deliveryStage}
              isLoading={isLoading}
              recentlyUpdatedMealId={recentlyUpdatedMealId}
              confirmedDates={confirmedDates}
              onManageMeal={(meal) => setManagingMealId(meal.id)}
              onOpenTracker={() => setTrackerOpen(true)}
              onOpenRoutine={() => setRoutineOpen(true)}
              onOpenWeekDay={(dayIdx) => setWeekDayIndex(dayIdx)}
              onNavigate={navigate}
            />
          )}

          {activeTab === 'meals' && (
            <MyMealsView
              meals={meals}
              selectedDayIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
              cutoffMode={cutoffMode}
              creditCount={eligibleCreditCount}
              mealsRemaining={profile.mealsRemaining}
              recentlyUpdatedMealId={recentlyUpdatedMealId}
              onManageMeal={(meal) => setManagingMealId(meal.id)}
              onOpenPauseSheet={() => setTripSheetOpen(true)}
              onNavigate={navigate}
            />
          )}

          {activeTab === 'credits' && (
            <CreditsView
              credits={credits}
              profile={profile}
              extendedEndDate={extendedEndDate}
              onBack={() => navigate(prevPrimaryTab)}
              onOpenHelp={() => setHelpOpen(true)}
              onOpenPauseSheet={() => setTripSheetOpen(true)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              profile={profile}
              extendedEndDate={extendedEndDate}
              creditCount={eligibleCreditCount}
              onUpdateProfile={handleUpdateProfile}
              onOpenPauseSheet={() => setTripSheetOpen(true)}
              onOpenHelp={() => setHelpOpen(true)}
              onNavigate={navigate}
              onSheetChange={setProfileSheetOpen}
            />
          )}

          {/* Discreet Prototype Controls Trigger */}
          <div className="proto-trigger-wrap">
            <button
              type="button"
              className="proto-trigger-btn"
              onClick={() => setDemoOpen(true)}
            >
              Prototype controls
            </button>
          </div>
        </main>

        {/* Mobile 3-Tab Bottom Navigation (hidden on pushed level-1 Credits page) */}
        {showMobileTabBar && (
          <nav className="bottom-nav" aria-label="Mobile navigation">
            <ul className="bottom-nav-list">
              {bottomNavItems.map((item) => {
                const Icon = item.icon;
                const isCurrent = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="bottom-nav-btn"
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={() => navigate(item.id)}
                    >
                      <Icon
                        size={21}
                        variant={isCurrent ? 'Bold' : 'Linear'}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>

      {/* Live Delivery Tracker Sheet */}
      <LiveTrackerSheet
        open={trackerOpen}
        meal={tonightDinner}
        profile={profile}
        stage={deliveryStage}
        onChangeStage={setDeliveryStage}
        onClose={() => setTrackerOpen(false)}
      />

      {/* Meal Management Sheet */}
      <MealManagementSheet
        key={managingMeal?.id ?? 'none'}
        meal={managingMeal}
        cutoffMode={cutoffMode}
        networkMode={networkMode}
        baseEndDate={profile.baseEndDate}
        extendedEndDate={extendedEndDate}
        mealsRemaining={profile.mealsRemaining}
        onClose={() => setManagingMealId(null)}
        onSaveMeal={handleSaveMeal}
        onResetNetworkMode={() => setNetworkMode('normal')}
      />

      {/* Going Away / Pause Range Sheet */}
      <GoingAwaySheet
        key={tripSheetOpen ? 'pause-open' : 'pause-closed'}
        open={tripSheetOpen}
        meals={meals}
        cutoffMode={cutoffMode}
        onClose={() => setTripSheetOpen(false)}
        onConfirmPauseIds={handlePauseMealIds}
      />

      {/* Weekday Routine Sheet */}
      <RoutineSheet
        key={routineOpen ? 'routine-open' : 'routine-closed'}
        open={routineOpen}
        profile={profile}
        onClose={() => setRoutineOpen(false)}
        onSave={(days, scope, dropOffTag) => {
          setProfile((prev) => ({ ...prev, routineDays: days, routineScope: scope, dropOffTag }));
          setToastMessage('Weekday routine updated.');
        }}
      />

      {/* Weekly Dish Day Sheet (Today Timeline & Future Early Confirm) */}
      <WeekDaySheet
        key={weekDayIndex !== null ? `weekday-${weekDayIndex}` : 'weekday-closed'}
        open={weekDayIndex !== null}
        dayIndex={weekDayIndex}
        meals={meals}
        profile={profile}
        deliveryStage={deliveryStage}
        isConfirmed={
          weekDayIndex !== null &&
          confirmedDates.includes(meals.find((m) => m.dayIndex === weekDayIndex)?.dateISO ?? '')
        }
        onClose={() => setWeekDayIndex(null)}
        onOpenTracker={() => setTrackerOpen(true)}
        onConfirmDay={handleConfirmWeekDay}
      />

      {/* Credits & Cutoff Help Sheet */}
      <CreditsHelpSheet
        open={helpOpen}
        extendedEndDate={extendedEndDate}
        onClose={() => setHelpOpen(false)}
      />

      {/* Prototype Simulation Controls Sheet */}
      <DemoControlsSheet
        open={demoOpen}
        cutoffMode={cutoffMode}
        networkMode={networkMode}
        deliveryStage={deliveryStage}
        onToggleCutoff={() =>
          setCutoffMode((prev) => (prev === 'before_cutoff' ? 'after_cutoff' : 'before_cutoff'))
        }
        onToggleNetwork={() =>
          setNetworkMode((prev) => (prev === 'normal' ? 'error' : 'normal'))
        }
        onChangeStage={setDeliveryStage}
        onPreviewLoading={triggerLoadingPreview}
        onReset={resetDemo}
        onClose={() => setDemoOpen(false)}
      />

      {/* Polite Live Region Toast */}
      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toastMessage && (
          <div className="toast-pill" role="status">
            <TickCircle size={17} color="#34d399" variant="Bold" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
