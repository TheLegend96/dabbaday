export type NavTab = 'home' | 'meals' | 'credits' | 'profile';

export type PrimaryTab = 'home' | 'meals' | 'profile';

export type MealType = 'lunch' | 'dinner';

export type MealPlanStatus = 'scheduled' | 'swapped' | 'skipped';

export type SyncState = 'idle' | 'pending' | 'confirmed' | 'error';

export type CutoffMode = 'before_cutoff' | 'after_cutoff';

export type NetworkMode = 'normal' | 'error';

export interface MealItem {
  id: string;
  dayIndex: number; // 0 = Today, 1 = Tomorrow, 2..6 = Upcoming week
  dateISO: string;
  dayShort: string;
  dayFull: string;
  dateNumber: string;
  monthShort: string;
  mealType: MealType;
  title: string;
  dishes: string[];
  alternateTitle: string;
  alternateDishes: string[];
  imageUrl: string;
  alternateImageUrl: string;
  deliveryWindow: string;
  cutoffText: string;
  alwaysLocked: boolean;
  dietaryTag: string;
  macroTag: string;
  portionNote: string;
  status: MealPlanStatus;
  syncState: SyncState;
  skipReason?: string;
}

export interface CreditRecord {
  id: string;
  mealId?: string;
  dateLabel: string;
  mealLabel: string;
  dishTitle: string;
  status: 'credited' | 'pending' | 'ineligible';
  explanation: string;
  mealDelta: number;
}

export interface RoutineRule {
  id: string;
  title: string;
  schedule: string;
  description: string;
  enabled: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  dropOffTag: 'Home' | 'Office';
  apartment: string;
  neighborhood: string;
  city: string;
  deliveryNote: string;
  planName: string;
  planSchedule: string;
  mealsPerCycle: number;
  mealsRemaining: number;
  cycleStartDate: string;
  baseEndDate: string;
  autoRenew: boolean;
  reminderEnabled: boolean;
  reminderTime: string;
  reminderChannel: 'WhatsApp' | 'Push' | 'SMS';
  dietPreference: 'Veg' | 'Eggetarian' | 'Jain Veg';
  spiceLevel: 'Mild' | 'Medium' | 'Warm';
  portionSize: 'Light' | 'Regular' | 'Extra';
  rotiPreference: '3 Phulkas + Rice' | '4 Phulkas' | 'Rice-forward';
  allergiesNote: string;
  routineDays: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[];
  routineScope: 'both' | 'lunch' | 'dinner';
}
