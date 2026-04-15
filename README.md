# 🏋️ My Gym — Tu Asistente Personal de Entrenamiento

<div align="center">

**My Gym** es una Progressive Web App (PWA) offline-first para planificar, ejecutar y registrar entrenamientos en el gimnasio. Construida con React 19, TypeScript, Zustand y Tailwind CSS v4.

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Zustand](https://img.shields.io/badge/Zustand-5.0-764ABC)](https://docs.pmnd.rs/zustand)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![PWA](https://img.shields.io/badge/PWA-Offline_First-FF6F00?logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Características Principales](#-características-principales)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Arquitectura de la Aplicación](#-arquitectura-de-la-aplicación)
  - [Flujo de Datos con Series Múltiples](#flujo-de-datos-con-series-múltiples)
  - [State Management (Zustand)](#state-management-zustand)
  - [Routing](#routing)
- [Páginas y Componentes](#-páginas-y-componentes)
  - [Dashboard (Inicio)](#1-dashboard--inicio)
  - [Library (Biblioteca)](#2-library--biblioteca-de-ejercicios)
  - [ActiveWorkout (Entrenamiento Activo)](#3-activeworkout--entrenamiento-activo)
  - [History (Historial)](#4-history--historial-almanaque)
- [Sistema de Datos](#-sistema-de-datos)
  - [Biblioteca de Ejercicios](#biblioteca-de-ejercicios)
  - [Tipos TypeScript](#tipos-typescript)
- [Sistema de Animaciones](#-sistema-de-animaciones)
- [Configuración PWA](#-configuración-pwa)
- [Sistema de Diseño](#-sistema-de-diseño)
- [Instalación y Desarrollo](#-instalación-y-desarrollo)
- [Scripts Disponibles](#-scripts-disponibles)

---

## 🎯 Descripción General

My Gym permite al usuario armar una rutina de ejercicios personalizada seleccionando de una biblioteca extensa de **81+ ejercicios** organizados en **8 grupos musculares**. Cada ejercicio se configura con un número de **series (sets)**, **repeticiones por serie** y **peso planeado**. Durante la ejecución, cada serie se registra individualmente con peso real y reps completados, con un **temporizador de descanso configurable** entre series y entre ejercicios.

La app funciona **100% offline** gracias a su arquitectura PWA con Service Workers y almacenamiento persistente en `localStorage`.

---

## ✨ Características Principales

| Característica | Descripción |
|---|---|
| 🏗️ **Constructor de Rutina** | Arma tu rutina desde la biblioteca, configurando series, repeticiones y peso planeado por ejercicio |
| 📚 **Biblioteca de Ejercicios** | +81 ejercicios en 8 grupos musculares con búsqueda, filtros por categoría, y datos recomendados de series/reps |
| ▶️ **Entrenamiento por Series** | Flujo guiado serie a serie: registra peso y reps en cada set individual |
| ⏱️ **Temporizador Configurable** | Timer circular SVG (1:00 / 1:30 / 2:00 min) con cuenta regresiva animada, distingue descanso entre series vs entre ejercicios |
| 📊 **Historial en Calendario** | Vista almanaque mensual con navegación, indicadores de días entrenados y detalle expandible por serie |
| ⏲️ **Cronómetro en Vivo** | Reloj en tiempo real que marca la duración total del entrenamiento activo |
| 📈 **Progreso Visual** | Barra de progreso general, indicadores de set (dots), resumen de series anteriores |
| ✅ **Feedback Animado** | Checkmark flash al completar series, transiciones suaves entre ejercicios, stagger animations |
| 📱 **PWA Offline-First** | Instalable como app nativa, funciona sin conexión a internet |
| 💾 **Persistencia Local** | Todos los datos se guardan en `localStorage` automáticamente |
| 🌙 **Modo Oscuro** | Interfaz dark mode premium con paleta personalizada |
| 📱 **Mobile-First** | Diseño responsivo optimizado para uso en el gimnasio desde el celular |

---

## 🛠️ Stack Tecnológico

### Core

| Tecnología | Versión | Propósito |
|---|---|---|
| **React** | 19.2 | UI Library con React Compiler habilitado |
| **TypeScript** | 6.0 | Type safety en toda la app |
| **Vite** | 8.0 | Build tool y dev server |
| **React Router DOM** | 7.14 | Enrutamiento SPA |
| **Zustand** | 5.0 | State management global con persistencia |

### Estilos y UI

| Tecnología | Versión | Propósito |
|---|---|---|
| **Tailwind CSS** | 4.2 | Utility-first CSS framework (v4 con `@theme`) |
| **Lucide React** | 1.8 | Iconografía SVG |
| **clsx** | 2.1 | Composición condicional de clases |
| **tailwind-merge** | 3.5 | Merge inteligente de clases Tailwind |

### Utilidades

| Tecnología | Versión | Propósito |
|---|---|---|
| **date-fns** | 4.1 | Formateo de fechas, cálculos de calendario, soporte locale `es` |
| **vite-plugin-pwa** | 1.2 | Generación automática de Service Worker y manifest |

### Desarrollo

| Tecnología | Versión | Propósito |
|---|---|---|
| **ESLint** | 9.39 | Linting de código |
| **@vitejs/plugin-react** | 6.0 | React Fast Refresh + JSX transform |
| **babel-plugin-react-compiler** | 1.0 | React Compiler para optimización automática |
| **@rolldown/plugin-babel** | 0.2 | Compilación Babel integrada con Rolldown |

---

## 📁 Estructura del Proyecto

```
gym/
├── public/                        # Archivos estáticos públicos
│   ├── favicon.svg                #   Ícono de la pestaña
│   └── icons.svg                  #   Sprites SVG adicionales
│
├── src/                           # Código fuente principal
│   ├── assets/                    #   Assets embebidos (procesados por Vite)
│   │   ├── hero.png               #     Imagen hero
│   │   ├── react.svg              #     Logo React
│   │   └── vite.svg               #     Logo Vite
│   │
│   ├── layouts/                   #   Layouts de página
│   │   └── AppLayout.tsx          #     Layout principal con navbar inferior
│   │
│   ├── pages/                     #   Páginas/vistas de la app
│   │   ├── Dashboard.tsx          #     Inicio — CTA principal + preview de rutina
│   │   ├── Library.tsx            #     Biblioteca de ejercicios con series/reps
│   │   ├── ActiveWorkout.tsx      #     Entrenamiento activo (serie a serie)
│   │   └── History.tsx            #     Historial en vista almanaque/calendario
│   │
│   ├── store/                     #   Estado global
│   │   └── useWorkoutStore.ts     #     Store Zustand (draft + session + history + config)
│   │
│   ├── App.tsx                    #   Componente raíz con Router
│   ├── App.css                    #   Estilos legacy (scaffold)
│   ├── main.tsx                   #   Entry point de React
│   └── index.css                  #   Estilos globales + Design tokens + Animaciones
│
├── exercises-data.ts              # Base de datos de ejercicios (81+ items)
├── workoutData.ts                 # Rutina full-body de ejemplo (legacy)
├── types.ts                       # Tipos TypeScript globales
│
├── vite.config.ts                 # Configuración de Vite + PWA + React Compiler
├── tsconfig.json                  # Configuración raíz de TypeScript
├── tsconfig.app.json              # TSConfig para el código de la app
├── tsconfig.node.json             # TSConfig para archivos de Node (config)
├── eslint.config.js               # Configuración de ESLint
├── index.html                     # HTML entry point (SPA)
└── package.json                   # Dependencias y scripts
```

---

## 🏗️ Arquitectura de la Aplicación

### Flujo de Datos con Series Múltiples

Cada ejercicio se ejecuta **serie por serie**, con descanso configurable entre cada una:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                   FLUJO DE ENTRENAMIENTO (MULTI-SET)                     │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  1. PREPARACIÓN (Dashboard + Library)                                    │
│     ┌──────────────┐     ┌────────────────┐     ┌──────────────────┐    │
│     │  Navegar a   │────▶│  Seleccionar   │────▶│  Configurar      │    │
│     │  Biblioteca  │     │  Ejercicios    │     │  Sets/Reps/Peso  │    │
│     └──────────────┘     └────────────────┘     └────────┬─────────┘    │
│                                                          │              │
│  2. EJECUCIÓN (ActiveWorkout)                            ▼              │
│     ┌──────────────────────────────────────────────────────────┐        │
│     │  Por cada EJERCICIO:                                     │        │
│     │    ┌────────────┐     ┌──────────┐     ┌──────────────┐ │        │
│     │    │ Serie 1:   │────▶│ Descanso │────▶│ Serie 2:     │ │        │
│     │    │ Peso+Reps  │     │ 1:00-2:00│     │ Peso+Reps   │ │        │
│     │    └────────────┘     └──────────┘     └──────┬───────┘ │        │
│     │                                               │         │        │
│     │                         ... (repetir N sets) ...        │        │
│     │                                               │         │        │
│     │    ┌────────────┐     ┌──────────────────┐    │         │        │
│     │    │ Última     │────▶│ Descanso entre   │◀───┘         │        │
│     │    │ Serie      │     │ EJERCICIOS       │              │        │
│     │    └────────────┘     └──────────────────┘              │        │
│     └──────────────────────────────────────────────────────────┘        │
│                                                                          │
│  3. FINALIZACIÓN                                                         │
│     ┌────────────────┐     ┌───────────────┐     ┌──────────────┐       │
│     │  Pantalla de   │────▶│  "Guardar     │────▶│  Guardado en │       │
│     │  Resumen       │     │  Entrenamiento"│     │  Historial   │       │
│     └────────────────┘     └───────────────┘     └──────────────┘       │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

### State Management (Zustand)

La app utiliza un **único store** (`useWorkoutStore`) con middleware `persist` para guardar estado en `localStorage` bajo la key `pixel-gym-storage`.

#### Estructura del Estado

```typescript
interface WorkoutState {
  // 📝 Draft — Ejercicios seleccionados con sets/reps/peso planeado
  draftExercises: DraftExercise[];

  // 🏃 Session — Entrenamiento activo con progreso por set
  activeSession: WorkoutSession | null;

  // 📜 History — Entrenamientos completados 
  history: WorkoutSession[];

  // 📅 Configuración
  selectedDay: string | null;             // Día elegido para entrenar
  routineConfiguration: RoutineConfiguration;  // Timer de descanso
}
```

#### Tipos del Store

```typescript
type DraftExercise = {
  id: string;
  exerciseId: string;
  name: string;
  sets: number;      // Cantidad de series planeadas
  reps: string;      // Reps por serie, ej: "8-12"
  weight: number;    // Peso planeado en kg
};

type SetData = {
  setNumber: number;  // 1-indexed
  weight: number;     // Peso real usado
  reps: number;       // Reps reales completadas
  completed: boolean;
};

type ActiveExercise = {
  id: string;
  exerciseId: string;
  name: string;
  totalSets: number;        // Cantidad de sets planeados
  currentSetIndex: number;  // Set actual (0-indexed)
  setsData: SetData[];      // Datos de cada set
  isCompleted: boolean;
};

type RoutineConfiguration = {
  restTimerSeconds: number;  // 60 | 90 | 120
};
```

#### Acciones del Store

| Acción | Fase | Descripción |
|---|---|---|
| `addToDraft(id, name, sets, reps)` | Preparación | Añade ejercicio con series y reps recomendadas |
| `removeFromDraft(id)` | Preparación | Elimina ejercicio del borrador |
| `updateDraftWeight(id, weight)` | Preparación | Actualiza peso planeado |
| `updateDraftSets(id, sets)` | Preparación | Modifica cantidad de series |
| `updateDraftReps(id, reps)` | Preparación | Modifica reps planeadas |
| `clearDraft()` | Preparación | Limpia todo el borrador |
| `setSelectedDay(day)` | Configuración | Establece el día de entrenamiento |
| `setRestTimer(seconds)` | Configuración | Configura tiempo de descanso (60/90/120s) |
| `startWorkout()` | Ejecución | Convierte draft en sesión activa con slots de sets vacíos |
| `completeSet(weight, reps)` | Ejecución | Guarda set actual y avanza al siguiente (o marca ejercicio completado) |
| `nextExercise()` | Ejecución | Avanza al siguiente ejercicio |
| `finishWorkout(duration)` | Finalización | Cierra la sesión y la mueve al historial |
| `cancelWorkout()` | Cancelación | Descarta la sesión activa |
| `updateRoutineWhileExercising()` | Ejecución | Hot-swap de ejercicios preservando progreso |

#### Ciclo de Vida de los Datos

```
DraftExercise[]                    ActiveExercise[]
  ├─ sets: 3                         ├─ totalSets: 3
  ├─ reps: "8-12"                    ├─ currentSetIndex: 0
  └─ weight: 40        ──start──▶    └─ setsData: [
                                          { setNumber: 1, weight: 40, reps: 0, completed: false },
                                          { setNumber: 2, weight: 40, reps: 0, completed: false },
                                          { setNumber: 3, weight: 40, reps: 0, completed: false },
                                        ]
                                              │
                                        completeSet() × 3
                                              │
                                        finishWorkout()
                                              │
                                              ▼
                                        history[] (con todos los sets registrados)
```

### Routing

```
BrowserRouter
└── / (AppLayout — navbar fija inferior)
    ├── index         → Dashboard     (Inicio)
    ├── /workout      → ActiveWorkout (Entrenar)
    ├── /library      → Library       (Ejercicios)
    ├── /history      → History       (Historial)
    └── *             → Navigate /    (Redirect)
```

**AppLayout** provee:
- Contenedor principal `<main>` con scroll y padding inferior
- Barra de navegación inferior fija con 4 items (Inicio, Entrenar, Ejercicios, Historial)
- Soporte para `safe-area-inset-bottom` (iPhone notch)
- Ancho máximo `max-w-md` centrado (diseño mobile-first)

---

## 📱 Páginas y Componentes

### 1. Dashboard — Inicio

**Ruta:** `/` · **Archivo:** `src/pages/Dashboard.tsx`

Pantalla principal con dos zonas de acción:

#### CTA Principal — "Comenzar Rutina"
- Botón grande con **gradiente** `from-primary to-rose-700` + glow animado
- **Deshabilitado** visualmente si no hay ejercicios en el draft
- Muestra conteo: *"3 ejercicios seleccionados"* o *"Sin ejercicios — arma tu rutina primero"*
- **Preview horizontal** con pills mostrando cada ejercicio del draft: nombre + `sets×reps` + peso

#### CTA Secundario — "Armar/Editar Rutina"
- Botón ancho con ícono `Settings2` + chevron → navega a `/library`
- Texto dinámico: `"Armar Rutina Semanal"` o `"Editar Rutina"` según estado del draft

#### Sesión Activa
- Si hay un entrenamiento en curso, muestra banner **"Continuar Entrenamiento"** que navega a `/workout`

#### Stats y Actividad Reciente
- Grid 2 columnas: total de entrenamientos + duración del último
- Últimos 3 entrenamientos con fecha y duración

---

### 2. Library — Biblioteca de Ejercicios

**Ruta:** `/library` · **Archivo:** `src/pages/Library.tsx`

Catálogo completo de ejercicios con búsqueda y filtros:

- **Barra de búsqueda** — filtra por nombre en tiempo real
- **Pills de categoría** (horizontal scroll): Todos, Pectorales, Dorsales, Hombros, Bíceps, Tríceps, Antebrazos, Piernas, Abdominales
- **Cards de ejercicio** mostrando:
  - Nombre del ejercicio
  - Grupo muscular
  - **Series recomendadas** (ej: `3 series`)
  - **Reps recomendadas** (ej: `8-12 reps`)
  - Botón "+" para añadir al draft
- Al presionar "+", se añaden **series y reps recomendadas** del ejercicio automáticamente

---

### 3. ActiveWorkout — Entrenamiento Activo

**Ruta:** `/workout` · **Archivo:** `src/pages/ActiveWorkout.tsx`

Pantalla de ejecución con flujo **serie a serie**:

#### Header
- **Día de entrenamiento** (si `selectedDay` está configurado) con ícono de calendario
- **Cronómetro en vivo** en badge con formato `MM:SS`
- **Barra de progreso general** calculada sobre el total de sets en todo el entrenamiento
- **Indicador** — "Ejercicio X de Y · Serie Z de W"

#### Lista de ejercicios (colapsable)
- Toggle para mostrar/ocultar todos los ejercicios
- Cada ejercicio muestra: estado (✓ completado, ● actual, ○ pendiente), nombre, y progreso de sets (`2/3`)

#### Card Principal del Ejercicio
- **Badges**: `#N` (número de ejercicio), `Serie X de Y`, día de entrenamiento
- **Set dots**: indicadores visuales tipo barra — verde=completado, rojo+pulse=actual, gris=pendiente
- **Resumen de series anteriores**: si hay sets completados en el ejercicio actual, muestra tabla con peso×reps de cada uno
- **Inputs de Peso (KG) y Repeticiones** — pre-llenados con el peso planeado de cada set
- **CTA dinámico**:
  - `"Completar Serie 1"` — si quedan más series
  - `"Última Serie → Siguiente Ejercicio"` — última serie, hay más ejercicios
  - `"Finalizar Último Ejercicio"` — última serie del último ejercicio

#### Feedback Visual
- **Checkmark flash** — overlay verde fullscreen con ✓ animado al completar cada serie (0.5s)
- **Card re-animation** — la card principal se re-anima con `fade-in-up` al cambiar de serie/ejercicio

#### Timer de Descanso (overlay fullscreen)
- **Título contextual**: "Descanso entre series" o "Descanso entre ejercicios"
- **Mensaje**: "Prepárate para la serie X de Y" o "Toma aire antes del siguiente ejercicio"
- **3 botones de tiempo**: 1:00 / 1:30 / 2:00 min — el configurado en el store se resalta con glow
- **Anillo SVG circular** (`CountdownRing`) con cuenta regresiva animada en texto `7xl` mono
- **Preview del siguiente ejercicio** (solo entre ejercicios)
- **Botón "Saltar Descanso"** / "Sin Descanso"

#### Pantalla de Finalización
- Trofeo animado con glow verde + checkmark pop
- Stats: total series completadas, duración, KG total
- Desglose por ejercicio con cada serie (peso×reps)
- **Botón "Guardar Entrenamiento"** → `finishWorkout()` → redirige a `/history`

---

### 4. History — Historial (Almanaque)

**Ruta:** `/history` · **Archivo:** `src/pages/History.tsx`

Vista de calendario mensual con detalle de entrenamientos:

#### Stats Mensuales
- Grid 3 columnas: sesiones del mes, minutos totales, ejercicios totales
- Se actualizan automáticamente al navegar entre meses

#### Calendario
- Grilla 7×N (Lun–Dom) con navegación ◀ Mes ▶
- **Dots rojos** debajo de cada día con entrenamiento (hasta 3 dots por múltiples sesiones)
- **Día actual** resaltado con anillo rojo sutil
- **Día seleccionado** — fondo rojo con glow
- Click en un día con workout → expande el detalle debajo

#### Detalle Expandido
- Fecha formateada en español (`eeee, d MMMM`)
- Duración total + cantidad de ejercicios
- **Cada ejercicio** con:
  - Nombre y conteo de series (`3/3 series`)
  - **Detalle por serie**: `Serie 1: 40kg × 10`, `Serie 2: 42.5kg × 8`, ...
- Botón ✕ para cerrar el detalle

---

## 💾 Sistema de Datos

### Biblioteca de Ejercicios

**Archivo:** `exercises-data.ts`

La biblioteca contiene **81+ ejercicios** organizados en 8 grupos musculares, cada uno con parámetros por defecto que se cargan automáticamente al añadir al draft:

| Grupo Muscular | Cantidad | Tiempo/Serie | Series | Reps | Descanso |
|---|---|---|---|---|---|
| Pectorales | 8 | 45s | 3 | 8-12 | 90s |
| Dorsales | 15 | 50s | 3 | 8-12 | 90s |
| Hombros | 10 | 40s | 3 | 10-15 | 75s |
| Bíceps | 9 | 35s | 3 | 10-15 | 60s |
| Tríceps | 9 | 35s | 3 | 10-15 | 60s |
| Antebrazos | 5 | 30s | 3 | 12-15 | 60s |
| Piernas | 15 | 60s | 4 | 8-12 | 120s |
| Abdominales | 10 | 45s | 3 | 15-20 | 60s |

#### Estructuras exportadas

```typescript
EXERCISE_LIBRARY: Record<string, ExerciseLibraryItem[]>  // Por grupo muscular
EXERCISE_MAP: Record<string, ExerciseLibraryItem>         // Mapa plano por ID
GRUPOS_MUSCULARES: Array<{ key: string; label: string }>  // Lista de grupos
calculateRoutineDuration(exercises, restBetween): number   // Duración estimada (min)
```

### Tipos TypeScript

**Archivo:** `types.ts`

Tipos globales organizados por dominio:

| Tipo | Descripción |
|---|---|
| `UserProfile` | Perfil del usuario (nombre, edad, altura, género) |
| `UserOnboarding` | Datos de onboarding (peso, días de entreno, duración) |
| `Exercise` | Ejercicio con series, reps, descanso y superset |
| `WorkoutSession` | Sesión con progreso por ejercicio y sets |
| `ExerciseProgress` | Progreso de un ejercicio: sets completados |
| `SetProgress` | Progreso de un set: peso, reps, timestamp |
| `AppSettings` | Configuración de la app (tema, idioma) |
| `ProgressRecord` | Registro histórico de progreso por ejercicio |
| `ExerciseLibraryItem` | Item de la biblioteca con parámetros recomendados |
| `Routine` | Rutina completa con ejercicios y tiempos de descanso |
| `RoutineExercise` | Ejercicio dentro de una rutina con orden y weight |

---

## 🎬 Sistema de Animaciones

**Archivo:** `src/index.css`

La app incluye un sistema de **13 animaciones con keyframes** registradas como tokens de Tailwind CSS v4:

| Animación | Clase CSS | Uso |
|---|---|---|
| `fade-in` | `animate-fade-in` | Entrada general de páginas y secciones |
| `fade-in-up` | `animate-fade-in-up` | Cards y elementos que suben al aparecer |
| `fade-in-down` | `animate-fade-in-down` | Header que baja al aparecer |
| `scale-in` | `animate-scale-in` | Badges, íconos — escala con bounce elástico |
| `slide-up` | `animate-slide-up` | Elementos emergentes desde abajo |
| `slide-down` | `animate-slide-down` | Lista de ejercicios colapsable |
| `countdown-tick` | `animate-countdown-tick` | Pulso en cada segundo del timer |
| `check-pop` | `animate-check-pop` | Checkmark animado al completar serie |
| `glow-pulse` | `animate-glow-pulse` | Glow rojo pulsante en botones CTA |
| `progress-fill` | `animate-progress-fill` | Barra de progreso se llena desde 0 |
| `overlay-in` | `animate-overlay-in` | Overlay de descanso entra con fade + blur |
| `bounce-subtle` | `animate-bounce-subtle` | Trophy rebota suavemente en completado |
| `shimmer` | `animate-shimmer` | Efecto shimmer para loading states |

### Clases Utilitarias

| Clase | Descripción |
|---|---|
| `.stagger-children` | Anima hijos secuencialmente con 60ms de delay entre cada uno (hasta 8) |
| `.timer-display` | `font-mono` + `tabular-nums` + `tracking-tighter` para números del timer |
| `.countdown-ring` | Estilos SVG para el anillo circular del temporizador |
| `.scrollbar-hide` | Oculta scrollbar manteniendo scroll funcional |

---

## 📲 Configuración PWA

**Archivo:** `vite.config.ts` — Plugin `vite-plugin-pwa`

```typescript
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'My Gym',
    short_name: 'PixelGym',
    description: 'Tu asistente personal de entrenamiento',
    theme_color: '#0f172a',
    background_color: '#0f172a',
    display: 'standalone',
    icons: [
      { src: 'pwa-192x192.png', sizes: '192x192' },
      { src: 'pwa-512x512.png', sizes: '512x512' }
    ]
  }
})
```

---

## 🎨 Sistema de Diseño

### Design Tokens (Tailwind CSS v4)

Definidos en `src/index.css` usando la directiva `@theme`:

```css
@theme {
  --color-primary: #ef4444;         /* Rojo vibrante — acciones principales */
  --color-primary-hover: #dc2626;   /* Rojo oscuro — estado hover */
  --color-background: #0f172a;      /* Slate 900 — fondo de la app */
  --color-surface: #1e293b;         /* Slate 800 — cards y superficies */
  --color-surface-hover: #334155;   /* Slate 700 — bordes y hover */
}
```

### Principios de Diseño

| Principio | Implementación |
|---|---|
| **Dark Mode** | Fondo oscuro `#0f172a` con texto `slate-100` |
| **Cards con bordes** | `bg-surface` + `border border-surface-hover` + `rounded-3xl` |
| **Glow effects** | `shadow-[0_0_40px_-10px_rgba(239,68,68,0.4)]` en CTAs |
| **Gradientes** | Botones con `bg-gradient-to-br from-primary to-rose-700` |
| **Animaciones** | 13 keyframes + stagger + countdown-tick + check-pop |
| **Tipografía mono** | `font-mono` + `tabular-nums` para valores numéricos |
| **Safe area** | `pb-[env(safe-area-inset-bottom)]` para notch de iPhone |
| **SVG circular** | Componente `CountdownRing` para el temporizador de descanso |

### Navegación

Barra inferior fija con 4 items — iconos de `lucide-react`:

| Ícono | Label | Ruta |
|---|---|---|
| 🏠 `Home` | Inicio | `/` |
| 🏋 `Dumbbell` | Entrenar | `/workout` |
| 📖 `BookOpen` | Ejercicios | `/library` |
| 💜 `CalendarHeart` | Historial | `/history` |

---

## 🚀 Instalación y Desarrollo

### Prerrequisitos

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (o pnpm)

### Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd gym

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo con HMR
npm run dev
```

La app estará disponible en `http://localhost:5173`

### Producción

```bash
# Generar build de producción
npm run build

# Previsualizar el build
npm run preview
```

---

## 📜 Scripts Disponibles

| Script | Comando | Descripción |
|---|---|---|
| `dev` | `vite` | Inicia el servidor de desarrollo con Hot Module Replacement |
| `build` | `tsc -b && vite build` | Compila TypeScript y genera el bundle de producción |
| `lint` | `eslint .` | Ejecuta el linter en todo el proyecto |
| `preview` | `vite preview` | Previsualiza el build de producción localmente |

---

## 🔧 Configuración Adicional

### React Compiler

La app tiene habilitado el **React Compiler** (v1.0) que optimiza automáticamente los re-renders:

```typescript
// vite.config.ts
react(),
babel({ presets: [reactCompilerPreset()] })
```

### Persistencia de Estado

Zustand con middleware `persist` almacena todo el estado en `localStorage`:

- **Key:** `pixel-gym-storage`
- **Datos persistidos:** draft con sets/reps, sesión activa con progreso por set, historial, configuración de timer, día seleccionado
- **Formato:** JSON serializado automáticamente

---

## 📄 Licencia

Este proyecto es privado y de uso personal.

---

<div align="center">

**Hecho con 💪 y ☕ para entrenar mejor.**

</div>
