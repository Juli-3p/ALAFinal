import readline, { Interface as ReadlineInterface } from 'readline';
import { buscarTarea } from './Funciones/buscarTarea/buscarTarea';
import { crearTarea, eliminarTarea, normalizarDificultad, normalizarEstado, ordenarTareas } from './Funciones/crearTarea/crearTarea';
import { verTareas } from './Funciones/verTarea/verTarea';
import { escribirTareas, leerTareas, RUTA_TAREAS } from './Funciones/persistencia/persistencia';
import { obtenerEstadisticas } from './Funciones/estadisticas/estadisticas';
import { obtenerTareasPrioridadAlta, obtenerTareasRelacionadas, obtenerTareasVencidas } from './Funciones/consultas/consultas';
import type { Tarea, TareaInput } from './Tipos/tarea';
import { mostrarDificultad } from './Estado/dificultad';
import { esEntradaDificultadValida, esEntradaEstadoValida, validarFechaISO, validarOpcion, validarTextoOpcional, validarTitulo, validarIdentificador, validarBusqueda } from './Funciones/validacion/validacion';
import {
  mostrarError,
  mostrarListaTareas,
  mostrarMenuConsultas,
  mostrarMenuOrdenamiento,
  mostrarMenuPrincipal as mostrarMenuPrincipalConsola,
  mostrarMensaje,
  mostrarTareaCreada,
  mostrarTareaEliminada,
  mostrarTareasCargadas,
  mostrarEstadisticasEnConsola,
  mostrarCreacionIniciada,
} from './Presentacion/presentacion';

// Punto de entrada de la aplicación: configura consola, carga operaciones y controla el menú.

// Encapsula una pregunta de readline para utilizar una interfaz basada en promesas.
function preguntar(rl: ReadlineInterface, mensaje: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(mensaje, (respuesta) => resolve(respuesta));
  });
}

// Muestra una lista sin modificar las tareas almacenadas en memoria.
function mostrarLista(lista: readonly Tarea[]): void {
  mostrarListaTareas(lista);
}

// Reúne datos del usuario, valida entradas y delega la creación a la capa de negocio.
async function crearTareaDesdePrompt(
  rl: ReadlineInterface,
  tareas: readonly Tarea[],
  ahora: Date,
): Promise<Tarea[]> {
  console.log('Creando una nueva tarea...');

  const tituloTexto = await preguntar(rl, 'Ingrese el título: ');
  const descripcionTexto = await preguntar(rl, 'Ingrese la descripción: ');
  const estadoTexto = await preguntar(rl, 'Ingrese el estado (pendiente, en_curso, terminada, cancelada): ');
  const dificultadTexto = await preguntar(rl, 'Ingrese la dificultad (facil, medio, dificil): ');
  const vencimientoTexto = await preguntar(rl, 'Ingrese la fecha de vencimiento (YYYY-MM-DD, opcional): ');

  try {
    const titulo = validarTitulo(tituloTexto);
    if (!esEntradaEstadoValida(estadoTexto)) {
      throw new Error('El estado de la tarea no es válido.');
    }
    if (!esEntradaDificultadValida(dificultadTexto)) {
      throw new Error('La dificultad de la tarea no es válida.');
    }

    const estadoNormalizado = normalizarEstado(estadoTexto);
    const dificultadNormalizada = normalizarDificultad(dificultadTexto);

    const entrada: TareaInput = {
      titulo,
      descripcion: validarTextoOpcional(descripcionTexto),
      estado: estadoNormalizado,
      dificultad: dificultadNormalizada,
      fechaCreacion: new Date(ahora),
      ultimaEdicion: new Date(ahora),
      fechaVencimiento: validarFechaISO(vencimientoTexto),
    };

    const nuevasTareas = crearTarea(tareas, entrada);
    escribirTareas(nuevasTareas, RUTA_TAREAS);
    mostrarTareaCreada(entrada.titulo);
    return nuevasTareas;
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : 'Datos inválidos.';
    mostrarError(`No se pudo crear la tarea: ${mensaje}`);
    return [...tareas];
  }
}

// Busca por título o referencia y delega la presentación de los resultados.
async function buscarTareaDesdePrompt(rl: ReadlineInterface, tareas: readonly Tarea[]): Promise<void> {
  const busqueda = validarBusqueda(await preguntar(rl, 'Ingrese el título o referencia a buscar: '));
  const resultados = buscarTarea(tareas, busqueda);
  mostrarLista(resultados);
}

// Solicita un identificador y elimina físicamente la tarea si existe.
async function eliminarTareaDesdePrompt(
  rl: ReadlineInterface,
  tareas: readonly Tarea[],
): Promise<Tarea[]> {
  const idTexto = await preguntar(rl, 'Ingrese el ID de la tarea que desea eliminar: ');
  try {
    const id = validarIdentificador(idTexto);
    const nuevasTareas = eliminarTarea(tareas, id);

    if (nuevasTareas.length === tareas.length) {
      mostrarMensaje('No se encontró una tarea con ese ID.');
      return [...tareas];
    }

    escribirTareas(nuevasTareas, RUTA_TAREAS);
    mostrarTareaEliminada();
    return nuevasTareas;
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : 'ID inválido.';
    mostrarError(`No se pudo eliminar la tarea: ${mensaje}`);
    return [...tareas];
  }
}

