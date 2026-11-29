import type { Tarea } from '../../Tipos/tarea';
export declare function obtenerTareasPrioridadAlta(tareas: readonly Tarea[]): Tarea[];
export declare function obtenerTareasRelacionadas(tareas: readonly Tarea[], referencia: string | Tarea): Tarea[];
export declare function obtenerTareasVencidas(tareas: readonly Tarea[], ahora?: Date): Tarea[];
export declare const listarTareasPrioridadAlta: typeof obtenerTareasPrioridadAlta;
export declare const tareasPrioridadAlta: typeof obtenerTareasPrioridadAlta;
export declare const listarTareasRelacionadas: typeof obtenerTareasRelacionadas;
export declare const buscarTareasRelacionadas: typeof obtenerTareasRelacionadas;
export declare const tareasRelacionadas: typeof obtenerTareasRelacionadas;
export declare const listarTareasVencidas: typeof obtenerTareasVencidas;
export declare const tareasVencidas: typeof obtenerTareasVencidas;
//# sourceMappingURL=consultas.d.ts.map