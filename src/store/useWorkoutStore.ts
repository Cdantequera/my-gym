import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ─── Types ───────────────────────────────────────────────────────────────────

export type DraftExercise = {
  id: string;
  exerciseId: string;
  name: string;
  sets: number; // number of planned sets (series)
  reps: string; // planned reps per set, e.g. "8-12"
  weight: number; // planned weight in kg
};

export type SetData = {
  setNumber: number; // 1-indexed
  weight: number; // actual kg used
  reps: number; // actual reps completed
  completed: boolean;
};

export type ActiveExercise = {
  id: string;
  exerciseId: string;
  name: string;
  totalSets: number; // how many sets were planned
  currentSetIndex: number; // which set we're on (0-indexed)
  setsData: SetData[]; // data for each set
  isCompleted: boolean;
};

export type WorkoutSession = {
  id: string;
  date: string;
  durationSeconds: number;
  exercises: ActiveExercise[];
  status: 'active' | 'completed';
  currentExerciseIndex: number;
};

export type RoutineConfiguration = {
  restTimerSeconds: number; // 60 | 90 | 120
};

// ─── Store Interface ─────────────────────────────────────────────────────────

interface WorkoutState {
  draftExercises: DraftExercise[];
  activeSession: WorkoutSession | null;
  history: WorkoutSession[];
  selectedDay: string | null;
  routineConfiguration: RoutineConfiguration;

  // Draft Actions
  addToDraft: (exerciseId: string, name: string, sets: number, reps: string) => void;
  removeFromDraft: (id: string) => void;
  updateDraftWeight: (id: string, weight: number) => void;
  updateDraftSets: (id: string, sets: number) => void;
  updateDraftReps: (id: string, reps: string) => void;
  clearDraft: () => void;

  // Configuration Actions
  setSelectedDay: (day: string) => void;
  setRestTimer: (seconds: number) => void;

  // Workout Actions
  startWorkout: () => void;
  finishWorkout: (duration: number) => void;
  cancelWorkout: () => void;

  // Set-level actions
  completeSet: (weight: number, reps: number) => void; // save current set & advance
  nextExercise: () => void; // force-advance to next exercise

  updateRoutineWhileExercising: () => void;
}

