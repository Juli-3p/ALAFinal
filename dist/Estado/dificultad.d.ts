import type { DificultadTarea } from '../Tipos/tarea';
export declare const dificultad: Readonly<{
    facil: "facil";
    medio: "medio";
    dificil: "dificil";
}>;
export declare const estado: Readonly<{
    pendiente: "pendiente";
    en_curso: "en_curso";
    terminada: "terminada";
    cancelada: "cancelada";
}>;
export declare function mostrarDificultad(dificultad: DificultadTarea): string;
declare const _default: {
    dificultad: Readonly<{
        facil: "facil";
        medio: "medio";
        dificil: "dificil";
    }>;
    estado: Readonly<{
        pendiente: "pendiente";
        en_curso: "en_curso";
        terminada: "terminada";
        cancelada: "cancelada";
    }>;
    mostrarDificultad: typeof mostrarDificultad;
};
export default _default;
//# sourceMappingURL=dificultad.d.ts.map