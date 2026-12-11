"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mostrarListaTareas = mostrarListaTareas;
exports.mostrarMenuPrincipal = mostrarMenuPrincipal;
exports.mostrarEstadisticasEnConsola = mostrarEstadisticasEnConsola;
exports.mostrarMensaje = mostrarMensaje;
exports.mostrarError = mostrarError;
exports.mostrarMenuOrdenamiento = mostrarMenuOrdenamiento;
exports.mostrarMenuConsultas = mostrarMenuConsultas;
exports.mostrarCreacionIniciada = mostrarCreacionIniciada;
exports.mostrarTareaCreada = mostrarTareaCreada;
exports.mostrarTareaEliminada = mostrarTareaEliminada;
exports.mostrarTareasCargadas = mostrarTareasCargadas;
const dificultad_1 = require("../Estado/dificultad");
// Esta capa solo presenta información; no calcula ni modifica el dominio de tareas.
// Imprime una colección en formato legible, sin alterar sus elementos.
function mostrarListaTareas(lista) {
    if (lista.length === 0) {
        console.log('No hay tareas registradas.');
        return;
    }
    console.log('\nEstas son tus tareas:');
    lista.forEach((tarea, indice) => {
        var _a, _b;
        console.log(`\n${indice + 1}. ${tarea.titulo}`);
        console.log(`   ID: ${tarea.id}`);
        console.log(`   Estado: ${tarea.estado}`);
        console.log(`   Dificultad: ${(0, dificultad_1.mostrarDificultad)(tarea.dificultad)}`);
        console.log(`   Descripción: ${tarea.descripcion || 'Sin descripción'}`);
        console.log(`   Fecha de creación: ${tarea.fechaCreacion.toISOString().slice(0, 10)}`);
        console.log(`   Fecha de vencimiento: ${(_b = (_a = tarea.fechaVencimiento) === null || _a === void 0 ? void 0 : _a.toISOString().slice(0, 10)) !== null && _b !== void 0 ? _b : 'Sin fecha de vencimiento'}`);
    });
}
function mostrarMenuPrincipal() {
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
}
// Imprime el resultado de estadísticas calculado por la capa de negocio.
function mostrarEstadisticasEnConsola(estadisticas) {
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
function mostrarMensaje(mensaje) {
    console.log(mensaje);
}
function mostrarError(mensaje) {
    console.error(mensaje);
}
function mostrarMenuOrdenamiento() {
    console.log('\nOrdenar tareas por:');
    console.log('[1] - Título');
    console.log('[2] - Fecha de vencimiento');
    console.log('[3] - Fecha de creación');
    console.log('[4] - Dificultad');
}
function mostrarMenuConsultas() {
    console.log('\nConsultas e inferencias');
    console.log('[1] - Tareas de prioridad alta');
    console.log('[2] - Tareas relacionadas a una tarea');
    console.log('[3] - Tareas vencidas');
}
function mostrarCreacionIniciada() {
    console.log('Creando una nueva tarea...');
}
function mostrarTareaCreada(titulo) {
    console.log(`Tarea creada: ${titulo}`);
}
function mostrarTareaEliminada() {
    console.log('Tarea eliminada correctamente.');
}
function mostrarTareasCargadas(cantidad) {
    console.log(`Se han cargado ${cantidad} tareas.`);
}
//# sourceMappingURL=presentacion.js.map