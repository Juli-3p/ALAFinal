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
export declare function obtenerTotalTareas(tareas: readonly Tarea[]): number;
export declare function obtenerEstadisticasPorEstado(tareas: readonly Tarea[]): EstadisticaCategoria<EstadoTarea>[];
export declare function obtenerEstadisticasPorDificultad(tareas: readonly Tarea[]): EstadisticaCategoria<DificultadTarea>[];
export declare function obtenerEstadisticas(tareas: readonly Tarea[]): EstadisticasTareas;
//# sourceMappingURL=estadisticas.d.ts.map