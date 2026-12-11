"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarIdUnico = generarIdUnico;
exports.normalizarEstado = normalizarEstado;
exports.normalizarDificultad = normalizarDificultad;
exports.crearTarea = crearTarea;
exports.filtrarTareas = filtrarTareas;
exports.ordenarTareas = ordenarTareas;
exports.actualizarTarea = actualizarTarea;
exports.crearInstanciaTarea = crearInstanciaTarea;
exports.eliminarTarea = eliminarTarea;
const node_crypto_1 = require("node:crypto");
const tarea_1 = require("../../Tipos/tarea");
const validacion_1 = require("../validacion/validacion");
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
// Genera UUID hasta encontrar uno que no esté registrado en la colección actual.
function generarIdUnico(tareas) {
    let id;
    do {
        id = (0, node_crypto_1.randomUUID)();
    } while (tareas.some((tarea) => tarea.id === id));
    return id;
}
function esIdValido(id) {
    return UUID_REGEX.test(id) || /^\d+$/.test(id);
}
// Convierte variaciones del estado escrito por el usuario a valores canónicos.
function normalizarEstado(valor) {
    const clave = (valor !== null && valor !== void 0 ? valor : '').trim().toLowerCase().replace(/\s+/g, '_');
    if (clave === 'pendiente' || clave === 'p')
        return tarea_1.Estados.pendiente;
    if (clave === 'en_curso' || clave === 'en-curso' || clave === 'e')
        return tarea_1.Estados.en_curso;
    if (clave === 'terminada' || clave === 't')
        return tarea_1.Estados.terminada;
    if (clave === 'cancelada' || clave === 'c')
        return tarea_1.Estados.cancelada;
    return tarea_1.Estados.pendiente;
}
// Convierte la entrada de dificultad a uno de los tres niveles válidos.
function normalizarDificultad(valor) {
    const clave = (valor !== null && valor !== void 0 ? valor : '').trim().toLowerCase();
    if (clave === 'medio' || clave === 'm')
        return tarea_1.Dificultades.medio;
    if (clave === 'dificil' || clave === 'd')
        return tarea_1.Dificultades.dificil;
    return tarea_1.Dificultades.facil;
}
// Valida y normaliza el título obligatorio.
function obtenerTituloValido(datos) {
    var _a;
    const titulo = ((_a = datos.titulo) !== null && _a !== void 0 ? _a : '').trim();
    if (!titulo)
        throw new Error('El título de la tarea es obligatorio.');
    return titulo;
}
// Prepara copias independientes de las fechas proporcionadas.
function obtenerFechasTarea(datos) {
    const fechaCreacion = datos.fechaCreacion instanceof Date ? new Date(datos.fechaCreacion) : new Date();
    const ultimaEdicion = datos.ultimaEdicion instanceof Date ? new Date(datos.ultimaEdicion) : new Date(fechaCreacion);
    const fechaVencimiento = datos.fechaVencimiento instanceof Date ? new Date(datos.fechaVencimiento) : undefined;
    return { fechaCreacion, ultimaEdicion, fechaVencimiento };
}
// Conserva un ID válido disponible o genera uno nuevo.
function resolverIdTarea(tareas, datos) {
    var _a;
    const idSolicitado = (_a = datos.id) === null || _a === void 0 ? void 0 : _a.trim();
    const estaDisponible = idSolicitado
        && esIdValido(idSolicitado)
        && !tareas.some((tarea) => tarea.id === idSolicitado);
    return estaDisponible ? idSolicitado : generarIdUnico(tareas);
}
// Paradigma funcional: crea una colección nueva sin modificar la recibida; solo el ID usa aleatoriedad.
function crearTarea(tareas, datos) {
    const titulo = obtenerTituloValido(datos);
    const fechas = obtenerFechasTarea(datos);
    const id = resolverIdTarea(tareas, datos);
    const estado = typeof datos.estado === 'string' ? normalizarEstado(datos.estado) : tarea_1.Estados.pendiente;
    const dificultad = typeof datos.dificultad === 'string' ? normalizarDificultad(datos.dificultad) : tarea_1.Dificultades.facil;
    if (datos.estado !== undefined && typeof datos.estado !== 'string') {
        throw new Error('El estado debe ser texto.');
    }
    if (datos.estado !== undefined && !(0, validacion_1.esEntradaEstadoValida)(datos.estado)) {
        throw new Error('El estado de la tarea no es válido.');
    }
    if (datos.dificultad !== undefined && typeof datos.dificultad !== 'string') {
        throw new Error('La dificultad debe ser texto.');
    }
    if (datos.dificultad !== undefined && !(0, validacion_1.esEntradaDificultadValida)(datos.dificultad)) {
        throw new Error('La dificultad de la tarea no es válida.');
    }
    if (datos.descripcion !== undefined && typeof datos.descripcion !== 'string') {
        throw new Error('La descripción debe ser texto.');
    }
    const nuevaTarea = Object.freeze({
        id,
        titulo,
        descripcion: typeof datos.descripcion === 'string' ? datos.descripcion.trim() : '',
        estado,
        dificultad,
        fechaCreacion: fechas.fechaCreacion,
        ultimaEdicion: fechas.ultimaEdicion,
        fechaVencimiento: fechas.fechaVencimiento,
    });
    return [...tareas, nuevaTarea];
}
function filtrarTareas(tareas, filtro = 'todas') {
    const filtroNormalizado = filtro.trim().toLowerCase();
    if (!filtroNormalizado || filtroNormalizado === 'todas') {
        return [...tareas];
    }
    // Paradigma funcional: filtra una colección de entrada de solo lectura y devuelve resultados nuevos.
    const estadoSeleccionado = normalizarEstado(filtroNormalizado);
    return tareas.filter((tarea) => tarea.estado === estadoSeleccionado);
}
// Paradigma funcional: ordena una copia para preservar el arreglo de entrada.
function ordenarTareas(tareas, criterio = 'fechaCreacion', direccion = 'asc') {
    const copia = [...tareas];
    const valor = (tarea) => {
        var _a, _b;
        switch (criterio) {
            case 'titulo':
                return tarea.titulo.toLowerCase();
            case 'estado':
                return tarea.estado;
            case 'dificultad': {
                const pesos = {
                    facil: 1,
                    medio: 2,
                    dificil: 3,
                };
                return pesos[tarea.dificultad];
            }
            case 'fechaVencimiento':
                return (_b = (_a = tarea.fechaVencimiento) === null || _a === void 0 ? void 0 : _a.getTime()) !== null && _b !== void 0 ? _b : Number.MAX_SAFE_INTEGER;
            case 'fechaCreacion':
            default:
                return tarea.fechaCreacion.getTime();
        }
    };
    copia.sort((a, b) => {
        const izquierda = valor(a);
        const derecha = valor(b);
        const comparacion = typeof izquierda === 'number' && typeof derecha === 'number'
            ? izquierda - derecha
            : String(izquierda).localeCompare(String(derecha), undefined, { numeric: true, sensitivity: 'base' });
        return direccion === 'asc' ? comparacion : -comparacion;
    });
    return copia;
}
function actualizarTarea(tareas, id, cambios) {
    // map produce una lista nueva y cada tarea coincidente se reemplaza por otra copia.
    return tareas.map((tarea) => {
        var _a;
        if (tarea.id !== id) {
            return tarea;
        }
        const tareaActualizada = Object.freeze({
            ...tarea,
            ...cambios,
            descripcion: (_a = cambios.descripcion) !== null && _a !== void 0 ? _a : tarea.descripcion,
            estado: cambios.estado ? normalizarEstado(String(cambios.estado)) : tarea.estado,
            dificultad: cambios.dificultad ? normalizarDificultad(String(cambios.dificultad)) : tarea.dificultad,
            fechaVencimiento: cambios.fechaVencimiento instanceof Date ? new Date(cambios.fechaVencimiento) : tarea.fechaVencimiento,
            ultimaEdicion: cambios.ultimaEdicion instanceof Date ? new Date(cambios.ultimaEdicion) : tarea.ultimaEdicion,
        });
        return tareaActualizada;
    });
}
function crearInstanciaTarea(datos) {
    const tarea = crearTarea([], datos);
    const [primeraTarea] = tarea;
    if (!primeraTarea) {
        throw new Error('No se pudo crear la instancia de la tarea.');
    }
    return primeraTarea;
}
function eliminarTarea(tareas, id) {
    const idNormalizado = id.trim();
    if (!idNormalizado) {
        return [...tareas];
    }
    // filter devuelve una lista nueva y deja intacta la lista original.
    return tareas.filter((tarea) => tarea.id !== idNormalizado);
}
exports.default = crearTarea;
//# sourceMappingURL=crearTarea.js.map