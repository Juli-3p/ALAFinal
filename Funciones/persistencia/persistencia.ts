import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { Tarea } from '../../Tipos/tarea';

export const RUTA_TAREAS = resolve(process.cwd(), 'tareas.json');

function convertirFechas(valor: unknown): Tarea | undefined {
  if (!valor || typeof valor !== 'object') {
    return undefined;
  }

  const dato = valor as Record<string, unknown>;
  if (typeof dato.id !== 'string' || typeof dato.titulo !== 'string') {
    return undefined;
  }

  const fechaCreacion = new Date(String(dato.fechaCreacion ?? ''));
  const ultimaEdicion = new Date(String(dato.ultimaEdicion ?? ''));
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
    estado: dato.estado as Tarea['estado'],
    fechaCreacion,
    ultimaEdicion,
    fechaVencimiento,
    dificultad: dato.dificultad as Tarea['dificultad'],
  };
}

export function leerTareas(ruta: string = RUTA_TAREAS): Tarea[] {
  if (!existsSync(ruta)) {
    return [];
  }

  try {
    const contenido = JSON.parse(readFileSync(ruta, 'utf8')) as unknown;
    if (!Array.isArray(contenido)) {
      return [];
    }

    return contenido
      .map(convertirFechas)
      .filter((tarea): tarea is Tarea => tarea !== undefined);
  } catch {
    return [];
  }
}

export function escribirTareas(tareas: readonly Tarea[], ruta: string = RUTA_TAREAS): void {
  writeFileSync(ruta, JSON.stringify(tareas, null, 2), 'utf8');
}

export const cargarTareas = leerTareas;
export const guardarTareas = escribirTareas;
export const persistirTareas = escribirTareas;
