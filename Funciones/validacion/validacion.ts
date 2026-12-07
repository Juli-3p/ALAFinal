// Centraliza las validaciones para que ningún dato externo entre al modelo sin comprobación.
export function validarTitulo(valor: unknown): string {
  if (typeof valor !== 'string') {
    throw new Error('El título debe ser texto.');
  }

  const titulo = valor.trim();
  if (!titulo) {
    throw new Error('El título de la tarea es obligatorio.');
  }

  return titulo;
}

export function validarTextoOpcional(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : '';
}

// Valida texto con longitud mínima implícita: conserva espacios solo si hay contenido real.
export function validarTextoObligatorio(valor: unknown): string {
  if (typeof valor !== 'string') {
    throw new Error('El texto debe ser una cadena.');
  }

  const texto = valor.trim();
  if (!texto) {
    throw new Error('El texto no puede estar vacío.');
  }

  return texto;
}

export function validarFechaISO(valor: unknown): Date | undefined {
  if (typeof valor !== 'string') return undefined;

  const texto = valor.trim();
  if (!texto) return undefined;

  const coincidencia = /^\d{4}-\d{2}-\d{2}$/.exec(texto);
  if (!coincidencia) {
    throw new Error('La fecha debe tener el formato YYYY-MM-DD.');
  }

  const fecha = new Date(`${texto}T00:00:00.000Z`);
  if (Number.isNaN(fecha.getTime()) || fecha.toISOString().slice(0, 10) !== texto) {
    throw new Error('La fecha ingresada no es válida.');
  }

  return fecha;
}

export function validarOpcion(valor: unknown, opciones: readonly string[]): number | undefined {
  if (typeof valor !== 'string') return undefined;
  const opcion = valor.trim();
  return opciones.includes(opcion) ? Number.parseInt(opcion, 10) : undefined;
}

export function esEstadoValido(valor: unknown): valor is 'pendiente' | 'en_curso' | 'terminada' | 'cancelada' {
  return typeof valor === 'string'
    && ['pendiente', 'en_curso', 'terminada', 'cancelada'].includes(valor);
}

export function esDificultadValida(valor: unknown): valor is 'facil' | 'medio' | 'dificil' {
  return typeof valor === 'string'
    && ['facil', 'medio', 'dificil'].includes(valor);
}

export function esEntradaEstadoValida(valor: unknown): boolean {
  if (typeof valor !== 'string') return false;
  const normalizado = valor.trim().toLowerCase().replace(/\s+/g, '_');
  return ['pendiente','en_curso','en-curso','terminada','cancelada','p','e','t','c'].includes(normalizado);
}

export function esEntradaDificultadValida(valor: unknown): boolean {
  if (typeof valor !== 'string') return false;
  const normalizado = valor.trim().toLowerCase();
  return ['facil','medio','dificil','f','m','d'].includes(normalizado);
}

export function validarIdentificador(valor: unknown): string {
  if (typeof valor !== 'string') throw new Error('El ID debe ser texto.');
  const id = valor.trim();
  if (!id) throw new Error('El ID es obligatorio.');
  return id;
}

export function validarBusqueda(valor: unknown): string {
  if (typeof valor !== 'string') throw new Error('La búsqueda debe ser texto.');
  return valor.trim();
}
