import type { ExerciseLibraryItem } from './types';

type GroupDefaults = Pick<
  ExerciseLibraryItem,
  'tiempoEjecucion' | 'seriesRecomendadas' | 'repRecomendadas' | 'descansoEntre'
>;

const DEFAULTS: Record<string, GroupDefaults> = {
  pectorales: {
    tiempoEjecucion: 45,
    seriesRecomendadas: 3,
    repRecomendadas: '8-12',
    descansoEntre: 90,
  },
  dorsales: {
    tiempoEjecucion: 50,
    seriesRecomendadas: 3,
    repRecomendadas: '8-12',
    descansoEntre: 90,
  },
  hombros: {
    tiempoEjecucion: 40,
    seriesRecomendadas: 3,
    repRecomendadas: '10-15',
    descansoEntre: 75,
  },
  biceps: {
    tiempoEjecucion: 35,
    seriesRecomendadas: 3,
    repRecomendadas: '10-15',
    descansoEntre: 60,
  },
  triceps: {
    tiempoEjecucion: 35,
    seriesRecomendadas: 3,
    repRecomendadas: '10-15',
    descansoEntre: 60,
  },
  antebrazos: {
    tiempoEjecucion: 30,
    seriesRecomendadas: 3,
    repRecomendadas: '12-15',
    descansoEntre: 60,
  },
  piernas: {
    tiempoEjecucion: 60,
    seriesRecomendadas: 4,
    repRecomendadas: '8-12',
    descansoEntre: 120,
  },
  abdominales: {
    tiempoEjecucion: 45,
    seriesRecomendadas: 3,
    repRecomendadas: '15-20',
    descansoEntre: 60,
  },
};

function makeExercises(
  grupo: string,
  prefix: string,
  items: Array<{ id: string; nombre: string }>,
): ExerciseLibraryItem[] {
  const defaults = DEFAULTS[grupo];
  return items.map((item) => ({
    id: `${prefix}-${item.id}`,
    nombre: item.nombre,
    grupo,
    ...defaults,
  }));
}

