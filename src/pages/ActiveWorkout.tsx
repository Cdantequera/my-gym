import { useState, useEffect, useCallback, useRef } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useNavigate } from 'react-router-dom';
import {
  Dumbbell,
  Clock,
  Timer,
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Save,
  Trophy,
  X,
  Calendar,
  CircleDot,
  CheckCircle2,
  SkipForward,
} from 'lucide-react';

const REST_OPTIONS = [
  { label: '1:00', seconds: 60 },
  { label: '1:30', seconds: 90 },
  { label: '2:00', seconds: 120 },
] as const;

function CountdownRing({ remaining, total }: { remaining: number; total: number }) {
  const size = 220;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = remaining / total;
  const dashOffset = circumference * (1 - progress);

  return (
    <svg width={size} height={size} className="countdown-ring">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="var(--color-surface-hover)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="var(--color-primary)"
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        style={{ filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.4))' }}
      />
    </svg>
  );
}

/** Sub-component that owns its own weight/reps state.
 *  Remounted via key when exercise or set changes so useState
 *  initializers naturally "pre-fill" with planned values. */
function SetInputForm({
  plannedWeight,
  onSubmit,
  buttonLabel,
}: {
  plannedWeight: number;
  onSubmit: (weight: number, reps: number) => void;
  buttonLabel: string;
}) {
  const [weight, setWeight] = useState(plannedWeight);
  const [reps, setReps] = useState('');

  const handleSubmit = () => {
    onSubmit(weight, Number(reps) || 0);
  };

  return (
    <>
      {/* Weight & Reps inputs */}
      <div
        className="grid grid-cols-2 gap-4 mb-6 animate-fade-in-up"
        style={{ animationDelay: '150ms' }}
      >
        <div className="flex flex-col gap-2">
          <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
            Peso (KG)
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={weight || ''}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="bg-slate-900 border-2 border-slate-700 text-white text-3xl font-bold text-center py-4 rounded-2xl focus:border-[var(--color-primary)] focus:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
            Repeticiones
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            placeholder="0"
            className="bg-slate-900 border-2 border-slate-700 text-white text-3xl font-bold text-center py-4 rounded-2xl focus:border-[var(--color-primary)] focus:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] outline-none"
          />
        </div>
      </div>

      {/* CTA */}
      <button
        id="btn-finish-set"
        onClick={handleSubmit}
        className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white py-5 rounded-2xl font-bold text-lg shadow-[0_0_30px_-5px_rgba(239,68,68,0.5)] flex justify-center items-center gap-2 active:scale-[0.97] animate-glow-pulse animate-fade-in-up"
        style={{ animationDelay: '200ms' }}
      >
        <Check size={24} />
        {buttonLabel}
      </button>
    </>
  );
}

