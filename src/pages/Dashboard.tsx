import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { Flame, Play, Dumbbell, Settings2, ChevronRight, Zap, Clock } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { activeSession, history, draftExercises, startWorkout } = useWorkoutStore();

  const hasDraft = draftExercises.length > 0;

  const handleStart = () => {
    if (activeSession) {
      navigate('/workout');
    } else {
      if (!hasDraft) return;
      startWorkout();
      navigate('/workout');
    }
  };

  return (
    <div className="flex flex-col gap-6 py-6 animate-fade-in relative pb-24">
      {/* ── Header ── */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">My Gym</h1>
          <p className="text-slate-400">Bienvenido a tu zona de entrenamiento</p>
        </div>
        <div className="bg-[var(--color-surface)] p-3 rounded-2xl border border-[var(--color-surface-hover)]">
          <Flame className="text-[var(--color-primary)]" size={28} />
        </div>
      </header>

      {/* ── Continue active session banner ── */}
      {activeSession && (
        <button
          onClick={() => navigate('/workout')}
          className="w-full relative overflow-hidden group bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white p-5 rounded-3xl shadow-[0_0_40px_-10px_rgba(239,68,68,0.4)] flex items-center justify-between transition-colors"
        >
          <div className="flex flex-col items-start z-10">
            <span className="text-xl font-bold">Continuar Entrenamiento</span>
            <span className="text-white/70 text-sm mt-0.5">
              {activeSession.exercises.length} ejercicios · en curso
            </span>
          </div>
          <Play
            size={36}
            className="text-white/90 group-hover:scale-110 transition-transform z-10"
          />
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        </button>
      )}

      {/* ── Primary CTA: Start Pre-loaded Routine ── */}
      <section className="flex flex-col gap-3">
        <button
          id="btn-start-routine"
          onClick={handleStart}
          disabled={!hasDraft && !activeSession}
          className={`w-full relative overflow-hidden group p-6 rounded-3xl flex items-center justify-between transition-all duration-300 ${
            hasDraft || activeSession
              ? 'bg-gradient-to-br from-[var(--color-primary)] to-rose-700 text-white shadow-[0_0_50px_-12px_rgba(239,68,68,0.5)] hover:shadow-[0_0_60px_-8px_rgba(239,68,68,0.6)] active:scale-[0.98]'
              : 'bg-[var(--color-surface)] text-slate-500 cursor-not-allowed border border-[var(--color-surface-hover)]'
          }`}
        >
          <div className="flex flex-col items-start z-10">
            <span className="text-2xl font-bold tracking-tight">Comenzar Rutina</span>
            <span className={`text-sm mt-1 ${hasDraft ? 'text-white/70' : 'text-slate-500'}`}>
              {hasDraft
                ? `${draftExercises.length} ejercicio${draftExercises.length > 1 ? 's' : ''} seleccionado${draftExercises.length > 1 ? 's' : ''}`
                : 'Sin ejercicios — arma tu rutina primero'}
            </span>
          </div>
          <div
            className={`z-10 flex items-center justify-center w-14 h-14 rounded-2xl transition-all ${
              hasDraft ? 'bg-white/20 group-hover:bg-white/30' : 'bg-slate-800'
            }`}
          >
            <Play size={28} className={hasDraft ? 'text-white' : 'text-slate-600'} />
          </div>

          {/* Glow orbs */}
          {hasDraft && (
            <>
              <div className="absolute -right-10 -top-10 w-36 h-36 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-rose-400/10 rounded-full blur-xl" />
            </>
          )}
        </button>

        {/* Draft exercise mini-preview */}
        {hasDraft && !activeSession && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide px-1 -mt-1">
            {draftExercises.slice(0, 5).map((draft) => (
              <span
                key={draft.id}
                className="whitespace-nowrap text-xs font-medium bg-[var(--color-surface)] text-slate-300 border border-[var(--color-surface-hover)] px-3 py-1.5 rounded-full flex items-center gap-1.5"
              >
                <Dumbbell size={12} className="text-[var(--color-primary)] shrink-0" />
                {draft.name}
                <span className="text-slate-500 font-mono">
                  {draft.sets}×{draft.reps}
                </span>
                {draft.weight > 0 && (
                  <span className="text-slate-500 font-mono">{draft.weight}kg</span>
                )}
              </span>
            ))}
            {draftExercises.length > 5 && (
              <span className="whitespace-nowrap text-xs font-medium text-slate-500 bg-[var(--color-surface)] border border-[var(--color-surface-hover)] px-3 py-1.5 rounded-full">
                +{draftExercises.length - 5} más
              </span>
            )}
          </div>
        )}
      </section>

      {/* ── Secondary CTA: Build / Edit Routine ── */}
      <button
        id="btn-edit-routine"
        onClick={() => navigate('/library')}
        className="w-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-surface-hover)] hover:border-slate-500 p-5 rounded-3xl flex items-center justify-between transition-all duration-200 group active:scale-[0.98]"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--color-background)] border border-[var(--color-surface-hover)] flex items-center justify-center group-hover:border-[var(--color-primary)]/40 transition-colors">
            <Settings2 size={22} className="text-[var(--color-primary)]" />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-white font-bold text-lg">
              {hasDraft ? 'Editar Rutina' : 'Armar Rutina Semanal'}
            </span>
            <span className="text-slate-400 text-sm">
              {hasDraft
                ? 'Agregar, quitar o cambiar pesos'
                : 'Selecciona ejercicios de la biblioteca'}
            </span>
          </div>
        </div>
        <ChevronRight
          size={20}
          className="text-slate-500 group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 transition-all"
        />
      </button>

      {/* ── Quick Stats ── */}
      {history.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <Zap size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total
              </span>
            </div>
            <span className="text-2xl font-bold text-white font-mono">{history.length}</span>
            <span className="text-xs text-slate-500">entrenamientos</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <Clock size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Último
              </span>
            </div>
            <span className="text-2xl font-bold text-white font-mono">
              {Math.floor(history[0].durationSeconds / 60)}m
            </span>
            <span className="text-xs text-slate-500 capitalize">
              {format(new Date(history[0].date), 'eeee', { locale: es })}
            </span>
          </div>
        </div>
      )}

      {/* ── Recent Activity ── */}
      <section>
        <h2 className="text-xl font-bold text-white mb-4">Actividad Reciente</h2>
        <div className="space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-500 bg-[var(--color-surface)] rounded-2xl border border-dashed border-[var(--color-surface-hover)]">
              <Dumbbell size={32} className="mx-auto mb-3 text-slate-700" />
              <p>Aún no has registrado entrenamientos.</p>
              <p className="text-sm mt-1 text-slate-600">¡Arma tu rutina y comienza hoy!</p>
            </div>
          ) : (
            history.slice(0, 3).map((workout) => (
              <div
                key={workout.id}
                className="flex items-center justify-between bg-[var(--color-surface)] p-4 rounded-2xl border border-[var(--color-surface-hover)] hover:border-slate-500 transition-colors"
              >
                <div>
                  <div className="text-white font-medium capitalize">
                    {format(new Date(workout.date), 'eeee, d MMM', { locale: es })}
                  </div>
                  <div className="text-slate-400 text-sm mt-1">
                    {workout.exercises.length} Ejercicios
                  </div>
                </div>
                <div className="text-slate-500 text-sm font-mono bg-slate-800 px-3 py-1 rounded-full">
                  {Math.floor(workout.durationSeconds / 60)}m
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
