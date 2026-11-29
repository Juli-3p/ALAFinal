"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const buscarTarea_1 = require("./Funciones/buscarTarea/buscarTarea");
const crearTarea_1 = require("./Funciones/crearTarea/crearTarea");
const verTarea_1 = require("./Funciones/verTarea/verTarea");
const persistencia_1 = require("./Funciones/persistencia/persistencia");
const estadisticas_1 = require("./Funciones/estadisticas/estadisticas");
const consultas_1 = require("./Funciones/consultas/consultas");
const dificultad_1 = require("./Estado/dificultad");
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
let tareas = (0, persistencia_1.leerTareas)(persistencia_1.RUTA_TAREAS);
function preguntar(mensaje) {
    return new Promise((resolve) => {
        rl.question(mensaje, (respuesta) => resolve(respuesta));
    });
}
function mostrarLista(lista) {
    if (lista.length === 0) {
        console.log('No hay tareas registradas.');
        return;
    }
    console.log('\nEstas son tus tareas:');
    lista.forEach((tarea, indice) => {
        var _a;
        console.log(`\n${indice + 1}. ${tarea.titulo}`);
        console.log(`   ID: ${tarea.id}`);
        console.log(`   Estado: ${tarea.estado}`);
        console.log(`   Dificultad: ${(0, dificultad_1.mostrarDificultad)(tarea.dificultad)}`);
        console.log(`   Descripción: ${tarea.descripcion || 'Sin descripción'}`);
        console.log(`   Fecha de creación: ${tarea.fechaCreacion.toISOString().slice(0, 10)}`);
        console.log(`   Fecha de vencimiento: ${((_a = tarea.fechaVencimiento) === null || _a === void 0 ? void 0 : _a.toISOString().slice(0, 10)) || 'Sin fecha de vencimiento'}`);
    });
}
function parsearFecha(valor) {
    const texto = valor.trim();
    if (!texto)
        return undefined;
    const fecha = new Date(`${texto}T00:00:00.000Z`);
    return Number.isNaN(fecha.getTime()) ? undefined : fecha;
}
async function crearTareaDesdePrompt(ahora) {
    console.log('Creando una nueva tarea...');
    const titulo = await preguntar('Ingrese el título: ');
    const descripcion = await preguntar('Ingrese la descripción: ');
    const estado = await preguntar('Ingrese el estado (pendiente, en_curso, terminada, cancelada): ');
    const dificultad = await preguntar('Ingrese la dificultad (facil, medio, dificil): ');
    const vencimiento = await preguntar('Ingrese la fecha de vencimiento (YYYY-MM-DD, opcional): ');
    const entrada = {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        estado: (0, crearTarea_1.normalizarEstado)(estado),
        dificultad: (0, crearTarea_1.normalizarDificultad)(dificultad),
        fechaCreacion: new Date(ahora),
        ultimaEdicion: new Date(ahora),
        fechaVencimiento: parsearFecha(vencimiento),
    };
    tareas = (0, crearTarea_1.crearTarea)(tareas, entrada);
    (0, persistencia_1.escribirTareas)(tareas, persistencia_1.RUTA_TAREAS);
    console.log(`Tarea creada: ${entrada.titulo}`);
}
async function buscarTareaDesdePrompt() {
    const busqueda = await preguntar('Ingrese el título o referencia a buscar: ');
    const resultados = (0, buscarTarea_1.buscarTarea)(tareas, busqueda);
    mostrarLista(resultados);
}
async function eliminarTareaDesdePrompt() {
    const id = await preguntar('Ingrese el ID de la tarea que desea eliminar: ');
    const cantidadAnterior = tareas.length;
    tareas = (0, crearTarea_1.eliminarTarea)(tareas, id);
    if (tareas.length === cantidadAnterior) {
        console.log('No se encontró una tarea con ese ID.');
        return;
    }
    (0, persistencia_1.escribirTareas)(tareas, persistencia_1.RUTA_TAREAS);
    console.log('Tarea eliminada correctamente.');
}
async function ordenarTareasDesdePrompt() {
    console.log('\nOrdenar tareas por:');
    console.log('[1] - Título');
    console.log('[2] - Fecha de vencimiento');
    console.log('[3] - Fecha de creación');
    console.log('[4] - Dificultad');
    const atributo = await preguntar('Seleccione un atributo: ');
    const direccionTexto = await preguntar('Dirección ([1] ascendente, [2] descendente): ');
    const direccion = direccionTexto.trim() === '2' ? 'desc' : 'asc';
    const criterios = {
        '1': 'titulo',
        '2': 'fechaVencimiento',
        '3': 'fechaCreacion',
        '4': 'dificultad',
    };
    const criterio = criterios[atributo.trim()];
    if (!criterio) {
        console.log('Atributo de ordenamiento inválido.');
        return;
    }
    mostrarLista((0, crearTarea_1.ordenarTareas)(tareas, criterio, direccion));
}
function mostrarEstadisticas() {
    const estadisticas = (0, estadisticas_1.obtenerEstadisticas)(tareas);
    console.log('\nEstadísticas de tareas');
    console.log(`Total: ${estadisticas.total}`);
    console.log('\nPor estado:');
    estadisticas.porEstado.forEach(({ categoria, cantidad, porcentaje }) => {
        console.log(`  ${categoria}: ${cantidad} (${porcentaje.toFixed(1)}%)`);
    });
    console.log('\nPor dificultad:');
    estadisticas.porDificultad.forEach(({ categoria, cantidad, porcentaje }) => {
        console.log(`  ${(0, dificultad_1.mostrarDificultad)(categoria)}: ${cantidad} (${porcentaje.toFixed(1)}%)`);
    });
}
async function mostrarConsultas() {
    var _a;
    console.log('\nConsultas e inferencias');
    console.log('[1] - Tareas de prioridad alta');
    console.log('[2] - Tareas relacionadas a una tarea');
    console.log('[3] - Tareas vencidas');
    const opcion = await preguntar('Seleccione una consulta: ');
    if (opcion.trim() === '1') {
        mostrarLista((0, consultas_1.obtenerTareasPrioridadAlta)(tareas));
    }
    else if (opcion.trim() === '2') {
        const referencia = await preguntar('Ingrese el ID o título de la tarea: ');
        const origen = (_a = tareas.find((tarea) => tarea.id === referencia.trim())) !== null && _a !== void 0 ? _a : (0, buscarTarea_1.buscarTarea)(tareas, referencia)[0];
        if (!origen) {
            console.log('No se encontró la tarea de referencia.');
            return;
        }
        mostrarLista((0, consultas_1.obtenerTareasRelacionadas)(tareas, origen));
    }
    else if (opcion.trim() === '3') {
        mostrarLista((0, consultas_1.obtenerTareasVencidas)(tareas));
    }
    else {
        console.log('Consulta inválida.');
    }
}
async function menu() {
    let opcion = 0;
    do {
        console.log('\nHola Usuario');
        console.log('¿Qué desea hacer?');
        console.log('--------------------------------');
        console.log('[1] - Ver tareas');
        console.log('[2] - Crear tarea');
        console.log('[3] - Buscar tarea');
        console.log('[4] - Eliminar tarea');
        console.log('[5] - Ordenar tareas');
        console.log('[6] - Ver estadísticas');
        console.log('[7] - Consultas e inferencias');
        console.log('[8] - Salir');
        const respuesta = await preguntar('Seleccione una opción: ');
        opcion = Number.parseInt(respuesta, 10);
        switch (opcion) {
            case 1:
                mostrarLista((0, verTarea_1.verTareas)(tareas, 'todas'));
                break;
            case 2:
                await crearTareaDesdePrompt(new Date());
                break;
            case 3:
                await buscarTareaDesdePrompt();
                break;
            case 4:
                await eliminarTareaDesdePrompt();
                break;
            case 5:
                await ordenarTareasDesdePrompt();
                break;
            case 6:
                mostrarEstadisticas();
                break;
            case 7:
                await mostrarConsultas();
                break;
            case 8:
                console.log('Saliendo del programa...');
                rl.close();
                break;
            default:
                console.log('Opción inválida, por favor seleccione una opción válida.');
        }
    } while (opcion !== 8);
}
async function iniciarAplicacion() {
    try {
        tareas = await (0, persistencia_1.leerTareas)();
        console.log(`Se han cargado ${tareas.length} tareas.`);
    }
    catch (error) {
        console.error('Error al leer el archivo de tareas:', error);
    }
    menu().catch((error) => {
        console.error('Ocurrió un error:', error);
        rl.close();
    });
}
iniciarAplicacion();
//# sourceMappingURL=app.js.map