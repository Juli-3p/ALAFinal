import type { Tarea } from '../../Tipos/tarea';
export declare const RUTA_TAREAS: string;
export declare function leerTareas(ruta?: string): Tarea[];
export declare function escribirTareas(tareas: readonly Tarea[], ruta?: string): void;
export declare const cargarTareas: typeof leerTareas;
export declare const guardarTareas: typeof escribirTareas;
export declare const persistirTareas: typeof escribirTareas;
//# sourceMappingURL=persistencia.d.ts.map