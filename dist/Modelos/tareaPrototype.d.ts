import type { Tarea, TareaInput } from '../Tipos/tarea';
export declare const tareaPrototype: {
    obtenerInfo(this: Tarea): string;
    cambiarEstado(this: Tarea, nuevoEstado: string): Tarea;
};
export declare function crearInstanciaTarea(datos: TareaInput): Tarea;
//# sourceMappingURL=tareaPrototype.d.ts.map