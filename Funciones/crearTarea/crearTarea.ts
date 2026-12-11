import { randomUUID } from 'node:crypto';

import type {
  DificultadTarea,
  EstadoTarea,
  Tarea,
  TareaInput,
  TareaUpdate,
} from '../../Tipos/tarea';
import { Dificultades, Estados } from '../../Tipos/tarea';
import { esEntradaDificultadValida, esEntradaEstadoValida } from '../validacion/validacion';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Genera UUID hasta encontrar uno que no esté registrado en la colección actual.
export function generarIdUnico(tareas: readonly Tarea[]): string {
  let id: string;

  do {
    id = randomUUID();
  } while (tareas.some((tarea) => tarea.id === id));

  return id;
}

function esIdValido(id: string): boolean {
  return UUID_REGEX.test(id) || /^\d+$/.test(id);
}

// Convierte variaciones del estado escrito por el usuario a valores canónicos.
export function normalizarEstado(valor: string | undefined): EstadoTarea {
  const clave = (valor ?? '').trim().toLowerCase().replace(/\s+/g, '_');

  if (clave === 'pendiente' || clave === 'p') return Estados.pendiente;
  if (clave === 'en_curso' || clave === 'en-curso' || clave === 'e') return Estados.en_curso;
  if (clave === 'terminada' || clave === 't') return Estados.terminada;
  if (clave === 'cancelada' || clave === 'c') return Estados.cancelada;

  return Estados.pendiente;
}

// Convierte la entrada de dificultad a uno de los tres niveles válidos.
export function normalizarDificultad(valor: string | undefined): DificultadTarea {
  const clave = (valor ?? '').trim().toLowerCase();

  if (clave === 'medio' || clave === 'm') return Dificultades.medio;
  if (clave === 'dificil' || clave === 'd') return Dificultades.dificil;

  return Dificultades.facil;
}

// Valida y normaliza el título obligatorio.
function obtenerTituloValido(datos: TareaInput): string {
  const titulo = (datos.titulo ?? '').trim();
  if (!titulo) throw new Error('El título de la tarea es obligatorio.');
  return titulo;
}

// Prepara copias independientes de las fechas proporcionadas.
function obtenerFechasTarea(datos: TareaInput): {
  fechaCreacion: Date;
  ultimaEdicion: Date;
  fechaVencimiento: Date | undefined;
} {
  const fechaCreacion = datos.fechaCreacion instanceof Date ? new Date(datos.fechaCreacion) : new Date();
  const ultimaEdicion = datos.ultimaEdicion instanceof Date ? new Date(datos.ultimaEdicion) : new Date(fechaCreacion);
  const fechaVencimiento = datos.fechaVencimiento instanceof Date ? new Date(datos.fechaVencimiento) : undefined;
  return { fechaCreacion, ultimaEdicion, fechaVencimiento };
}

// Conserva un ID válido disponible o genera uno nuevo.
function resolverIdTarea(tareas: readonly Tarea[], datos: TareaInput): string {
  const idSolicitado = datos.id?.trim();
  const estaDisponible = idSolicitado
    && esIdValido(idSolicitado)
    && !tareas.some((tarea) => tarea.id === idSolicitado);
  return estaDisponible ? idSolicitado : generarIdUnico(tareas);
}

// Paradigma funcional: crea una colección nueva sin modificar la recibida; solo el ID usa aleatoriedad.
export function crearTarea(tareas: readonly Tarea[], datos: TareaInput): Tarea[] {
  const titulo = obtenerTituloValido(datos);
  const fechas = obtenerFechasTarea(datos);
  const id = resolverIdTarea(tareas, datos);

  const estado = typeof datos.estado === 'string' ? normalizarEstado(datos.estado) : Estados.pendiente;
  const dificultad = typeof datos.dificultad === 'string' ? normalizarDificultad(datos.dificultad) : Dificultades.facil;

  if (datos.estado !== undefined && typeof datos.estado !== 'string') {
    throw new Error('El estado debe ser texto.');
  }
  if (datos.estado !== undefined && !esEntradaEstadoValida(datos.estado)) {
    throw new Error('El estado de la tarea no es válido.');
  }
  if (datos.dificultad !== undefined && typeof datos.dificultad !== 'string') {
    throw new Error('La dificultad debe ser texto.');
  }
  if (datos.dificultad !== undefined && !esEntradaDificultadValida(datos.dificultad)) {
    throw new Error('La dificultad de la tarea no es válida.');
  }
  if (datos.descripcion !== undefined && typeof datos.descripcion !== 'string') {
    throw new Error('La descripción debe ser texto.');
  }

  const nuevaTarea: Tarea = Object.freeze({
    id,
    titulo,
    descripcion: typeof datos.descripcion === 'string' ? datos.descripcion.trim() : '',
    estado,
    dificultad,
    fechaCreacion: fechas.fechaCreacion,
    ultimaEdicion: fechas.ultimaEdicion,
    fechaVencimiento: fechas.fechaVencimiento,
  });

  return [...tareas, nuevaTarea];
}

