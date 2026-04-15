import { useState, useMemo } from 'react';
import { useWorkoutStore, type WorkoutSession } from '../store/useWorkoutStore';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
} from 'date-fns';
import { es } from 'date-fns/locale';
import { Dumbbell, Clock, ChevronLeft, ChevronRight, CalendarDays, Flame, X } from 'lucide-react';

const DAY_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export default function History() {
  const { history } = useWorkoutStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutSession | null>(null);

  // ── Build a date → workouts lookup map ──
  const workoutsByDate = useMemo(() => {
    const map = new Map<string, WorkoutSession[]>();
    for (const w of history) {
      const key = format(new Date(w.date), 'yyyy-MM-dd');
      const existing = map.get(key) || [];
      existing.push(w);
      map.set(key, existing);
    }
    return map;
  }, [history]);

  // ── Calendar grid days ──
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentMonth]);

  // ── Stats for the month ──
  const monthStats = useMemo(() => {
    let workouts = 0;
    let totalSeconds = 0;
    let totalExercises = 0;

    for (const [dateKey, sessions] of workoutsByDate) {
      const d = new Date(dateKey);
      if (isSameMonth(d, currentMonth)) {
        workouts += sessions.length;
        for (const s of sessions) {
          totalSeconds += s.durationSeconds;
          totalExercises += s.exercises.length;
        }
      }
    }

    return { workouts, totalMinutes: Math.floor(totalSeconds / 60), totalExercises };
  }, [workoutsByDate, currentMonth]);

  const handleDayClick = (day: Date) => {
    const key = format(day, 'yyyy-MM-dd');
    const sessions = workoutsByDate.get(key);
    if (sessions && sessions.length > 0) {
      setSelectedWorkout(sessions[0]);
    }
  };

  return (
    <div className="flex flex-col gap-5 py-6 pb-24 h-full animate-fade-in">
      {/* ── Header ── */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Historial</h1>
        <p className="text-slate-400 text-sm">Tu progreso de entrenamiento</p>
      </header>

      {/* ── Month Stats ── */}
      {monthStats.workouts > 0 && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Flame size={14} className="text-[var(--color-primary)]" />
            </div>
            <span className="text-xl font-bold text-white font-mono">{monthStats.workouts}</span>
            <p className="text-[10px] text-slate-500 mt-0.5">Sesiones</p>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock size={14} className="text-[var(--color-primary)]" />
            </div>
            <span className="text-xl font-bold text-white font-mono">
              {monthStats.totalMinutes}m
            </span>
            <p className="text-[10px] text-slate-500 mt-0.5">Minutos</p>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Dumbbell size={14} className="text-[var(--color-primary)]" />
            </div>
            <span className="text-xl font-bold text-white font-mono">
              {monthStats.totalExercises}
            </span>
            <p className="text-[10px] text-slate-500 mt-0.5">Ejercicios</p>
          </div>
        </div>
      )}

      {/* ── Calendar ── */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-3xl p-5">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => setCurrentMonth((prev) => subMonths(prev, 1))}
            className="w-9 h-9 rounded-xl bg-[var(--color-background)] border border-[var(--color-surface-hover)] flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-lg font-bold text-white capitalize">
            {format(currentMonth, 'MMMM yyyy', { locale: es })}
          </h2>
          <button
            onClick={() => setCurrentMonth((prev) => addMonths(prev, 1))}
            className="w-9 h-9 rounded-xl bg-[var(--color-background)] border border-[var(--color-surface-hover)] flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAY_LABELS.map((label) => (
            <div
              key={label}
              className="text-center text-[10px] font-semibold text-slate-500 uppercase tracking-wider py-1"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Day Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day) => {
            const key = format(day, 'yyyy-MM-dd');
            const sessions = workoutsByDate.get(key);
            const hasWorkout = sessions && sessions.length > 0;
            const inMonth = isSameMonth(day, currentMonth);
            const today = isToday(day);
            const isSelected = selectedWorkout && isSameDay(new Date(selectedWorkout.date), day);

            return (
              <button
                key={key}
                onClick={() => handleDayClick(day)}
                disabled={!inMonth}
                className={`
                  relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all
                  ${!inMonth ? 'text-slate-700 cursor-default' : 'hover:bg-slate-700/50 cursor-pointer'}
                  ${today && !isSelected ? 'ring-1 ring-[var(--color-primary)]/40' : ''}
                  ${
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white shadow-[0_0_20px_-5px_rgba(239,68,68,0.5)]'
                      : hasWorkout && inMonth
                        ? 'text-white'
                        : inMonth
                          ? 'text-slate-400'
                          : ''
                  }
                `}
              >
                <span
                  className={`${today && !isSelected ? 'text-[var(--color-primary)] font-bold' : ''}`}
                >
                  {format(day, 'd')}
                </span>
                {/* Workout dot indicator */}
                {hasWorkout && inMonth && !isSelected && (
                  <div className="absolute bottom-1 flex gap-0.5">
                    {sessions.slice(0, 3).map((_, i) => (
                      <div key={i} className="w-1 h-1 rounded-full bg-[var(--color-primary)]" />
                    ))}
                  </div>
                )}
                {hasWorkout && isSelected && (
                  <div className="absolute bottom-1 flex gap-0.5">
                    {sessions.slice(0, 3).map((_, i) => (
                      <div key={i} className="w-1 h-1 rounded-full bg-white/70" />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Selected Workout Detail ── */}
      {selectedWorkout && (
        <div className="bg-[var(--color-surface)] rounded-3xl border border-[var(--color-surface-hover)] overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="p-5 border-b border-[var(--color-surface-hover)] flex justify-between items-start">
            <div>
              <h3 className="font-bold text-white text-lg capitalize">
                {format(new Date(selectedWorkout.date), 'eeee, d MMMM', { locale: es })}
              </h3>
              <div className="flex gap-4 mt-2 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-[var(--color-primary)]" />
                  {Math.floor(selectedWorkout.durationSeconds / 60)} min{' '}
                  {selectedWorkout.durationSeconds % 60}s
                </span>
                <span className="flex items-center gap-1.5">
                  <Dumbbell size={14} className="text-[var(--color-primary)]" />
                  {selectedWorkout.exercises.length} ejercicios
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedWorkout(null)}
              className="text-slate-600 hover:text-slate-400 transition-colors p-1"
            >
              <X size={18} />
            </button>
          </div>

          {/* Exercise list with sets */}
          <div className="p-5 space-y-4">
            {selectedWorkout.exercises.map((ex, idx) => (
              <div
                key={ex.id}
                className="bg-[var(--color-background)] rounded-xl border border-[var(--color-surface-hover)] overflow-hidden"
              >
                <div className="px-4 py-3 flex items-center gap-2 border-b border-[var(--color-surface-hover)]">
                  <span className="text-xs text-slate-600 font-mono w-5">{idx + 1}.</span>
                  <span className="font-medium text-slate-200 text-sm">{ex.name}</span>
                  <span className="ml-auto text-xs text-slate-500 font-mono">
                    {ex.setsData.filter((s) => s.completed).length}/{ex.totalSets} series
                  </span>
                </div>
                <div className="px-4 py-2 space-y-1">
                  {ex.setsData
                    .filter((s) => s.completed)
                    .map((s) => (
                      <div
                        key={s.setNumber}
                        className="flex justify-between items-center text-xs py-1"
                      >
                        <span className="text-slate-500">Serie {s.setNumber}</span>
                        <span className="text-[var(--color-primary)] font-bold font-mono">
                          {s.weight}
                          <span className="text-slate-600 font-sans mx-0.5">kg</span> × {s.reps}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Empty State (no workouts at all) ── */}
      {history.length === 0 && (
        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 py-8">
          <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-hover)] flex items-center justify-center">
            <CalendarDays size={36} className="text-slate-700" />
          </div>
          <div>
            <p className="text-slate-400 text-lg font-medium">Sin entrenamientos aún</p>
            <p className="text-slate-600 text-sm mt-1 max-w-xs">
              Los días que entrenes aparecerán marcados aquí en el calendario
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
