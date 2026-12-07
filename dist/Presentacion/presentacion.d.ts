import type { Tarea } from '../Tipos/tarea';
export declare function mostrarListaTareas(lista: readonly Tarea[]): void;
export declare function mostrarMenuPrincipal(): void;
export declare function mostrarEstadisticasEnConsola(estadisticas: {
    total: number;
    porEstado: readonly {
        categoria: string;
        cantidad: number;
        porcentaje: number;
    }[];
    porDificultad: readonly {
        categoria: 'facil' | 'medio' | 'dificil';
        cantidad: number;
        porcentaje: number;
    }[];
}): void;
export declare function mostrarMensaje(mensaje: string): void;
export declare function mostrarError(mensaje: string): void;
export declare function mostrarMenuOrdenamiento(): void;
export declare function mostrarMenuConsultas(): void;
export declare function mostrarCreacionIniciada(): void;
export declare function mostrarTareaCreada(titulo: string): void;
export declare function mostrarTareaEliminada(): void;
export declare function mostrarTareasCargadas(cantidad: number): void;
//# sourceMappingURL=presentacion.d.ts.map