"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerTotalTareas = obtenerTotalTareas;
exports.obtenerEstadisticasPorEstado = obtenerEstadisticasPorEstado;
exports.obtenerEstadisticasPorDificultad = obtenerEstadisticasPorDificultad;
exports.obtenerEstadisticas = obtenerEstadisticas;
const tarea_1 = require("../../Tipos/tarea");
// Cuenta una categoría y calcula su porcentaje sobre el total.
function calcularEstadisticaCategoria(tareas, categoria, obtenerValor) {
    const cantidad = tareas.filter((tarea) => obtenerValor(tarea) === categoria).length;
    const porcentaje = tareas.length === 0 ? 0 : (cantidad / tareas.length) * 100;
    return { categoria, cantidad, porcentaje };
}
// Calcula el total sin modificar la colección recibida.
function obtenerTotalTareas(tareas) {
    return tareas.length;
}
// Produce cantidad y porcentaje para cada estado definido en el modelo.
function obtenerEstadisticasPorEstado(tareas) {
    const total = tareas.length;
    return Object.values(tarea_1.Estados).map((categoria) => calcularEstadisticaCategoria(tareas, categoria, (tarea) => tarea.estado));
}
// Produce cantidad y porcentaje para cada nivel de dificultad.
function obtenerEstadisticasPorDificultad(tareas) {
    const total = tareas.length;
    return Object.values(tarea_1.Dificultades).map((categoria) => calcularEstadisticaCategoria(tareas, categoria, (tarea) => tarea.dificultad));
}
function obtenerEstadisticas(tareas) {
    return {
        total: obtenerTotalTareas(tareas),
        porEstado: obtenerEstadisticasPorEstado(tareas),
        porDificultad: obtenerEstadisticasPorDificultad(tareas),
    };
}
//# sourceMappingURL=estadisticas.js.map