"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.estado = exports.dificultad = void 0;
exports.mostrarDificultad = mostrarDificultad;
const tarea_1 = require("../Tipos/tarea");
exports.dificultad = Object.freeze({
    facil: tarea_1.Dificultades.facil,
    medio: tarea_1.Dificultades.medio,
    dificil: tarea_1.Dificultades.dificil,
});
exports.estado = Object.freeze({
    pendiente: tarea_1.Estados.pendiente,
    en_curso: tarea_1.Estados.en_curso,
    terminada: tarea_1.Estados.terminada,
    cancelada: tarea_1.Estados.cancelada,
});
// Convierte el nivel interno a una representación visual de estrellas para la consola.
function mostrarDificultad(dificultad) {
    switch (dificultad) {
        case tarea_1.Dificultades.facil:
            return '★☆☆ Fácil';
        case tarea_1.Dificultades.medio:
            return '★★☆ Medio';
        case tarea_1.Dificultades.dificil:
            return '★★★ Difícil';
    }
}
exports.default = { dificultad: exports.dificultad, estado: exports.estado, mostrarDificultad };
//# sourceMappingURL=dificultad.js.map