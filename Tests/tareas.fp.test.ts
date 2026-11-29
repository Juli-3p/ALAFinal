import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  crearTarea,
  filtrarTareas,
  ordenarTareas,
  actualizarTarea,
  eliminarTarea,
  normalizarEstado,
  normalizarDificultad,
} from '../Funciones/crearTarea/crearTarea';
import { leerTareas, escribirTareas } from '../Funciones/persistencia/persistencia';
import { obtenerEstadisticas, obtenerTotalTareas } from '../Funciones/estadisticas/estadisticas';
import {
  obtenerTareasPrioridadAlta,
  obtenerTareasRelacionadas,
  obtenerTareasVencidas,
} from '../Funciones/consultas/consultas';
import { mostrarDificultad } from '../Estado/dificultad';

import type { Tarea } from '../Tipos/tarea';

const baseDate = new Date('2026-01-10T00:00:00.000Z');
const baseDate2 = new Date('2026-01-11T00:00:00.000Z');

const tarea1: Tarea = {
  id: '10000000-0000-4000-8000-000000000001',
  titulo: 'Preparar entrega',
  descripcion: 'Revisar informe final',
  estado: 'pendiente',
  fechaCreacion: baseDate,
  ultimaEdicion: baseDate,
  fechaVencimiento: new Date('2026-01-15T00:00:00.000Z'),
  dificultad: 'facil',
};

const tarea2: Tarea = {
  id: '20000000-0000-4000-8000-000000000002',
  titulo: 'Revisar pruebas',
  descripcion: 'Validar casos de borde',
  estado: 'en_curso',
  fechaCreacion: baseDate2,
  ultimaEdicion: baseDate2,
  fechaVencimiento: new Date('2026-01-20T00:00:00.000Z'),
  dificultad: 'medio',
};

test('normaliza estado y dificultad de forma determinista', () => {
  assert.equal(normalizarEstado('en curso'), 'en_curso');
  assert.equal(normalizarEstado('TERMINADA'), 'terminada');
  assert.equal(normalizarDificultad('DIFICIL'), 'dificil');
  assert.equal(normalizarDificultad('cualquiera'), 'facil');
});

test('crea una tarea nueva sin mutar la lista original', () => {
  const tareasIniciales: Tarea[] = [tarea1];
  const nueva = crearTarea(tareasIniciales, {
    titulo: 'Subir cambios',
    descripcion: 'Empujar al repositorio',
    estado: 'terminada',
    dificultad: 'dificil',
    fechaCreacion: new Date('2026-01-12T00:00:00.000Z'),
    ultimaEdicion: new Date('2026-01-12T00:00:00.000Z'),
    fechaVencimiento: new Date('2026-01-14T00:00:00.000Z'),
  });

  assert.equal(tareasIniciales.length, 1);
  assert.equal(nueva.length, 2);
  assert.ok(nueva[1]);
  assert.equal(nueva[1]?.titulo, 'Subir cambios');
  assert.ok(tareasIniciales[0]);
  assert.equal(tareasIniciales[0]?.titulo, 'Preparar entrega');
});