export const EXERCISE_LIBRARY: Record<string, ExerciseLibraryItem[]> = {
  pectorales: makeExercises('pectorales', 'pec', [
    { id: '1', nombre: 'Press de banca' },
    { id: '2', nombre: 'Press con mancuernas' },
    { id: '3', nombre: 'Aperturas en banco plano' },
    { id: '4', nombre: 'Aperturas en polea' },
    { id: '5', nombre: 'Press inclinado' },
    { id: '6', nombre: 'Flexiones' },
    { id: '7', nombre: 'Fondos en paralelas' },
    { id: '8', nombre: 'Máquina pectoral convergente' },
  ]),

  dorsales: makeExercises('dorsales', 'dor', [
    { id: '1', nombre: 'Dominada / Tracción en barra' },
    { id: '2', nombre: 'Remo con barra' },
    { id: '3', nombre: 'Remo en máquina' },
    { id: '4', nombre: 'Remo sentado' },
    { id: '5', nombre: 'Remo con mancuernas' },
    { id: '6', nombre: 'Remo en polea baja' },
    { id: '7', nombre: 'Remo en palanca' },
    { id: '8', nombre: 'Remo en palanca a una mano' },
    { id: '9', nombre: 'Tracción en máquina' },
    { id: '10', nombre: 'Tracción en polea alta' },
    { id: '11', nombre: 'Tracción en polea baja' },
    { id: '12', nombre: 'Tracción en máquina sentado' },
    { id: '13', nombre: 'Extensiones de brazos rectos' },
    { id: '14', nombre: 'Peso muerto' },
    { id: '15', nombre: 'Peso muerto a una mano' },
  ]),

  hombros: makeExercises('hombros', 'hom', [
    { id: '1', nombre: 'Press de hombro' },
    { id: '2', nombre: 'Press de hombro con mancuernas' },
    { id: '3', nombre: 'Press de hombro en banco inclinado' },
    { id: '4', nombre: 'Elevaciones laterales' },
    { id: '5', nombre: 'Elevaciones frontal/clavicular' },
    { id: '6', nombre: 'Elevaciones posteriores' },
    { id: '7', nombre: 'Elevaciones en máquina' },
    { id: '8', nombre: 'Encogimientos de hombros' },
    { id: '9', nombre: 'Encogimientos con barra' },
    { id: '10', nombre: 'Press Arnold' },
  ]),

  biceps: makeExercises('biceps', 'bic', [
    { id: '1', nombre: 'Curl de bíceps' },
    { id: '2', nombre: 'Curl con barra' },
    { id: '3', nombre: 'Curl con mancuernas' },
    { id: '4', nombre: 'Curl en banco Scott' },
    { id: '5', nombre: 'Curl en máquina' },
    { id: '6', nombre: 'Curl en polea' },
    { id: '7', nombre: 'Curl concentrado' },
    { id: '8', nombre: 'Curl martillo' },
    { id: '9', nombre: 'Curl inverso' },
  ]),

  triceps: makeExercises('triceps', 'tri', [
    { id: '1', nombre: 'Fondos en paralelas' },
    { id: '2', nombre: 'Extensión de brazos en polea alta' },
    { id: '3', nombre: 'Extensión de brazos en polea baja' },
    { id: '4', nombre: 'Press francés / Skull crusher' },
    { id: '5', nombre: 'Extensión tríceps con barra' },
    { id: '6', nombre: 'Extensión tríceps con mancuernas' },
    { id: '7', nombre: 'Extensión tríceps en máquina' },
    { id: '8', nombre: 'Patada tríceps' },
    { id: '9', nombre: 'Extensión de brazos rectos' },
  ]),

  antebrazos: makeExercises('antebrazos', 'ant', [
    { id: '1', nombre: 'Curl de muñeca' },
    { id: '2', nombre: 'Extensión de muñeca' },
    { id: '3', nombre: 'Curl inverso' },
    { id: '4', nombre: 'Flexiones laterales con barra' },
    { id: '5', nombre: 'Rotación de muñeca' },
  ]),

  piernas: makeExercises('piernas', 'pie', [
    { id: '1', nombre: 'Sentadilla' },
    { id: '2', nombre: 'Sentadilla en máquina Smith' },
    { id: '3', nombre: 'Sentadilla búlgara' },
    { id: '4', nombre: 'Prensa de piernas' },
    { id: '5', nombre: 'Extensión de piernas en máquina' },
    { id: '6', nombre: 'Leg press horizontal' },
    { id: '7', nombre: 'Hack squat' },
    { id: '8', nombre: 'Peso muerto rumano' },
    { id: '9', nombre: 'Curl de piernas acostado' },
    { id: '10', nombre: 'Curl de piernas sentado' },
    { id: '11', nombre: 'Curl de piernas de pie' },
    { id: '12', nombre: 'Hip thrust' },
    { id: '13', nombre: 'Elevaciones de cadera' },
    { id: '14', nombre: 'Aductores en máquina' },
    { id: '15', nombre: 'Abductores en máquina' },
  ]),

  abdominales: makeExercises('abdominales', 'abd', [
    { id: '1', nombre: 'Crunch' },
    { id: '2', nombre: 'Crunch en máquina' },
    { id: '3', nombre: 'Crunch en polea' },
    { id: '4', nombre: 'Elevación de rodillas' },
    { id: '5', nombre: 'Elevación de piernas' },
    { id: '6', nombre: 'Abdominales en banco inclinado' },
    { id: '7', nombre: 'Plancha' },
    { id: '8', nombre: 'Rotaciones abdominales' },
    { id: '9', nombre: 'Extensión lumbar en banco' },
    { id: '10', nombre: 'Hiperextensión' },
  ]),
};

// Flat map for quick lookups by exerciseId
export const EXERCISE_MAP: Record<string, ExerciseLibraryItem> = Object.fromEntries(
  Object.values(EXERCISE_LIBRARY)
    .flat()
    .map((ex) => [ex.id, ex]),
);

export const GRUPOS_MUSCULARES: Array<{ key: string; label: string }> = [
  { key: 'pectorales', label: 'Pectorales' },
  { key: 'dorsales', label: 'Dorsales' },
  { key: 'hombros', label: 'Hombros' },
  { key: 'biceps', label: 'Bíceps' },
  { key: 'triceps', label: 'Tríceps' },
  { key: 'antebrazos', label: 'Antebrazos' },
  { key: 'piernas', label: 'Piernas' },
  { key: 'abdominales', label: 'Abdominales' },
];

// ─── Duration helper ─────────────────────────────────────────────────────────

export function calculateRoutineDuration(
  exercises: Array<{ exerciseId: string; series: number }>,
  restBetweenExercises = 120,
): number {
  if (exercises.length === 0) return 0;

  let totalSeconds = 0;
  for (const ex of exercises) {
    const lib = EXERCISE_MAP[ex.exerciseId];
    if (!lib) continue;
    totalSeconds += ex.series * lib.tiempoEjecucion;
    totalSeconds += (ex.series - 1) * lib.descansoEntre;
  }
  totalSeconds += (exercises.length - 1) * restBetweenExercises;

  return Math.round(totalSeconds / 60);
}
