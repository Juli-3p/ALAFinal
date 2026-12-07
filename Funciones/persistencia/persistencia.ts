import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { Tarea } from '../../Tipos/tarea';
import { esDificultadValida, esEstadoValido, validarTitulo } from '../validacion/validacion';

export const RUTA_TAREAS = resolve(process.cwd(), 'tareas.json');

function convertirFechas(valor: unknown): Tarea | undefined {
  if (!valor || typeof valor !== 'object') return undefined;

  const dato = valor as Record<string, unknown>;
  if (typeof dato.id !== 'string' || !dato.id.trim()) return undefined;

  try {
    const titulo = validarTitulo(dato.titulo);
    if (!esEstadoValido(dato.estado) || !esDificultadValida(dato.dificultad)) return undefined;

    const fechaCreacion = new Date(typeof dato.fechaCreacion === 'string' ? dato.fechaCreacion : '');
    const ultimaEdicion = new Date(typeof dato.ultimaEdicion === 'string' ? dato.ultimaEdicion : '');
    const fechaVencimiento = dato.fechaVencimiento
      ? new Date(String(dato.fechaVencimiento))
      : undefined;

    if (Number.isNaN(fechaCreacion.getTime()) || Number.isNaN(ultimaEdicion.getTime())) return undefined;
    if (fechaVencimiento && Number.isNaN(fechaVencimiento.getTime())) return undefined;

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
  } catch {
    return undefined;
  }
}

// Lee y valida que el contenido raíz sea una colección JSON.
function leerContenidoJson(ruta: string): unknown[] {
  if (!existsSync(ruta)) {
    return [];
  }

  try {
    const contenido = JSON.parse(readFileSync(ruta, 'utf8')) as unknown;
    if (!Array.isArray(contenido)) {
      return [];
    }

    return contenido;
  } catch {
    return [];
  }
}

// Lee el archivo completo; si no existe o está dañado, devuelve una colección vacía.
// Carga el archivo y conserva únicamente tareas válidas para la aplicación.
export function leerTareas(ruta: string = RUTA_TAREAS): Tarea[] {
  const contenido = leerContenidoJson(ruta);

  return contenido.map(convertirFechas).filter((tarea): tarea is Tarea => tarea !== undefined);
}

// Serializa todas las tareas con formato legible sin mutar la colección recibida.
export function escribirTareas(tareas: readonly Tarea[], ruta: string = RUTA_TAREAS): void {
  writeFileSync(ruta, JSON.stringify(tareas, null, 2), 'utf8');
}

// Lee JSON con manejo seguro: devuelve una colección vacía ante errores.
