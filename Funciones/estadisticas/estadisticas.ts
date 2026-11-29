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

export function obtenerTotalTareas(tareas: readonly Tarea[]): number {
  return tareas.length;
}

export function obtenerEstadisticasPorEstado(tareas: readonly Tarea[]): EstadisticaCategoria<EstadoTarea>[] {
  const total = tareas.length;

  return Object.values(Estados).map((categoria) => {
    const cantidad = tareas.filter((tarea) => tarea.estado === categoria).length;
    return {
      categoria,
      cantidad,
      porcentaje: total === 0 ? 0 : (cantidad / total) * 100,
    };
  });
}

export function obtenerEstadisticasPorDificultad(tareas: readonly Tarea[]): EstadisticaCategoria<DificultadTarea>[] {
  const total = tareas.length;

  return Object.values(Dificultades).map((categoria) => {
    const cantidad = tareas.filter((tarea) => tarea.dificultad === categoria).length;
    return {
      categoria,
      cantidad,
      porcentaje: total === 0 ? 0 : (cantidad / total) * 100,
    };
  });
}

export function obtenerEstadisticas(tareas: readonly Tarea[]): EstadisticasTareas {
  return {
    total: obtenerTotalTareas(tareas),
    porEstado: obtenerEstadisticasPorEstado(tareas),
    porDificultad: obtenerEstadisticasPorDificultad(tareas),
  };
}