test('cada tarea creada tiene un ID único válido', () => {
  const primera = crearTarea([], { titulo: 'Primera', id: '42' });
  const segunda = crearTarea(primera, { titulo: 'Segunda', id: '42' });

  assert.notEqual(primera[0]?.id, segunda[1]?.id);
  assert.match(segunda[1]?.id ?? '', /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  assert.equal(new Set(segunda.map((tarea) => tarea.id)).size, 2);
});

test('filtra y ordena tareas sin mutar el arreglo original', () => {
  const tareas = [tarea1, tarea2];
  const filtradas = filtrarTareas(tareas, 'pendiente');
  const ordenadas = ordenarTareas(tareas, 'titulo');

  assert.deepEqual(filtradas, [tarea1]);
  assert.ok(ordenadas[0]);
  assert.ok(ordenadas[1]);
  assert.equal(ordenadas[0]?.titulo, 'Preparar entrega');
  assert.equal(ordenadas[1]?.titulo, 'Revisar pruebas');
  assert.equal(tareas.length, 2);
});

test('actualiza una tarea generando una nueva copia inmutable', () => {
  const actualizada = actualizarTarea([tarea1, tarea2], '10000000-0000-4000-8000-000000000001', {
    descripcion: 'Revisado y corregido',
    estado: 'en_curso',
    ultimaEdicion: new Date('2026-01-13T00:00:00.000Z'),
  });

  assert.ok(actualizada[0]);
  assert.ok(actualizada[1]);
  assert.equal(actualizada[0]?.descripcion, 'Revisado y corregido');
  assert.equal(actualizada[0]?.estado, 'en_curso');
  assert.equal(actualizada[1]?.titulo, 'Revisar pruebas');
  assert.equal(tarea1.estado, 'pendiente');
});

test('elimina una tarea sin mutar el arreglo original', () => {
  const tareas = [tarea1, tarea2];
  const eliminadas = eliminarTarea(tareas, '10000000-0000-4000-8000-000000000001');

  assert.deepEqual(eliminadas, [tarea2]);
  assert.equal(tareas.length, 2);
});

test('elimina una tarea físicamente sin mutar la lista original', () => {
  const tareas = [tarea1, tarea2];
  const eliminada = eliminarTarea(tareas, tarea1.id);

  assert.equal(tareas.length, 2);
  assert.deepEqual(eliminada, [tarea2]);
  assert.equal(eliminarTarea(tareas, 'id-inexistente').length, 2);
});

test('lee y escribe tareas en un archivo JSON', () => {
  const directorioTemporal = mkdtempSync(join(tmpdir(), 'tareas-'));
  const rutaArchivo = join(directorioTemporal, 'tareas.json');

  escribirTareas([], rutaArchivo);
  let tareasLeidas = leerTareas(rutaArchivo);

  assert.equal(tareasLeidas.length, 0);

  escribirTareas([tarea1, tarea2], rutaArchivo);
  tareasLeidas = leerTareas(rutaArchivo);

  assert.equal(tareasLeidas.length, 2);
  assert.equal(tareasLeidas[0]?.titulo, 'Preparar entrega');
  assert.equal(tareasLeidas[1]?.titulo, 'Revisar pruebas');

  rmSync(directorioTemporal, { recursive: true, force: true });
});

test('persiste tareas en JSON y las vuelve a leer', () => {
  const directorio = mkdtempSync(join(tmpdir(), 'tareas-test-'));
  const ruta = join(directorio, 'tareas.json');

  try {
    escribirTareas([tarea1, tarea2], ruta);
    const cargadas = leerTareas(ruta);

    assert.equal(cargadas.length, 2);
    assert.equal(cargadas[0]?.id, tarea1.id);
    assert.ok(cargadas[0]?.fechaCreacion instanceof Date);
  } finally {
    rmSync(directorio, { recursive: true, force: true });
  }
});

test('ordena por título, vencimiento, creación y dificultad', () => {
  const tareas = [tarea2, tarea1];

  assert.deepEqual(ordenarTareas(tareas, 'titulo').map((t) => t.titulo), [
    'Preparar entrega',
    'Revisar pruebas',
  ]);
  assert.deepEqual(ordenarTareas(tareas, 'fechaVencimiento').map((t) => t.titulo), [
    'Preparar entrega',
    'Revisar pruebas',
  ]);
  assert.deepEqual(ordenarTareas(tareas, 'fechaCreacion').map((t) => t.titulo), [
    'Preparar entrega',
    'Revisar pruebas',
  ]);
  assert.deepEqual(ordenarTareas(tareas, 'dificultad').map((t) => t.dificultad), [
    'facil',
    'medio',
  ]);

  assert.equal(ordenarTareas(tareas, 'titulo', 'desc')[0]?.titulo, 'Revisar pruebas');
});

test('calcula total y estadísticas por estado y dificultad', () => {
  const tareas = [tarea1, tarea2];
  const estadisticas = obtenerEstadisticas(tareas);

  assert.equal(obtenerTotalTareas(tareas), 2);
  assert.equal(estadisticas.total, 2);

  assert.equal(estadisticas.porEstado.find((item) => item.categoria === 'pendiente')?.cantidad, 1);
  assert.equal(estadisticas.porEstado.find((item) => item.categoria === 'pendiente')?.porcentaje, 50);
  assert.equal(estadisticas.porEstado.find((item) => item.categoria === 'cancelada')?.cantidad, 0);

  assert.equal(estadisticas.porDificultad.find((item) => item.categoria === 'facil')?.cantidad, 1);
  assert.equal(estadisticas.porDificultad.find((item) => item.categoria === 'medio')?.porcentaje, 50);
  assert.equal(estadisticas.porDificultad.find((item) => item.categoria === 'dificil')?.cantidad, 0);
});

test('las estadísticas de una lista vacía tienen cero porcentajes', () => {
  const estadisticas = obtenerEstadisticas([]);

  assert.equal(estadisticas.total, 0);
  assert.ok(estadisticas.porEstado.every((item) => item.cantidad === 0 && item.porcentaje === 0));
  assert.ok(estadisticas.porDificultad.every((item) => item.cantidad === 0 && item.porcentaje === 0));
});

test('consulta tareas de prioridad alta, relacionadas y vencidas', () => {
  const alta: Tarea = { ...tarea1, id: 'alta', descripcion: 'Preparar entrega Java', dificultad: 'dificil' };
  const relacionada: Tarea = { ...tarea2, id: 'relacionada', titulo: 'Ejercicios Java', descripcion: 'Practicar Java', dificultad: 'medio' };
  const vencida: Tarea = { ...tarea2, id: 'vencida', fechaVencimiento: new Date('2025-01-01T00:00:00.000Z') };
  const tareas = [alta, relacionada, vencida];

  assert.deepEqual(obtenerTareasPrioridadAlta(tareas), [alta]);
  assert.deepEqual(obtenerTareasRelacionadas(tareas, alta), [relacionada]);
  assert.deepEqual(obtenerTareasVencidas(tareas, new Date('2026-01-01T00:00:00.000Z')), [vencida]);
  assert.deepEqual(obtenerTareasRelacionadas(tareas, 'id-inexistente'), []);
});

test('muestra la dificultad con caracteres decorativos', () => {
  assert.equal(mostrarDificultad('facil'), '★☆☆ Fácil');
  assert.equal(mostrarDificultad('medio'), '★★☆ Medio');
  assert.equal(mostrarDificultad('dificil'), '★★★ Difícil');
});