export default function ActiveWorkout() {
  const navigate = useNavigate();
  const {
    activeSession,
    selectedDay,
    routineConfiguration,
    cancelWorkout,
    finishWorkout,
    nextExercise,
    completeSet,
    setRestTimer,
  } = useWorkoutStore();

  const [elapsed, setElapsed] = useState(0);

  const [isResting, setIsResting] = useState(false);
  const [restRemaining, setRestRemaining] = useState(0);
  const [restStarted, setRestStarted] = useState(false);
  const [restTotal, setRestTotal] = useState(0);
  // Track whether the rest is between sets (of same exercise) or between exercises
  const [restType, setRestType] = useState<'set' | 'exercise'>('set');

  const [showList, setShowList] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  // ── Elapsed timer ──
  useEffect(() => {
    if (!activeSession) return;
    const start = new Date(activeSession.date).getTime();
    const int = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(int);
  }, [activeSession]);

  // ── handleRestDone ──
  const handleRestDone = useCallback(() => {
    if (!activeSession) return;
    setIsResting(false);
    setRestStarted(false);

    if (restType === 'exercise') {
      const isLast = activeSession.currentExerciseIndex === activeSession.exercises.length - 1;
      if (isLast) {
        nextExercise();
        setShowCompletion(true);
      } else {
        nextExercise();
      }
    }
  }, [activeSession, restType, nextExercise]);

  // ── Keep a ref to handleRestDone for the interval callback ──
  const handleRestDoneRef = useRef(handleRestDone);
  useEffect(() => {
    handleRestDoneRef.current = handleRestDone;
  }, [handleRestDone]);

  // ── Derive current exercise/set indexes ──
  const currentExerciseIdx = activeSession?.currentExerciseIndex ?? 0;
  const currentSetIdx = activeSession?.exercises[currentExerciseIdx]?.currentSetIndex ?? 0;
  const plannedWeight =
    activeSession?.exercises[currentExerciseIdx]?.setsData[currentSetIdx]?.weight ?? 0;

  // ── Rest countdown ──
  useEffect(() => {
    if (!isResting || !restStarted || restRemaining <= 0) return;
    const int = setInterval(() => {
      setRestRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(int);
          queueMicrotask(() => handleRestDoneRef.current());
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(int);
  }, [isResting, restStarted, restRemaining]);

  const handleFinishSet = (weight: number, reps: number) => {
    if (!activeSession) return;
    const exercise = activeSession.exercises[activeSession.currentExerciseIndex];
    if (!exercise) return;

    const isLastSet = exercise.currentSetIndex >= exercise.totalSets - 1;

    // Save the set data and advance
    completeSet(weight, reps);

    // Flash checkmark
    setShowCheck(true);
    setTimeout(() => {
      setShowCheck(false);

      // Trigger rest timer
      const defaultRest = routineConfiguration.restTimerSeconds;
      setRestType(isLastSet ? 'exercise' : 'set');
      setIsResting(true);
      setRestStarted(false);
      setRestRemaining(defaultRest);
      setRestTotal(defaultRest);
    }, 500);
  };

  const handleStartRest = (seconds: number) => {
    setRestTimer(seconds);
    setRestRemaining(seconds);
    setRestTotal(seconds);
    setRestStarted(true);
  };

  const handleSaveWorkout = () => {
    finishWorkout(elapsed);
    navigate('/history');
  };

  const handleCancel = () => {
    if (confirm('¿Cancelar entrenamiento?')) {
      cancelWorkout();
      navigate('/');
    }
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)
      .toString()
      .padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  // ── Empty state ──
  if (!activeSession) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center h-full animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-hover)] flex items-center justify-center mb-6 animate-scale-in">
          <Dumbbell size={36} className="text-slate-600" />
        </div>
        <h2 className="text-white font-bold text-xl mb-2">Ningún entrenamiento en curso</h2>
        <p className="text-slate-500 mb-6">Arma tu rutina desde el inicio y comienza a entrenar</p>
        <button
          onClick={() => navigate('/')}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3 rounded-2xl text-white font-bold"
        >
          Ir al Inicio
        </button>
      </div>
    );
  }

  const { currentExerciseIndex, exercises } = activeSession;

  // ── Completion Screen ──
  if (showCompletion || currentExerciseIndex >= exercises.length) {
    const totalSetsCompleted = exercises.reduce(
      (sum, ex) => sum + ex.setsData.filter((s) => s.completed).length,
      0,
    );
    const totalWeight = exercises.reduce(
      (sum, ex) =>
        sum + ex.setsData.reduce((s, set) => s + (set.completed ? set.weight * set.reps : 0), 0),
      0,
    );

    return (
      <div className="flex flex-col items-center justify-center h-full p-6">
        <div className="animate-scale-in mb-2">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-[0_0_60px_-10px_rgba(34,197,94,0.5)]">
            <Trophy size={52} className="text-white animate-bounce-subtle" />
          </div>
        </div>
        <div className="animate-check-pop mb-4">
          <CheckCircle2 size={32} className="text-green-400" />
        </div>

        <h2
          className="text-3xl font-bold text-white mb-2 text-center animate-fade-in-up"
          style={{ animationDelay: '200ms' }}
        >
          ¡Entrenamiento Completo!
        </h2>
        <p
          className="text-slate-400 mb-8 text-center animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          {selectedDay ? `Rutina de ${selectedDay}` : 'Gran trabajo hoy'}
        </p>

        {/* Summary Stats */}
        <div className="w-full max-w-sm grid grid-cols-3 gap-3 mb-8 stagger-children">
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 text-center">
            <span className="text-2xl font-bold text-white font-mono">{totalSetsCompleted}</span>
            <p className="text-xs text-slate-500 mt-1">Series</p>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 text-center">
            <span className="text-2xl font-bold text-white font-mono">{formatTime(elapsed)}</span>
            <p className="text-xs text-slate-500 mt-1">Duración</p>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 text-center">
            <span className="text-2xl font-bold text-white font-mono">{totalWeight}</span>
            <p className="text-xs text-slate-500 mt-1">KG Total</p>
          </div>
        </div>

        {/* Exercise Breakdown with sets */}
        <div className="w-full max-w-sm bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 mb-8 space-y-4 stagger-children max-h-[40vh] overflow-y-auto">
          {exercises.map((ex) => (
            <div key={ex.id}>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={14} className="text-green-500 shrink-0 animate-check-pop" />
                <span className="text-sm font-medium text-white">{ex.name}</span>
              </div>
              <div className="ml-6 space-y-1">
                {ex.setsData
                  .filter((s) => s.completed)
                  .map((s) => (
                    <div key={s.setNumber} className="flex justify-between text-xs">
                      <span className="text-slate-500">Serie {s.setNumber}</span>
                      <span className="text-[var(--color-primary)] font-bold font-mono">
                        {s.weight}
                        <span className="text-slate-600 font-sans">kg</span> × {s.reps}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <button
          id="btn-save-workout"
          onClick={handleSaveWorkout}
          className="w-full max-w-sm bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-5 rounded-2xl font-bold text-xl shadow-[0_0_40px_-10px_rgba(34,197,94,0.5)] flex justify-center items-center gap-3 active:scale-[0.98] animate-fade-in-up"
          style={{ animationDelay: '500ms' }}
        >
          <Save size={24} />
          Guardar Entrenamiento
        </button>
      </div>
    );
  }

  const currentExercise = exercises[currentExerciseIndex];
  const currentSetIndex = currentExercise.currentSetIndex;

  // Calculate total sets done across all exercises for overall progress
  const totalSetsInWorkout = exercises.reduce((s, ex) => s + ex.totalSets, 0);
  const totalSetsDone = exercises.reduce(
    (s, ex) => s + ex.setsData.filter((sd) => sd.completed).length,
    0,
  );
  const overallProgress = (totalSetsDone / totalSetsInWorkout) * 100;

  return (
    <div className="flex flex-col h-full relative pb-20">
      {/* ── Checkmark flash ── */}
      {showCheck && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[var(--color-background)]/80 animate-overlay-in">
          <div className="animate-check-pop">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-[0_0_80px_-10px_rgba(34,197,94,0.6)]">
              <Check size={56} className="text-white" strokeWidth={3} />
            </div>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <header className="py-4 border-b border-[var(--color-surface-hover)] mb-5 animate-fade-in-down">
        <div className="flex justify-between items-center mb-3">
          {selectedDay ? (
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[var(--color-primary)]" />
              <span className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wider">
                {selectedDay}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Dumbbell size={16} className="text-[var(--color-primary)]" />
              <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                Entrenamiento
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 text-slate-300 font-mono text-sm bg-[var(--color-surface)] px-3 py-1.5 rounded-full border border-[var(--color-surface-hover)]">
            <Clock size={14} className="text-[var(--color-primary)]" />
            {formatTime(elapsed)}
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="w-full h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--color-primary)] to-rose-400 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-slate-500 font-medium">
            Ejercicio <span className="text-white font-bold">{currentExerciseIndex + 1}</span> de{' '}
            <span className="text-white font-bold">{exercises.length}</span>
            <span className="text-slate-600 mx-1.5">·</span>
            Serie <span className="text-white font-bold">{currentSetIndex + 1}</span> de{' '}
            <span className="text-white font-bold">{currentExercise.totalSets}</span>
          </span>
          <span className="text-xs text-slate-500 font-mono">{Math.round(overallProgress)}%</span>
        </div>
      </header>

      {/* ── Exercise List (collapsible) ── */}
      <button
        onClick={() => setShowList(!showList)}
        className="flex items-center justify-between w-full bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl px-4 py-3 mb-4 hover:border-slate-500"
      >
        <span className="text-sm text-slate-400 font-medium">
          Ver lista de ejercicios
          <span className="ml-2 text-xs text-slate-600">
            ({exercises.filter((e) => e.isCompleted).length}/{exercises.length})
          </span>
        </span>
        {showList ? (
          <ChevronUp size={18} className="text-slate-500" />
        ) : (
          <ChevronDown size={18} className="text-slate-500" />
        )}
      </button>

      {showList && (
        <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-3 mb-4 space-y-1 animate-slide-down stagger-children">
          {exercises.map((ex, idx) => {
            const isCurrent = idx === currentExerciseIndex;
            const isDone = ex.isCompleted;
            const completedSets = ex.setsData.filter((s) => s.completed).length;
            return (
              <div
                key={ex.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${
                  isCurrent
                    ? 'bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30'
                    : isDone
                      ? 'opacity-50'
                      : ''
                }`}
              >
                {isDone ? (
                  <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                ) : isCurrent ? (
                  <CircleDot
                    size={18}
                    className="text-[var(--color-primary)] shrink-0 animate-pulse"
                  />
                ) : (
                  <div className="w-[18px] h-[18px] rounded-full border-2 border-slate-600 shrink-0" />
                )}
                <span
                  className={`text-sm font-medium flex-1 ${isCurrent ? 'text-white' : isDone ? 'text-slate-500 line-through' : 'text-slate-400'}`}
                >
                  {ex.name}
                </span>
                <span className="text-xs font-mono text-slate-600">
                  {completedSets}/{ex.totalSets}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Main Exercise Card ── */}
      <div className="flex-1 flex flex-col" key={`${currentExerciseIndex}-${currentSetIndex}`}>
        <div className="bg-[var(--color-surface)] w-full rounded-3xl p-7 border border-[var(--color-surface-hover)] shadow-2xl flex flex-col relative overflow-hidden animate-fade-in-up">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Badges */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-xs font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2.5 py-1 rounded-full animate-scale-in">
              #{currentExerciseIndex + 1}
            </span>
            <span className="text-xs font-bold text-white bg-slate-700 px-2.5 py-1 rounded-full">
              Serie {currentSetIndex + 1} de {currentExercise.totalSets}
            </span>
            {selectedDay && (
              <span className="text-xs text-slate-500 bg-slate-800 px-2.5 py-1 rounded-full">
                {selectedDay}
              </span>
            )}
          </div>

          <h2
            className="text-2xl font-bold text-white mb-2 capitalize leading-tight animate-fade-in"
            style={{ animationDelay: '80ms' }}
          >
            {currentExercise.name}
          </h2>

          {/* Set dots — visual indicator of completed sets */}
          <div
            className="flex items-center gap-1.5 mb-6 animate-fade-in"
            style={{ animationDelay: '120ms' }}
          >
            {currentExercise.setsData.map((s, i) => (
              <div
                key={s.setNumber}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s.completed
                    ? 'bg-green-500 w-8'
                    : i === currentSetIndex
                      ? 'bg-[var(--color-primary)] w-8 animate-pulse'
                      : 'bg-slate-700 w-4'
                }`}
              />
            ))}
          </div>

          {/* Previous sets summary (if any completed) */}
          {currentSetIndex > 0 && (
            <div className="bg-slate-900/60 rounded-xl p-3 mb-4 space-y-1 animate-fade-in">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">
                Series anteriores
              </p>
              {currentExercise.setsData
                .filter((s) => s.completed)
                .map((s) => (
                  <div key={s.setNumber} className="flex justify-between text-xs">
                    <span className="text-slate-500">Serie {s.setNumber}</span>
                    <span className="text-slate-300 font-mono">
                      {s.weight}kg × {s.reps}
                    </span>
                  </div>
                ))}
            </div>
          )}

          <SetInputForm
            key={`${currentExerciseIndex}-${currentSetIndex}`}
            plannedWeight={plannedWeight}
            onSubmit={handleFinishSet}
            buttonLabel={
              currentSetIndex < currentExercise.totalSets - 1
                ? `Completar Serie ${currentSetIndex + 1}`
                : currentExerciseIndex === exercises.length - 1
                  ? 'Finalizar Último Ejercicio'
                  : 'Última Serie → Siguiente Ejercicio'
            }
          />
        </div>
      </div>

      {/* Cancel */}
      <div className="mt-auto pt-5 text-center">
        <button
          onClick={handleCancel}
          className="text-slate-600 font-medium hover:text-red-400 text-sm flex items-center gap-1.5 mx-auto"
        >
          <X size={14} /> Cancelar Entrenamiento
        </button>
      </div>

      {/* ── REST TIMER OVERLAY ── */}
      {isResting && (
        <div className="fixed inset-0 bg-[var(--color-background)]/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 animate-overlay-in">
          {!restStarted ? (
            <div className="flex flex-col items-center animate-fade-in-up">
              <Timer size={44} className="text-[var(--color-primary)] mb-5 animate-pulse" />
              <h2 className="text-2xl font-bold text-white mb-1">
                {restType === 'set' ? 'Descanso entre series' : 'Descanso entre ejercicios'}
              </h2>
              <p className="text-slate-400 mb-10 text-center text-sm max-w-xs">
                {restType === 'set'
                  ? `Prepárate para la serie ${currentSetIndex + 1} de ${currentExercise.totalSets}`
                  : 'Toma aire antes del siguiente ejercicio'}
              </p>

              <div className="w-full max-w-sm mb-8">
                <div className="grid grid-cols-3 gap-3 stagger-children">
                  {REST_OPTIONS.map((opt) => {
                    const isSelected = routineConfiguration.restTimerSeconds === opt.seconds;
                    return (
                      <button
                        key={opt.seconds}
                        onClick={() => handleStartRest(opt.seconds)}
                        className={`py-5 rounded-2xl font-bold text-lg active:scale-95 ${
                          isSelected
                            ? 'bg-[var(--color-primary)] text-white shadow-[0_0_25px_-5px_rgba(239,68,68,0.5)] animate-glow-pulse'
                            : 'bg-[var(--color-surface)] border border-[var(--color-surface-hover)] text-slate-300 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleRestDone}
                className="w-full max-w-sm bg-white/10 hover:bg-white/15 text-white/70 hover:text-white py-4 rounded-2xl font-bold text-lg flex justify-center items-center gap-2 active:scale-[0.98] border border-white/10"
              >
                <SkipForward size={20} />
                Sin Descanso
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center animate-scale-in">
              <div className="relative mb-8">
                <CountdownRing remaining={restRemaining} total={restTotal} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    key={restRemaining}
                    className="timer-display text-7xl font-bold text-white animate-countdown-tick"
                  >
                    {Math.floor(restRemaining / 60)}:
                    {(restRemaining % 60).toString().padStart(2, '0')}
                  </div>
                  <span className="text-xs text-slate-500 mt-2 uppercase tracking-wider font-semibold">
                    {restType === 'set' ? 'Entre series' : 'Entre ejercicios'}
                  </span>
                </div>
              </div>

              {/* Next preview */}
              {restType === 'exercise' && currentExerciseIndex < exercises.length - 1 && (
                <div
                  className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl px-5 py-3 mb-8 flex items-center gap-3 animate-fade-in-up"
                  style={{ animationDelay: '200ms' }}
                >
                  <span className="text-xs text-slate-500 uppercase tracking-wider">
                    Siguiente:
                  </span>
                  <span className="text-sm font-medium text-white">
                    {exercises[currentExerciseIndex + 1]?.name}
                  </span>
                </div>
              )}

              <button
                onClick={handleRestDone}
                className="w-full max-w-sm bg-white hover:bg-slate-200 text-slate-900 py-4 rounded-2xl font-bold text-lg flex justify-center items-center gap-2 active:scale-[0.98]"
              >
                Saltar Descanso <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
