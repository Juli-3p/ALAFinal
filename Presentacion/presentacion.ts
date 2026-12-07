import type { Tarea } from '../Tipos/tarea';
import { mostrarDificultad } from '../Estado/dificultad';

// Esta capa solo presenta información; no calcula ni modifica el dominio de tareas.

// Imprime una colección en formato legible, sin alterar sus elementos.
export function mostrarListaTareas(lista: readonly Tarea[]): void {
  if (lista.length === 0) {
    console.log('No hay tareas registradas.');
    return;
  }

  console.log('\nEstas son tus tareas:');
  lista.forEach((tarea, indice) => {
    console.log(`\n${indice + 1}. ${tarea.titulo}`);
    console.log(`   ID: ${tarea.id}`);
    console.log(`   Estado: ${tarea.estado}`);
    console.log(`   Dificultad: ${mostrarDificultad(tarea.dificultad)}`);
    console.log(`   Descripción: ${tarea.descripcion || 'Sin descripción'}`);
    console.log(`   Fecha de creación: ${tarea.fechaCreacion.toISOString().slice(0, 10)}`);
    console.log(`   Fecha de vencimiento: ${tarea.fechaVencimiento?.toISOString().slice(0, 10) ?? 'Sin fecha de vencimiento'}`);
  });
}

export function mostrarMenuPrincipal(): void {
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
export function mostrarEstadisticasEnConsola(estadisticas: {
  total: number;
  porEstado: readonly { categoria: string; cantidad: number; porcentaje: number }[];
  porDificultad: readonly { categoria: 'facil' | 'medio' | 'dificil'; cantidad: number; porcentaje: number }[];
}): void {
  console.log('\nEstadísticas de tareas');
  console.log(`Total: ${estadisticas.total}`);
  console.log('\nPor estado:');
  estadisticas.porEstado.forEach(({ categoria, cantidad, porcentaje }) => {
    console.log(`  ${categoria}: ${cantidad} (${porcentaje.toFixed(1)}%)`);
  });
  console.log('\nPor dificultad:');
  estadisticas.porDificultad.forEach(({ categoria, cantidad, porcentaje }) => {
    console.log(`  ${mostrarDificultad(categoria)}: ${cantidad} (${porcentaje.toFixed(1)}%)`);
  });
}

export function mostrarMensaje(mensaje: string): void {
  console.log(mensaje);
}

export function mostrarError(mensaje: string): void {
  console.error(mensaje);
}

export function mostrarMenuOrdenamiento(): void {
  console.log('\nOrdenar tareas por:');
  console.log('[1] - Título');
  console.log('[2] - Fecha de vencimiento');
  console.log('[3] - Fecha de creación');
  console.log('[4] - Dificultad');
}

export function mostrarMenuConsultas(): void {
  console.log('\nConsultas e inferencias');
  console.log('[1] - Tareas de prioridad alta');
  console.log('[2] - Tareas relacionadas a una tarea');
  console.log('[3] - Tareas vencidas');
}

export function mostrarCreacionIniciada(): void {
  console.log('Creando una nueva tarea...');
}

export function mostrarTareaCreada(titulo: string): void {
  console.log(`Tarea creada: ${titulo}`);
}

export function mostrarTareaEliminada(): void {
  console.log('Tarea eliminada correctamente.');
}

export function mostrarTareasCargadas(cantidad: number): void {
  console.log(`Se han cargado ${cantidad} tareas.`);
}
