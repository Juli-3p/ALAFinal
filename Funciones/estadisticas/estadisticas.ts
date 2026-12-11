import { Dificultades, Estados } from '../../Tipos/tarea';
import type { DificultadTarea, EstadoTarea, Tarea } from '../../Tipos/tarea';

export interface EstadisticaCategoria<T> {
  categoria: T;
  cantidad: number;
  porcentaje: number;
}

export interface EstadisticasTareas {
  total: number;
  porEstado: EstadisticaCategoria<EstadoTarea>[];
  porDificultad: EstadisticaCategoria<DificultadTarea>[];
}

// Cuenta una categoría y calcula su porcentaje sobre el total.
function calcularEstadisticaCategoria<T>(
  tareas: readonly Tarea[],
  categoria: T,
  obtenerValor: (tarea: Tarea) => T,
): EstadisticaCategoria<T> {
  const cantidad = tareas.filter((tarea) => obtenerValor(tarea) === categoria).length;
  const porcentaje = tareas.length === 0 ? 0 : (cantidad / tareas.length) * 100;
  return { categoria, cantidad, porcentaje };
}

// Calcula el total sin modificar la colección recibida.
export function obtenerTotalTareas(tareas: readonly Tarea[]): number {
  return tareas.length;
}

// Produce cantidad y porcentaje para cada estado definido en el modelo.
export function obtenerEstadisticasPorEstado(tareas: readonly Tarea[]): EstadisticaCategoria<EstadoTarea>[] {
  const total = tareas.length;

  // Paradigma funcional: map calcula cada categoría a partir de la colección, sin modificarla.
  return Object.values(Estados).map((categoria) =>
    calcularEstadisticaCategoria(tareas, categoria, (tarea) => tarea.estado),
  );
}

// Produce cantidad y porcentaje para cada nivel de dificultad.
export function obtenerEstadisticasPorDificultad(tareas: readonly Tarea[]): EstadisticaCategoria<DificultadTarea>[] {
  const total = tareas.length;

  // Paradigma funcional: map transforma los niveles en resultados estadísticos.
  return Object.values(Dificultades).map((categoria) =>
    calcularEstadisticaCategoria(tareas, categoria, (tarea) => tarea.dificultad),
  );
}

export function obtenerEstadisticas(tareas: readonly Tarea[]): EstadisticasTareas {
  return {
    total: obtenerTotalTareas(tareas),
    porEstado: obtenerEstadisticasPorEstado(tareas),
    porDificultad: obtenerEstadisticasPorDificultad(tareas),
  };
}