// Obtiene el atributo y la dirección elegidos antes de mostrar el resultado ordenado.
async function ordenarTareasDesdePrompt(rl: ReadlineInterface, tareas: readonly Tarea[]): Promise<void> {
  mostrarMenuOrdenamiento();

  const atributo = await preguntar(rl, 'Seleccione un atributo: ');
  const direccionTexto = await preguntar(rl, 'Dirección ([1] ascendente, [2] descendente): ');
  const direccion: 'asc' | 'desc' = direccionTexto.trim() === '2' ? 'desc' : 'asc';

  const criterios = {
    '1': 'titulo',
    '2': 'fechaVencimiento',
    '3': 'fechaCreacion',
    '4': 'dificultad',
  } as const;

  const opcionValida = validarOpcion(atributo, ['1', '2', '3', '4']);
  const criterio = opcionValida
    ? criterios[String(opcionValida) as keyof typeof criterios]
    : undefined;

  if (!criterio) {
    mostrarMensaje('Atributo de ordenamiento inválido.');
    return;
  }

  mostrarLista(ordenarTareas(tareas, criterio, direccion));
}

// Presenta el total y las distribuciones calculadas por estado y dificultad.
function mostrarEstadisticas(tareas: readonly Tarea[]): void {
  mostrarEstadisticasEnConsola(obtenerEstadisticas(tareas));
}

// Permite ejecutar consultas derivadas sobre dificultad, relaciones y vencimiento.
async function mostrarConsultas(rl: ReadlineInterface, tareas: readonly Tarea[]): Promise<void> {
  mostrarMenuConsultas();

  const opcionTexto = await preguntar(rl, 'Seleccione una consulta: ');
  const opcion = validarOpcion(opcionTexto, ['1', '2', '3']);

  if (opcion === 1) {
    mostrarLista(obtenerTareasPrioridadAlta(tareas));
  } else if (opcion === 2) {
    const referencia = (await preguntar(rl, 'Ingrese el ID o título de la tarea: ')).trim();
    if (!referencia) {
      mostrarMensaje('Debe ingresar una referencia válida.');
      return;
    }

    const origen = tareas.find((tarea) => tarea.id === referencia.trim())
      ?? buscarTarea(tareas, referencia)[0];

    if (!origen) {
      mostrarMensaje('No se encontró la tarea de referencia.');
      return;
    }

    mostrarLista(obtenerTareasRelacionadas(tareas, origen));
  } else if (opcion === 3) {
    mostrarLista(obtenerTareasVencidas(tareas));
  } else {
    mostrarMensaje('Consulta inválida.');
  }
}

// Imprime las opciones disponibles sin ejecutar ninguna acción.
function mostrarMenuPrincipal(): void {
  mostrarMenuPrincipalConsola();
}

// Ejecuta una acción del menú sin mezclar persistencia o cálculo con impresión de resultados.
async function ejecutarOpcionMenu(
  rl: ReadlineInterface,
  tareas: readonly Tarea[],
  opcion: number,
): Promise<Tarea[]> {
  switch (opcion) {
    case 1:
      mostrarLista(verTareas(tareas, 'todas'));
      break;
    case 2:
      return crearTareaDesdePrompt(rl, tareas, new Date());
    case 3:
      await buscarTareaDesdePrompt(rl, tareas);
      break;
    case 4:
      return eliminarTareaDesdePrompt(rl, tareas);
    case 5:
      await ordenarTareasDesdePrompt(rl, tareas);
      break;
    case 6:
      mostrarEstadisticas(tareas);
      break;
    case 7:
      await mostrarConsultas(rl, tareas);
      break;
    case 8:
      mostrarMensaje('Saliendo del programa...');
      rl.close();
      break;
    default:
      mostrarMensaje('Opción inválida, por favor seleccione una opción válida.');
  }

  return [...tareas];
}

async function menu(rl: ReadlineInterface, tareasIniciales: readonly Tarea[]): Promise<void> {
  let opcion = 0;
  let tareas = [...tareasIniciales];

  do {
    mostrarMenuPrincipal();
    const respuesta = await preguntar(rl, 'Seleccione una opción: ');
    const opcionValida = validarOpcion(respuesta, ['1','2','3','4','5','6','7','8']);
    opcion = opcionValida ?? 0;
    tareas = await ejecutarOpcionMenu(rl, tareas, opcion);
  } while (opcion !== 8);
}

// Carga las tareas una vez y controla los errores generales del menú.
function iniciarAplicacion(): void {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  menu(rl, []).catch((error) => {
    mostrarError(`Ocurrió un error: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    rl.close();
  });
}

iniciarAplicacion();