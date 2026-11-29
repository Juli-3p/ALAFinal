"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const node_fs_1 = require("node:fs");
const node_os_1 = require("node:os");
const node_path_1 = require("node:path");
const crearTarea_1 = require("../Funciones/crearTarea/crearTarea");
const persistencia_1 = require("../Funciones/persistencia/persistencia");
const estadisticas_1 = require("../Funciones/estadisticas/estadisticas");
const consultas_1 = require("../Funciones/consultas/consultas");
const dificultad_1 = require("../Estado/dificultad");
const baseDate = new Date('2026-01-10T00:00:00.000Z');
const baseDate2 = new Date('2026-01-11T00:00:00.000Z');
const tarea1 = {
    id: '10000000-0000-4000-8000-000000000001',
    titulo: 'Preparar entrega',
    descripcion: 'Revisar informe final',
    estado: 'pendiente',
    fechaCreacion: baseDate,
    ultimaEdicion: baseDate,
    fechaVencimiento: new Date('2026-01-15T00:00:00.000Z'),
    dificultad: 'facil',
};
const tarea2 = {
    id: '20000000-0000-4000-8000-000000000002',
    titulo: 'Revisar pruebas',
    descripcion: 'Validar casos de borde',
    estado: 'en_curso',
    fechaCreacion: baseDate2,
    ultimaEdicion: baseDate2,
    fechaVencimiento: new Date('2026-01-20T00:00:00.000Z'),
    dificultad: 'medio',
};
(0, node_test_1.default)('normaliza estado y dificultad de forma determinista', () => {
    strict_1.default.equal((0, crearTarea_1.normalizarEstado)('en curso'), 'en_curso');
    strict_1.default.equal((0, crearTarea_1.normalizarEstado)('TERMINADA'), 'terminada');
    strict_1.default.equal((0, crearTarea_1.normalizarDificultad)('DIFICIL'), 'dificil');
    strict_1.default.equal((0, crearTarea_1.normalizarDificultad)('cualquiera'), 'facil');
});
(0, node_test_1.default)('crea una tarea nueva sin mutar la lista original', () => {
    var _a, _b;
    const tareasIniciales = [tarea1];
    const nueva = (0, crearTarea_1.crearTarea)(tareasIniciales, {
        titulo: 'Subir cambios',
        descripcion: 'Empujar al repositorio',
        estado: 'terminada',
        dificultad: 'dificil',
        fechaCreacion: new Date('2026-01-12T00:00:00.000Z'),
        ultimaEdicion: new Date('2026-01-12T00:00:00.000Z'),
        fechaVencimiento: new Date('2026-01-14T00:00:00.000Z'),
    });
    strict_1.default.equal(tareasIniciales.length, 1);
    strict_1.default.equal(nueva.length, 2);
    strict_1.default.ok(nueva[1]);
    strict_1.default.equal((_a = nueva[1]) === null || _a === void 0 ? void 0 : _a.titulo, 'Subir cambios');
    strict_1.default.ok(tareasIniciales[0]);
    strict_1.default.equal((_b = tareasIniciales[0]) === null || _b === void 0 ? void 0 : _b.titulo, 'Preparar entrega');
});
(0, node_test_1.default)('cada tarea creada tiene un ID único válido', () => {
    var _a, _b, _c;
    var _d;
    const primera = (0, crearTarea_1.crearTarea)([], { titulo: 'Primera', id: '42' });
    const segunda = (0, crearTarea_1.crearTarea)(primera, { titulo: 'Segunda', id: '42' });
    strict_1.default.notEqual((_a = primera[0]) === null || _a === void 0 ? void 0 : _a.id, (_b = segunda[1]) === null || _b === void 0 ? void 0 : _b.id);
    strict_1.default.match((_d = (_c = segunda[1]) === null || _c === void 0 ? void 0 : _c.id) !== null && _d !== void 0 ? _d : '', /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    strict_1.default.equal(new Set(segunda.map((tarea) => tarea.id)).size, 2);
});
(0, node_test_1.default)('filtra y ordena tareas sin mutar el arreglo original', () => {
    var _a, _b;
    const tareas = [tarea1, tarea2];
    const filtradas = (0, crearTarea_1.filtrarTareas)(tareas, 'pendiente');
    const ordenadas = (0, crearTarea_1.ordenarTareas)(tareas, 'titulo');
    strict_1.default.deepEqual(filtradas, [tarea1]);
    strict_1.default.ok(ordenadas[0]);
    strict_1.default.ok(ordenadas[1]);
    strict_1.default.equal((_a = ordenadas[0]) === null || _a === void 0 ? void 0 : _a.titulo, 'Preparar entrega');
    strict_1.default.equal((_b = ordenadas[1]) === null || _b === void 0 ? void 0 : _b.titulo, 'Revisar pruebas');
    strict_1.default.equal(tareas.length, 2);
});
(0, node_test_1.default)('actualiza una tarea generando una nueva copia inmutable', () => {
    var _a, _b, _c;
    const actualizada = (0, crearTarea_1.actualizarTarea)([tarea1, tarea2], '10000000-0000-4000-8000-000000000001', {
        descripcion: 'Revisado y corregido',
        estado: 'en_curso',
        ultimaEdicion: new Date('2026-01-13T00:00:00.000Z'),
    });
    strict_1.default.ok(actualizada[0]);
    strict_1.default.ok(actualizada[1]);
    strict_1.default.equal((_a = actualizada[0]) === null || _a === void 0 ? void 0 : _a.descripcion, 'Revisado y corregido');
    strict_1.default.equal((_b = actualizada[0]) === null || _b === void 0 ? void 0 : _b.estado, 'en_curso');
    strict_1.default.equal((_c = actualizada[1]) === null || _c === void 0 ? void 0 : _c.titulo, 'Revisar pruebas');
    strict_1.default.equal(tarea1.estado, 'pendiente');
});
(0, node_test_1.default)('elimina una tarea sin mutar el arreglo original', () => {
    const tareas = [tarea1, tarea2];
    const eliminadas = (0, crearTarea_1.eliminarTarea)(tareas, '10000000-0000-4000-8000-000000000001');
    strict_1.default.deepEqual(eliminadas, [tarea2]);
    strict_1.default.equal(tareas.length, 2);
});
(0, node_test_1.default)('elimina una tarea físicamente sin mutar la lista original', () => {
    const tareas = [tarea1, tarea2];
    const eliminada = (0, crearTarea_1.eliminarTarea)(tareas, tarea1.id);
    strict_1.default.equal(tareas.length, 2);
    strict_1.default.deepEqual(eliminada, [tarea2]);
    strict_1.default.equal((0, crearTarea_1.eliminarTarea)(tareas, 'id-inexistente').length, 2);
});
(0, node_test_1.default)('lee y escribe tareas en un archivo JSON', () => {
    var _a, _b;
    const directorioTemporal = (0, node_fs_1.mkdtempSync)((0, node_path_1.join)((0, node_os_1.tmpdir)(), 'tareas-'));
    const rutaArchivo = (0, node_path_1.join)(directorioTemporal, 'tareas.json');
    (0, persistencia_1.escribirTareas)([], rutaArchivo);
    let tareasLeidas = (0, persistencia_1.leerTareas)(rutaArchivo);
    strict_1.default.equal(tareasLeidas.length, 0);
    (0, persistencia_1.escribirTareas)([tarea1, tarea2], rutaArchivo);
    tareasLeidas = (0, persistencia_1.leerTareas)(rutaArchivo);
    strict_1.default.equal(tareasLeidas.length, 2);
    strict_1.default.equal((_a = tareasLeidas[0]) === null || _a === void 0 ? void 0 : _a.titulo, 'Preparar entrega');
    strict_1.default.equal((_b = tareasLeidas[1]) === null || _b === void 0 ? void 0 : _b.titulo, 'Revisar pruebas');
    (0, node_fs_1.rmSync)(directorioTemporal, { recursive: true, force: true });
});
(0, node_test_1.default)('persiste tareas en JSON y las vuelve a leer', () => {
    var _a, _b;
    const directorio = (0, node_fs_1.mkdtempSync)((0, node_path_1.join)((0, node_os_1.tmpdir)(), 'tareas-test-'));
    const ruta = (0, node_path_1.join)(directorio, 'tareas.json');
    try {
        (0, persistencia_1.escribirTareas)([tarea1, tarea2], ruta);
        const cargadas = (0, persistencia_1.leerTareas)(ruta);
        strict_1.default.equal(cargadas.length, 2);
        strict_1.default.equal((_a = cargadas[0]) === null || _a === void 0 ? void 0 : _a.id, tarea1.id);
        strict_1.default.ok(((_b = cargadas[0]) === null || _b === void 0 ? void 0 : _b.fechaCreacion) instanceof Date);
    }
    finally {
        (0, node_fs_1.rmSync)(directorio, { recursive: true, force: true });
    }
});
(0, node_test_1.default)('ordena por título, vencimiento, creación y dificultad', () => {
    var _a;
    const tareas = [tarea2, tarea1];
    strict_1.default.deepEqual((0, crearTarea_1.ordenarTareas)(tareas, 'titulo').map((t) => t.titulo), [
        'Preparar entrega',
        'Revisar pruebas',
    ]);
    strict_1.default.deepEqual((0, crearTarea_1.ordenarTareas)(tareas, 'fechaVencimiento').map((t) => t.titulo), [
        'Preparar entrega',
        'Revisar pruebas',
    ]);
    strict_1.default.deepEqual((0, crearTarea_1.ordenarTareas)(tareas, 'fechaCreacion').map((t) => t.titulo), [
        'Preparar entrega',
        'Revisar pruebas',
    ]);
    strict_1.default.deepEqual((0, crearTarea_1.ordenarTareas)(tareas, 'dificultad').map((t) => t.dificultad), [
        'facil',
        'medio',
    ]);
    strict_1.default.equal((_a = (0, crearTarea_1.ordenarTareas)(tareas, 'titulo', 'desc')[0]) === null || _a === void 0 ? void 0 : _a.titulo, 'Revisar pruebas');
});
(0, node_test_1.default)('calcula total y estadísticas por estado y dificultad', () => {
    var _a, _b, _c, _d, _e, _f;
    const tareas = [tarea1, tarea2];
    const estadisticas = (0, estadisticas_1.obtenerEstadisticas)(tareas);
    strict_1.default.equal((0, estadisticas_1.obtenerTotalTareas)(tareas), 2);
    strict_1.default.equal(estadisticas.total, 2);
    strict_1.default.equal((_a = estadisticas.porEstado.find((item) => item.categoria === 'pendiente')) === null || _a === void 0 ? void 0 : _a.cantidad, 1);
    strict_1.default.equal((_b = estadisticas.porEstado.find((item) => item.categoria === 'pendiente')) === null || _b === void 0 ? void 0 : _b.porcentaje, 50);
    strict_1.default.equal((_c = estadisticas.porEstado.find((item) => item.categoria === 'cancelada')) === null || _c === void 0 ? void 0 : _c.cantidad, 0);
    strict_1.default.equal((_d = estadisticas.porDificultad.find((item) => item.categoria === 'facil')) === null || _d === void 0 ? void 0 : _d.cantidad, 1);
    strict_1.default.equal((_e = estadisticas.porDificultad.find((item) => item.categoria === 'medio')) === null || _e === void 0 ? void 0 : _e.porcentaje, 50);
    strict_1.default.equal((_f = estadisticas.porDificultad.find((item) => item.categoria === 'dificil')) === null || _f === void 0 ? void 0 : _f.cantidad, 0);
});
(0, node_test_1.default)('las estadísticas de una lista vacía tienen cero porcentajes', () => {
    const estadisticas = (0, estadisticas_1.obtenerEstadisticas)([]);
    strict_1.default.equal(estadisticas.total, 0);
    strict_1.default.ok(estadisticas.porEstado.every((item) => item.cantidad === 0 && item.porcentaje === 0));
    strict_1.default.ok(estadisticas.porDificultad.every((item) => item.cantidad === 0 && item.porcentaje === 0));
});
(0, node_test_1.default)('consulta tareas de prioridad alta, relacionadas y vencidas', () => {
    const alta = { ...tarea1, id: 'alta', descripcion: 'Preparar entrega Java', dificultad: 'dificil' };
    const relacionada = { ...tarea2, id: 'relacionada', titulo: 'Ejercicios Java', descripcion: 'Practicar Java', dificultad: 'medio' };
    const vencida = { ...tarea2, id: 'vencida', fechaVencimiento: new Date('2025-01-01T00:00:00.000Z') };
    const tareas = [alta, relacionada, vencida];
    strict_1.default.deepEqual((0, consultas_1.obtenerTareasPrioridadAlta)(tareas), [alta]);
    strict_1.default.deepEqual((0, consultas_1.obtenerTareasRelacionadas)(tareas, alta), [relacionada]);
    strict_1.default.deepEqual((0, consultas_1.obtenerTareasVencidas)(tareas, new Date('2026-01-01T00:00:00.000Z')), [vencida]);
    strict_1.default.deepEqual((0, consultas_1.obtenerTareasRelacionadas)(tareas, 'id-inexistente'), []);
});
(0, node_test_1.default)('muestra la dificultad con caracteres decorativos', () => {
    strict_1.default.equal((0, dificultad_1.mostrarDificultad)('facil'), '★☆☆ Fácil');
    strict_1.default.equal((0, dificultad_1.mostrarDificultad)('medio'), '★★☆ Medio');
    strict_1.default.equal((0, dificultad_1.mostrarDificultad)('dificil'), '★★★ Difícil');
});
//# sourceMappingURL=tareas.fp.test.js.map