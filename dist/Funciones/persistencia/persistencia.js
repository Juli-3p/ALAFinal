"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RUTA_TAREAS = void 0;
exports.leerTareas = leerTareas;
exports.escribirTareas = escribirTareas;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const validacion_1 = require("../validacion/validacion");
exports.RUTA_TAREAS = (0, node_path_1.resolve)(process.cwd(), 'tareas.json');
function convertirFechas(valor) {
    if (!valor || typeof valor !== 'object')
        return undefined;
    const dato = valor;
    if (typeof dato.id !== 'string' || !dato.id.trim())
        return undefined;
    try {
        const titulo = (0, validacion_1.validarTitulo)(dato.titulo);
        if (!(0, validacion_1.esEstadoValido)(dato.estado) || !(0, validacion_1.esDificultadValida)(dato.dificultad))
            return undefined;
        const fechaCreacion = new Date(typeof dato.fechaCreacion === 'string' ? dato.fechaCreacion : '');
        const ultimaEdicion = new Date(typeof dato.ultimaEdicion === 'string' ? dato.ultimaEdicion : '');
        const fechaVencimiento = dato.fechaVencimiento
            ? new Date(String(dato.fechaVencimiento))
            : undefined;
        if (Number.isNaN(fechaCreacion.getTime()) || Number.isNaN(ultimaEdicion.getTime()))
            return undefined;
        if (fechaVencimiento && Number.isNaN(fechaVencimiento.getTime()))
            return undefined;
        return {
            id: dato.id,
            titulo,
            descripcion: typeof dato.descripcion === 'string' ? dato.descripcion.trim() : '',
            estado: dato.estado,
            fechaCreacion,
            ultimaEdicion,
            fechaVencimiento,
            dificultad: dato.dificultad,
        };
    }
    catch {
        return undefined;
    }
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
// Carga el archivo y conserva únicamente tareas válidas para la aplicación.
function leerTareas(ruta = exports.RUTA_TAREAS) {
    const contenido = leerContenidoJson(ruta);
    return contenido.map(convertirFechas).filter((tarea) => tarea !== undefined);
}
// Serializa todas las tareas con formato legible sin mutar la colección recibida.
function escribirTareas(tareas, ruta = exports.RUTA_TAREAS) {
    (0, node_fs_1.writeFileSync)(ruta, JSON.stringify(tareas, null, 2), 'utf8');
}
// Lee JSON con manejo seguro: devuelve una colección vacía ante errores.
//# sourceMappingURL=persistencia.js.map