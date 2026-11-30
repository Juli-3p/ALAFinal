import type { Tarea, TareaInput } from '../Tipos/tarea';
import { crearTarea, normalizarEstado } from '../Funciones/crearTarea/crearTarea';
import { esEntradaEstadoValida } from '../Funciones/validacion/validacion';

export const tareaPrototype = {
  obtenerInfo(this: Tarea): string {
    return [
      `Título: ${this.titulo}`,
      `Descripción: ${this.descripcion}`,
      `Estado: ${this.estado}`,
      `Dificultad: ${this.dificultad}`,
      `Fecha de creación: ${this.fechaCreacion.toISOString()}`,
    ].join('\n');
  },

  cambiarEstado(this: Tarea, nuevoEstado: string): Tarea {
    if (!esEntradaEstadoValida(nuevoEstado)) {
      throw new Error('El estado de la tarea no es válido.');
    }
    return { ...this, estado: normalizarEstado(nuevoEstado), ultimaEdicion: new Date() };
  },
};

export function crearInstanciaTarea(datos: TareaInput): Tarea {
  const tarea = crearTarea([], datos);
  const [primeraTarea] = tarea;

  if (!primeraTarea) {
    throw new Error('No se pudo crear la tarea.');
  }

  return primeraTarea;
}