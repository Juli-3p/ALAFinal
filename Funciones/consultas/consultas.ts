import type { Tarea } from '../../Tipos/tarea';

// Considera como prioridad alta las tareas cuyo nivel de dificultad es difícil.
export function obtenerTareasPrioridadAlta(tareas: readonly Tarea[]): Tarea[] {
  return tareas.filter((tarea) => tarea.dificultad === 'dificil');
}

function palabrasRelacionadas(texto: string): Set<string> {
  return new Set(
    texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.filter((palabra) => palabra.length >= 3) ?? [],
  );
}

// Indica si dos tareas comparten al menos una palabra significativa.
function tienenPalabrasEnComun(origen: Tarea, candidata: Tarea): boolean {
  const palabrasOrigen = palabrasRelacionadas(`${origen.titulo} ${origen.descripcion}`);
  const palabrasCandidata = palabrasRelacionadas(`${candidata.titulo} ${candidata.descripcion}`);
  return [...palabrasCandidata].some((palabra) => palabrasOrigen.has(palabra));
}

// Compara palabras del título y la descripción para inferir relaciones entre tareas.
export function obtenerTareasRelacionadas(
  tareas: readonly Tarea[],
  referencia: string | Tarea,
): Tarea[] {
  const tareaOrigen = typeof referencia === 'string'
    ? tareas.find((tarea) => tarea.id === referencia)
    : referencia;

  if (!tareaOrigen) {
    return [];
  }

  const palabrasOrigen = palabrasRelacionadas(`${tareaOrigen.titulo} ${tareaOrigen.descripcion}`);

  return tareas.filter((tarea) => {
    if (tarea.id === tareaOrigen.id) return false;

    const palabrasTarea = palabrasRelacionadas(`${tarea.titulo} ${tarea.descripcion}`);
    for (const palabra of palabrasTarea) {
      if (palabrasOrigen.has(palabra)) return true;
    }

    return false;
  });
}

// Una tarea está vencida si tiene fecha y esta es anterior al instante indicado.
export function obtenerTareasVencidas(tareas: readonly Tarea[], ahora: Date = new Date()): Tarea[] {
  const limite = ahora.getTime();

  return tareas.filter((tarea) =>
    tarea.fechaVencimiento !== undefined
    && tarea.fechaVencimiento.getTime() < limite
  );
}
