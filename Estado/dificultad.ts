import { Dificultades, Estados } from '../Tipos/tarea';
import type { DificultadTarea } from '../Tipos/tarea';

export const dificultad = Object.freeze({
  facil: Dificultades.facil,
  medio: Dificultades.medio,
  dificil: Dificultades.dificil,
});

export const estado = Object.freeze({
  pendiente: Estados.pendiente,
  en_curso: Estados.en_curso,
  terminada: Estados.terminada,
  cancelada: Estados.cancelada,
});

// Convierte el nivel interno a una representación visual de estrellas para la consola.
export function mostrarDificultad(dificultad: DificultadTarea): string {
  switch (dificultad) {
    case Dificultades.facil:
      return '★☆☆ Fácil';
    case Dificultades.medio:
      return '★★☆ Medio';
    case Dificultades.dificil:
      return '★★★ Difícil';
  }
}

export default { dificultad, estado, mostrarDificultad };
