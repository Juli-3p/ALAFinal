"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RUTA_TAREAS = void 0;
exports.leerTareas = leerTareas;
exports.escribirTareas = escribirTareas;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
exports.RUTA_TAREAS = (0, node_path_1.resolve)(process.cwd(), 'tareas.json');
function convertirFechas(valor) {
    var _a, _b;
    if (!valor || typeof valor !== 'object') {
        return undefined;
    }
    const dato = valor;
    if (typeof dato.id !== 'string' || typeof dato.titulo !== 'string') {
        return undefined;
    }
    const fechaCreacion = new Date(String((_a = dato.fechaCreacion) !== null && _a !== void 0 ? _a : ''));
    const ultimaEdicion = new Date(String((_b = dato.ultimaEdicion) !== null && _b !== void 0 ? _b : ''));
    const fechaVencimiento = dato.fechaVencimiento
        ? new Date(String(dato.fechaVencimiento))
        : undefined;
    if (Number.isNaN(fechaCreacion.getTime()) || Number.isNaN(ultimaEdicion.getTime())) {
        return undefined;
    }
    if (fechaVencimiento && Number.isNaN(fechaVencimiento.getTime())) {
        return undefined;
    }
    return {
        id: dato.id,
        titulo: dato.titulo,
        descripcion: typeof dato.descripcion === 'string' ? dato.descripcion : '',
        estado: dato.estado,
        fechaCreacion,
        ultimaEdicion,
        fechaVencimiento,
        dificultad: dato.dificultad,
    };
}
// Lee y valida que el contenido raíz sea una colección JSON.
function leerContenidoJson(ruta) {
    if (!(0, node_fs_1.existsSync)(ruta)) {
        return [];
    }
    try {
        const contenido = JSON.parse((0, node_fs_1.readFileSync)(ruta, 'utf8'));
        if (!Array.isArray(contenido)) {
            return [];
        }
        return contenido;
    }
    catch {
        return [];
    }
}
// Lee el archivo completo; si no existe o está dañado, devuelve una colección vacía.
function leerTareas(ruta = exports.RUTA_TAREAS) {
    const contenido = leerContenidoJson(ruta);
    return contenido.map(convertirFechas).filter((tarea) => tarea !== undefined);
}
// Serializa todas las tareas como JSON legible.
function escribirTareas(tareas, ruta = exports.RUTA_TAREAS) {
    (0, node_fs_1.writeFileSync)(ruta, JSON.stringify(tareas, null, 2), 'utf8');
}
//# sourceMappingURL=persistencia.js.map