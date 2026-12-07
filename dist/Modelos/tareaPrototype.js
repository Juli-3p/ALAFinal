"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tareaPrototype = void 0;
exports.crearInstanciaTarea = crearInstanciaTarea;
const crearTarea_1 = require("../Funciones/crearTarea/crearTarea");
const validacion_1 = require("../Funciones/validacion/validacion");
exports.tareaPrototype = {
    obtenerInfo() {
        return [
            `Título: ${this.titulo}`,
            `Descripción: ${this.descripcion}`,
            `Estado: ${this.estado}`,
            `Dificultad: ${this.dificultad}`,
            `Fecha de creación: ${this.fechaCreacion.toISOString()}`,
        ].join('\n');
    },
    cambiarEstado(nuevoEstado) {
        if (!(0, validacion_1.esEntradaEstadoValida)(nuevoEstado)) {
            throw new Error('El estado de la tarea no es válido.');
        }
        return { ...this, estado: (0, crearTarea_1.normalizarEstado)(nuevoEstado), ultimaEdicion: new Date() };
    },
};
function crearInstanciaTarea(datos) {
    const tarea = (0, crearTarea_1.crearTarea)([], datos);
    const [primeraTarea] = tarea;
    if (!primeraTarea) {
        throw new Error('No se pudo crear la tarea.');
    }
    return primeraTarea;
}
//# sourceMappingURL=tareaPrototype.js.map