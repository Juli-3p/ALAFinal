"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerTareasPrioridadAlta = obtenerTareasPrioridadAlta;
exports.obtenerTareasRelacionadas = obtenerTareasRelacionadas;
exports.obtenerTareasVencidas = obtenerTareasVencidas;
// Considera como prioridad alta las tareas cuyo nivel de dificultad es difícil.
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
// Indica si dos tareas comparten al menos una palabra significativa.
function tienenPalabrasEnComun(origen, candidata) {
    const palabrasOrigen = palabrasRelacionadas(`${origen.titulo} ${origen.descripcion}`);
    const palabrasCandidata = palabrasRelacionadas(`${candidata.titulo} ${candidata.descripcion}`);
    return [...palabrasCandidata].some((palabra) => palabrasOrigen.has(palabra));
}
// Compara palabras del título y la descripción para inferir relaciones entre tareas.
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
// Una tarea está vencida si tiene fecha y esta es anterior al instante indicado.
function obtenerTareasVencidas(tareas, ahora = new Date()) {
    const limite = ahora.getTime();
    return tareas.filter((tarea) => tarea.fechaVencimiento !== undefined
        && tarea.fechaVencimiento.getTime() < limite);
}
//# sourceMappingURL=consultas.js.map