"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerTotalTareas = obtenerTotalTareas;
exports.obtenerEstadisticasPorEstado = obtenerEstadisticasPorEstado;
exports.obtenerEstadisticasPorDificultad = obtenerEstadisticasPorDificultad;
exports.obtenerEstadisticas = obtenerEstadisticas;
const tarea_1 = require("../../Tipos/tarea");
function obtenerTotalTareas(tareas) {
    return tareas.length;
}
function obtenerEstadisticasPorEstado(tareas) {
    const total = tareas.length;
    return Object.values(tarea_1.Estados).map((categoria) => {
        const cantidad = tareas.filter((tarea) => tarea.estado === categoria).length;
        return {
            categoria,
            cantidad,
            porcentaje: total === 0 ? 0 : (cantidad / total) * 100,
        };
    });
}
function obtenerEstadisticasPorDificultad(tareas) {
    const total = tareas.length;
    return Object.values(tarea_1.Dificultades).map((categoria) => {
        const cantidad = tareas.filter((tarea) => tarea.dificultad === categoria).length;
        return {
            categoria,
            cantidad,
            porcentaje: total === 0 ? 0 : (cantidad / total) * 100,
        };
    });
}
function obtenerEstadisticas(tareas) {
    return {
        total: obtenerTotalTareas(tareas),
        porEstado: obtenerEstadisticasPorEstado(tareas),
        porDificultad: obtenerEstadisticasPorDificultad(tareas),
    };
}
//# sourceMappingURL=estadisticas.js.map