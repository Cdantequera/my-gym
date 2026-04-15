import { EXERCISE_MAP, EXERCISE_LIBRARY, GRUPOS_MUSCULARES } from '../../exercises-data';
import { useState } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Layers, Repeat } from 'lucide-react';

export default function Library() {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  const { addToDraft } = useWorkoutStore();
  const navigate = useNavigate();

  // Filter exercises
  let displayedExercises = Object.values(EXERCISE_MAP);
  if (search) {
    displayedExercises = displayedExercises.filter((ex) =>
      ex.nombre.toLowerCase().includes(search.toLowerCase()),
    );
  } else if (selectedGroup) {
    displayedExercises = EXERCISE_LIBRARY[selectedGroup] || [];
  }

  const handleAdd = (ex: (typeof displayedExercises)[number]) => {
    // Pass default sets and reps from the exercise library data
    addToDraft(ex.id, ex.nombre, ex.seriesRecomendadas, ex.repRecomendadas);
    navigate('/');
  };

  return (
    <div className="flex flex-col gap-6 py-6 pb-24 h-full animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Biblioteca</h1>
        <p className="text-slate-400">Añade ejercicios a tu rutina de hoy</p>
      </header>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
        <input
          type="text"
          placeholder="Buscar ejercicio..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[var(--color-surface)] border border-[var(--color-surface-hover)] rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors"
        />
      </div>

      {/* Category Pills */}
      {!search && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedGroup(null)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${
              selectedGroup === null
                ? 'bg-[var(--color-primary)] text-white'
                : 'bg-[var(--color-surface)] text-slate-400 hover:text-white'
            }`}
          >
            Todos
          </button>
          {GRUPOS_MUSCULARES.map((grupo) => (
            <button
              key={grupo.key}
              onClick={() => setSelectedGroup(grupo.key)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${
                selectedGroup === grupo.key
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'bg-[var(--color-surface)] text-slate-400 hover:text-white'
              }`}
            >
              {grupo.label}
            </button>
          ))}
        </div>
      )}

      {/* List */}
      <div className="flex-1 space-y-3 mt-2">
        {displayedExercises.map((ex) => (
          <div
            key={ex.id}
            className="bg-[var(--color-surface)] p-4 rounded-2xl border border-[var(--color-surface-hover)] flex justify-between items-center group"
          >
            <div>
              <h3 className="text-white font-medium group-hover:text-[var(--color-primary)] transition-colors">
                {ex.nombre}
              </h3>
              <p className="text-slate-400 text-sm mt-1 capitalize flex items-center gap-3">
                <span>{ex.grupo}</span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Layers size={12} />
                  {ex.seriesRecomendadas} series
                </span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Repeat size={12} />
                  {ex.repRecomendadas} reps
                </span>
              </p>
            </div>
            <button
              onClick={() => handleAdd(ex)}
              className="w-10 h-10 rounded-full bg-[var(--color-background)] border border-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors shrink-0"
            >
              <Plus size={20} />
            </button>
          </div>
        ))}
        {displayedExercises.length === 0 && (
          <div className="text-center py-10 text-slate-500">No se encontraron ejercicios.</div>
        )}
      </div>
    </div>
  );
}