// ─── Store Implementation ────────────────────────────────────────────────────

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      draftExercises: [],
      activeSession: null,
      history: [],
      selectedDay: null,
      routineConfiguration: { restTimerSeconds: 90 },

      // ── Draft ──

      addToDraft: (exerciseId, name, sets, reps) =>
        set((state) => ({
          draftExercises: [
            ...state.draftExercises,
            {
              id: crypto.randomUUID(),
              exerciseId,
              name,
              sets,
              reps,
              weight: 0,
            },
          ],
        })),

      removeFromDraft: (id) =>
        set((state) => ({
          draftExercises: state.draftExercises.filter((ex) => ex.id !== id),
        })),

      updateDraftWeight: (id, weight) =>
        set((state) => ({
          draftExercises: state.draftExercises.map((ex) => (ex.id === id ? { ...ex, weight } : ex)),
        })),

      updateDraftSets: (id, sets) =>
        set((state) => ({
          draftExercises: state.draftExercises.map((ex) =>
            ex.id === id ? { ...ex, sets: Math.max(1, sets) } : ex,
          ),
        })),

      updateDraftReps: (id, reps) =>
        set((state) => ({
          draftExercises: state.draftExercises.map((ex) => (ex.id === id ? { ...ex, reps } : ex)),
        })),

      clearDraft: () => set({ draftExercises: [] }),

      // ── Configuration ──

      setSelectedDay: (day) => set({ selectedDay: day }),

      setRestTimer: (seconds) =>
        set({
          routineConfiguration: { restTimerSeconds: seconds },
        }),

      // ── Workout ──

      startWorkout: () => {
        const { draftExercises } = get();
        if (draftExercises.length === 0) return;

        const sessionExercises: ActiveExercise[] = draftExercises.map((draft) => {
          // Create empty set slots pre-filled with the planned weight
          const setsData: SetData[] = Array.from({ length: draft.sets }, (_, i) => ({
            setNumber: i + 1,
            weight: draft.weight,
            reps: 0,
            completed: false,
          }));

          return {
            id: draft.id,
            exerciseId: draft.exerciseId,
            name: draft.name,
            totalSets: draft.sets,
            currentSetIndex: 0,
            setsData,
            isCompleted: false,
          };
        });

        set({
          activeSession: {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            durationSeconds: 0,
            exercises: sessionExercises,
            status: 'active',
            currentExerciseIndex: 0,
          },
        });
      },

      /**
       * Completes the CURRENT SET of the current exercise.
       * - If more sets remain → advances currentSetIndex (component triggers rest timer)
       * - If it was the last set → marks exercise as completed (component decides what to do)
       */
      completeSet: (weight, reps) =>
        set((state) => {
          if (!state.activeSession) return state;

          const exercises = state.activeSession.exercises.map((ex) => ({
            ...ex,
            setsData: [...ex.setsData],
          }));
          const exIdx = state.activeSession.currentExerciseIndex;
          const exercise = exercises[exIdx];
          if (!exercise) return state;

          const setIdx = exercise.currentSetIndex;
          exercise.setsData[setIdx] = {
            ...exercise.setsData[setIdx],
            weight,
            reps,
            completed: true,
          };

          const isLastSet = setIdx >= exercise.totalSets - 1;

          if (isLastSet) {
            // All sets done → mark exercise completed
            exercise.isCompleted = true;
          } else {
            // Move to next set
            exercise.currentSetIndex = setIdx + 1;
          }

          return { activeSession: { ...state.activeSession, exercises } };
        }),

      /**
       * Advances to the next exercise (called after the last set's rest timer).
       */
      nextExercise: () =>
        set((state) => {
          if (!state.activeSession) return state;

          const exercises = state.activeSession.exercises.map((ex) => ({
            ...ex,
            setsData: [...ex.setsData],
          }));
          const idx = state.activeSession.currentExerciseIndex;

          // Ensure current is marked completed
          if (exercises[idx] && !exercises[idx].isCompleted) {
            exercises[idx].isCompleted = true;
          }

          return {
            activeSession: {
              ...state.activeSession,
              exercises,
              currentExerciseIndex: idx + 1,
            },
          };
        }),

      finishWorkout: (duration) => {
        const { activeSession, history } = get();
        if (!activeSession) return;

        const completed: WorkoutSession = {
          ...activeSession,
          durationSeconds: duration,
          status: 'completed',
        };

        set({
          history: [completed, ...history],
          activeSession: null,
          draftExercises: [],
        });
      },

      cancelWorkout: () => set({ activeSession: null }),

      updateRoutineWhileExercising: () => {
        const { activeSession, draftExercises } = get();
        if (!activeSession || draftExercises.length === 0) return;

        const completedMap = new Map(
          activeSession.exercises.filter((ex) => ex.isCompleted).map((ex) => [ex.exerciseId, ex]),
        );

        const updatedExercises: ActiveExercise[] = draftExercises.map((draft) => {
          const existing = completedMap.get(draft.exerciseId);
          if (existing) return existing;

          const setsData: SetData[] = Array.from({ length: draft.sets }, (_, i) => ({
            setNumber: i + 1,
            weight: draft.weight,
            reps: 0,
            completed: false,
          }));

          return {
            id: draft.id,
            exerciseId: draft.exerciseId,
            name: draft.name,
            totalSets: draft.sets,
            currentSetIndex: 0,
            setsData,
            isCompleted: false,
          };
        });

        const clampedIndex = Math.min(
          activeSession.currentExerciseIndex,
          updatedExercises.length - 1,
        );

        set({
          activeSession: {
            ...activeSession,
            exercises: updatedExercises,
            currentExerciseIndex: Math.max(0, clampedIndex),
          },
        });
      },
    }),
    {
      name: 'pixel-gym-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
