export type UserProfile = {
  email: string;
  name: string;
  age: number;
  height: number; // in cm
  gender: 'male' | 'female' | 'other';
  selectedCharacter: 'character4';
  initialSetupDone: boolean;
};

export type UserOnboarding = {
  name: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  weight: number; // kg
  trainingDays: string[]; // ['lunes', 'miércoles', 'viernes']
  totalDuration: number; // minutos
  targetExercises: number; // cantidad
  onboardingCompleted: boolean;
};

export type Exercise = {
  id: string;
  order: number;
  name: string;
  muscle: string;
  series: number;
  reps: string; // e.g., "8-10"
  restSeconds: number;
  isSupersetWith?: string;
  supersetName?: string;
};

// ─── Legacy types (used by the old static workout page) ──────────────────────

export type LegacyWorkoutSession = {
  date: string;
  exercises: LegacyExerciseProgress[];
  startedAt?: number;
  completedAt?: number;
};

export type LegacyExerciseProgress = {
  exerciseId: string;
  completedSeries: number;
  status: 'pending' | 'in-progress' | 'completed';
};

// ─── Phase 3: Live session tracking ──────────────────────────────────────────

export type WorkoutSession = {
  id: string;
  routineId: string;
  date: string; // ISO date
  startedAt: number; // timestamp
  completedAt?: number;
  exercises: ExerciseProgress[];
  status: 'active' | 'completed' | 'abandoned';
};

export type ExerciseProgress = {
  exerciseId: string;
  exerciseName: string;
  order: number;
  sets: SetProgress[];
  totalSets: number;
  completed: boolean;
};

export type SetProgress = {
  setNumber: number;
  weight: number; // kg
  reps: number;
  completed: boolean;
  timestamp: number;
};

// ─── Phase 5: App settings & progress history ────────────────────────────────

export type AppSettings = {
  theme: 'dark'; // prepared for future light mode
  language: 'es'; // prepared for future i18n
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'dark',
  language: 'es',
};

export type ProgressRecord = {
  id: string; // `${sessionId}-${exerciseId}`
  exerciseId: string;
  exerciseName: string;
  sessionId: string;
  date: string; // ISO
  maxWeight: number;
  totalReps: number;
  totalSets: number;
};

export type CharacterState =
  | 'idle'
  | 'jumping_jacks'
  | 'squats'
  | 'bench_press'
  | 'pulldown'
  | 'shoulder_press'
  | 'curl_biceps'
  | 'extension_triceps'
  | 'abdominales';

export type CharacterMessage = {
  state: CharacterState;
  message: string;
};

// ─── Exercise Library ────────────────────────────────────────────────────────

export type ExerciseLibraryItem = {
  id: string;
  nombre: string;
  grupo: string;
  tiempoEjecucion: number; // segundos por serie
  seriesRecomendadas: number;
  repRecomendadas: string;
  descansoEntre: number; // segundos entre series
};

export type ExerciseLibrary = {
  pectorales: ExerciseLibraryItem[];
  dorsales: ExerciseLibraryItem[];
  hombros: ExerciseLibraryItem[];
  biceps: ExerciseLibraryItem[];
  triceps: ExerciseLibraryItem[];
  antebrazos: ExerciseLibraryItem[];
  piernas: ExerciseLibraryItem[];
  abdominales: ExerciseLibraryItem[];
};

// ─── Routines ────────────────────────────────────────────────────────────────

export type RoutineExercise = {
  id: string;
  exerciseId: string;
  ejerciseName: string;
  grupo: string;
  order: number;
  series: number;
  reps: string;
  weight?: number;
};

export type Routine = {
  id: string;
  name: string;
  exercises: RoutineExercise[];
  totalDuration: number; // minutos calculados
  restBetweenSets: number; // segundos
  restBetweenExercises: number; // segundos
  createdAt: string;
  updatedAt: string;
};