export function filtrarTareas(tareas: readonly Tarea[], filtro: string = 'todas'): Tarea[] {
  const filtroNormalizado = filtro.trim().toLowerCase();

  if (!filtroNormalizado || filtroNormalizado === 'todas') {
    return [...tareas];
  }

  // Paradigma funcional: filtra una colección de entrada de solo lectura y devuelve resultados nuevos.
  const estadoSeleccionado = normalizarEstado(filtroNormalizado);
  return tareas.filter((tarea) => tarea.estado === estadoSeleccionado);
}

// Paradigma funcional: ordena una copia para preservar el arreglo de entrada.
export function ordenarTareas(
  tareas: readonly Tarea[],
  criterio: 'titulo' | 'estado' | 'dificultad' | 'fechaCreacion' | 'fechaVencimiento' = 'fechaCreacion',
  direccion: 'asc' | 'desc' = 'asc',
): Tarea[] {
  const copia = [...tareas];

  const valor = (tarea: Tarea): string | number => {
    switch (criterio) {
      case 'titulo':
        return tarea.titulo.toLowerCase();
      case 'estado':
        return tarea.estado;
      case 'dificultad': {
        const pesos: Record<Tarea['dificultad'], number> = {
          facil: 1,
          medio: 2,
          dificil: 3,
        };
        return pesos[tarea.dificultad];
      }
      case 'fechaVencimiento':
        return tarea.fechaVencimiento?.getTime() ?? Number.MAX_SAFE_INTEGER;
      case 'fechaCreacion':
      default:
        return tarea.fechaCreacion.getTime();
    }
  };

  copia.sort((a, b) => {
    const izquierda = valor(a);
    const derecha = valor(b);
    const comparacion = typeof izquierda === 'number' && typeof derecha === 'number'
      ? izquierda - derecha
      : String(izquierda).localeCompare(String(derecha), undefined, { numeric: true, sensitivity: 'base' });
    return direccion === 'asc' ? comparacion : -comparacion;
  });

  return copia;
}

export function actualizarTarea(tareas: readonly Tarea[], id: string, cambios: TareaUpdate): Tarea[] {
  // map produce una lista nueva y cada tarea coincidente se reemplaza por otra copia.
  return tareas.map((tarea) => {
    if (tarea.id !== id) {
      return tarea;
    }

    const tareaActualizada: Tarea = Object.freeze({
      ...tarea,
      ...cambios,
      descripcion: cambios.descripcion ?? tarea.descripcion,
      estado: cambios.estado ? normalizarEstado(String(cambios.estado)) : tarea.estado,
      dificultad: cambios.dificultad ? normalizarDificultad(String(cambios.dificultad)) : tarea.dificultad,
      fechaVencimiento: cambios.fechaVencimiento instanceof Date ? new Date(cambios.fechaVencimiento) : tarea.fechaVencimiento,
      ultimaEdicion: cambios.ultimaEdicion instanceof Date ? new Date(cambios.ultimaEdicion) : tarea.ultimaEdicion,
    });

    return tareaActualizada;
  });
}

export function crearInstanciaTarea(datos: TareaInput): Tarea {
  const tarea = crearTarea([], datos);
  const [primeraTarea] = tarea;

  if (!primeraTarea) {
    throw new Error('No se pudo crear la instancia de la tarea.');
  }

  return primeraTarea;
}

export function eliminarTarea(tareas: readonly Tarea[], id: string): Tarea[] {
  const idNormalizado = id.trim();

  if (!idNormalizado) {
    return [...tareas];
  }

  // filter devuelve una lista nueva y deja intacta la lista original.
  return tareas.filter((tarea) => tarea.id !== idNormalizado);
}

export default crearTarea;
