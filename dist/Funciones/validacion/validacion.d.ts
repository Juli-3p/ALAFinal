export declare function validarTitulo(valor: unknown): string;
export declare function validarTextoOpcional(valor: unknown): string;
export declare function validarTextoObligatorio(valor: unknown): string;
export declare function validarFechaISO(valor: unknown): Date | undefined;
export declare function validarOpcion(valor: unknown, opciones: readonly string[]): number | undefined;
export declare function esEstadoValido(valor: unknown): valor is 'pendiente' | 'en_curso' | 'terminada' | 'cancelada';
export declare function esDificultadValida(valor: unknown): valor is 'facil' | 'medio' | 'dificil';
export declare function esEntradaEstadoValida(valor: unknown): boolean;
export declare function esEntradaDificultadValida(valor: unknown): boolean;
export declare function validarIdentificador(valor: unknown): string;
export declare function validarBusqueda(valor: unknown): string;
//# sourceMappingURL=validacion.d.ts.map