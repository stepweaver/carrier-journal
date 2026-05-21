export type CarrierEventType =
  | "water"
  | "break"
  | "mood"
  | "energy"
  | "soreness"
  | "heat_note"
  | "dog_encounter"
  | "quick_note"
  | "symptom_flag"
  | "route_start"
  | "route_end";

export type MailLoad = "light" | "normal" | "heavy" | "brutal";

export type CarrierEvent = {
  id: string;
  createdAt: string;
  eventDate: string;
  eventType: CarrierEventType;
  numericValue: number | null;
  textValue: string | null;
  intensity: number | null;
  isPrivate: boolean;
  source: string;
  metadata: Record<string, unknown>;
};

export type FieldStatus = {
  waterOz: number;
  breakCount: number;
  latestMood: string | null;
  heatActive: boolean;
  routeStarted: boolean;
  routeEnded: boolean;
};

export type CreateCarrierEventInput = {
  eventType: CarrierEventType;
  numericValue?: number | null;
  textValue?: string | null;
  intensity?: number | null;
  isPrivate?: boolean;
  source?: string;
  metadata?: Record<string, unknown>;
};

export type DailyDebriefInput = {
  weightLbs?: number | null;
  milesWalked?: number | null;
  steps?: number | null;
  sleepHours?: number | null;
  soreness?: number | null;
  energy?: number | null;
  mood?: number | null;
  weather?: string | null;
  temperatureF?: number | null;
  heatIndexF?: number | null;
  difficulty?: number | null;
  mailLoad?: MailLoad | null;
  dogEncounter?: boolean;
  rain?: boolean;
  storm?: boolean;
  snow?: boolean;
  heatDay?: boolean;
  enjoyedToday?: boolean | null;
  privateNote?: string | null;
  publicNote?: string | null;
  publishPublic?: boolean;
  routeEffort?: number | null;
  heatSafety?: number | null;
};

export type AchievementId =
  | "first_loop"
  | "hydration_hero"
  | "satchel_legs"
  | "stormwalker"
  | "heat_check"
  | "dogwise"
  | "seven_day_streak"
  | "long_loop"
  | "heavy_satchel"
  | "still_standing";

export type Achievement = {
  id: AchievementId;
  name: string;
  description: string;
  unlocked: boolean;
};

export type GameStats = {
  totalXp: number;
  level: number;
  achievements: Achievement[];
  currentStreak: number;
};
