"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tareasVencidas = exports.listarTareasVencidas = exports.tareasRelacionadas = exports.buscarTareasRelacionadas = exports.listarTareasRelacionadas = exports.tareasPrioridadAlta = exports.listarTareasPrioridadAlta = void 0;
exports.obtenerTareasPrioridadAlta = obtenerTareasPrioridadAlta;
exports.obtenerTareasRelacionadas = obtenerTareasRelacionadas;
exports.obtenerTareasVencidas = obtenerTareasVencidas;
function obtenerTareasPrioridadAlta(tareas) {
    return tareas.filter((tarea) => tarea.dificultad === 'dificil');
}
function palabrasRelacionadas(texto) {
    var _a;
    var _b;
    return new Set((_b = (_a = texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .match(/[a-z0-9]+/g)) === null || _a === void 0 ? void 0 : _a.filter((palabra) => palabra.length >= 3)) !== null && _b !== void 0 ? _b : []);
}
function obtenerTareasRelacionadas(tareas, referencia) {
    const tareaOrigen = typeof referencia === 'string'
        ? tareas.find((tarea) => tarea.id === referencia)
        : referencia;
    if (!tareaOrigen) {
        return [];
    }
    const palabrasOrigen = palabrasRelacionadas(`${tareaOrigen.titulo} ${tareaOrigen.descripcion}`);
    return tareas.filter((tarea) => {
        if (tarea.id === tareaOrigen.id)
            return false;
        const palabrasTarea = palabrasRelacionadas(`${tarea.titulo} ${tarea.descripcion}`);
        for (const palabra of palabrasTarea) {
            if (palabrasOrigen.has(palabra))
                return true;
        }
        return false;
    });
}
function obtenerTareasVencidas(tareas, ahora = new Date()) {
    const limite = ahora.getTime();
    return tareas.filter((tarea) => tarea.fechaVencimiento !== undefined
        && tarea.fechaVencimiento.getTime() < limite);
}
exports.listarTareasPrioridadAlta = obtenerTareasPrioridadAlta;
exports.tareasPrioridadAlta = obtenerTareasPrioridadAlta;
exports.listarTareasRelacionadas = obtenerTareasRelacionadas;
exports.buscarTareasRelacionadas = obtenerTareasRelacionadas;
exports.tareasRelacionadas = obtenerTareasRelacionadas;
exports.listarTareasVencidas = obtenerTareasVencidas;
exports.tareasVencidas = obtenerTareasVencidas;
//# sourceMappingURL=consultas.js.map