"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const buscarTarea_1 = require("./Funciones/buscarTarea/buscarTarea");
const crearTarea_1 = require("./Funciones/crearTarea/crearTarea");
const verTarea_1 = require("./Funciones/verTarea/verTarea");
const persistencia_1 = require("./Funciones/persistencia/persistencia");
const estadisticas_1 = require("./Funciones/estadisticas/estadisticas");
const consultas_1 = require("./Funciones/consultas/consultas");
const validacion_1 = require("./Funciones/validacion/validacion");
const presentacion_1 = require("./Presentacion/presentacion");
// Punto de entrada de la aplicación: configura consola, carga operaciones y controla el menú.
// Encapsula una pregunta de readline para utilizar una interfaz basada en promesas.
function preguntar(rl, mensaje) {
    return new Promise((resolve) => {
        rl.question(mensaje, (respuesta) => resolve(respuesta));
    });
}
// Muestra una lista sin modificar las tareas almacenadas en memoria.
function mostrarLista(lista) {
    (0, presentacion_1.mostrarListaTareas)(lista);
}
// Reúne datos del usuario, valida entradas y delega la creación a la capa de negocio.
async function crearTareaDesdePrompt(rl, tareas, ahora) {
    console.log('Creando una nueva tarea...');
    const tituloTexto = await preguntar(rl, 'Ingrese el título: ');
    const descripcionTexto = await preguntar(rl, 'Ingrese la descripción: ');
    const estadoTexto = await preguntar(rl, 'Ingrese el estado (pendiente, en_curso, terminada, cancelada): ');
    const dificultadTexto = await preguntar(rl, 'Ingrese la dificultad (facil, medio, dificil): ');
    const vencimientoTexto = await preguntar(rl, 'Ingrese la fecha de vencimiento (YYYY-MM-DD, opcional): ');
    try {
        const titulo = (0, validacion_1.validarTitulo)(tituloTexto);
        if (!(0, validacion_1.esEntradaEstadoValida)(estadoTexto)) {
            throw new Error('El estado de la tarea no es válido.');
        }
        if (!(0, validacion_1.esEntradaDificultadValida)(dificultadTexto)) {
            throw new Error('La dificultad de la tarea no es válida.');
        }
        const estadoNormalizado = (0, crearTarea_1.normalizarEstado)(estadoTexto);
        const dificultadNormalizada = (0, crearTarea_1.normalizarDificultad)(dificultadTexto);
        const entrada = {
            titulo,
            descripcion: (0, validacion_1.validarTextoOpcional)(descripcionTexto),
            estado: estadoNormalizado,
            dificultad: dificultadNormalizada,
            fechaCreacion: new Date(ahora),
            ultimaEdicion: new Date(ahora),
            fechaVencimiento: (0, validacion_1.validarFechaISO)(vencimientoTexto),
        };
        const nuevasTareas = (0, crearTarea_1.crearTarea)(tareas, entrada);
        (0, persistencia_1.escribirTareas)(nuevasTareas, persistencia_1.RUTA_TAREAS);
        (0, presentacion_1.mostrarTareaCreada)(entrada.titulo);
        return nuevasTareas;
    }
    catch (error) {
        const mensaje = error instanceof Error ? error.message : 'Datos inválidos.';
        (0, presentacion_1.mostrarError)(`No se pudo crear la tarea: ${mensaje}`);
        return [...tareas];
    }
}
// Busca por título o referencia y delega la presentación de los resultados.
async function buscarTareaDesdePrompt(rl, tareas) {
    const busqueda = (0, validacion_1.validarBusqueda)(await preguntar(rl, 'Ingrese el título o referencia a buscar: '));
    const resultados = (0, buscarTarea_1.buscarTarea)(tareas, busqueda);
    mostrarLista(resultados);
}
// Solicita un identificador y elimina físicamente la tarea si existe.
async function eliminarTareaDesdePrompt(rl, tareas) {
    const idTexto = await preguntar(rl, 'Ingrese el ID de la tarea que desea eliminar: ');
    try {
        const id = (0, validacion_1.validarIdentificador)(idTexto);
        const nuevasTareas = (0, crearTarea_1.eliminarTarea)(tareas, id);
        if (nuevasTareas.length === tareas.length) {
            (0, presentacion_1.mostrarMensaje)('No se encontró una tarea con ese ID.');
            return [...tareas];
        }
        (0, persistencia_1.escribirTareas)(nuevasTareas, persistencia_1.RUTA_TAREAS);
        (0, presentacion_1.mostrarTareaEliminada)();
        return nuevasTareas;
    }
    catch (error) {
        const mensaje = error instanceof Error ? error.message : 'ID inválido.';
        (0, presentacion_1.mostrarError)(`No se pudo eliminar la tarea: ${mensaje}`);
        return [...tareas];
    }
}
// Obtiene el atributo y la dirección elegidos antes de mostrar el resultado ordenado.
async function ordenarTareasDesdePrompt(rl, tareas) {
    (0, presentacion_1.mostrarMenuOrdenamiento)();
    const atributo = await preguntar(rl, 'Seleccione un atributo: ');
    const direccionTexto = await preguntar(rl, 'Dirección ([1] ascendente, [2] descendente): ');
    const direccion = direccionTexto.trim() === '2' ? 'desc' : 'asc';
    const criterios = {
        '1': 'titulo',
        '2': 'fechaVencimiento',
        '3': 'fechaCreacion',
        '4': 'dificultad',
    };
    const opcionValida = (0, validacion_1.validarOpcion)(atributo, ['1', '2', '3', '4']);
    const criterio = opcionValida
        ? criterios[String(opcionValida)]
        : undefined;
    if (!criterio) {
        (0, presentacion_1.mostrarMensaje)('Atributo de ordenamiento inválido.');
        return;
    }
    mostrarLista((0, crearTarea_1.ordenarTareas)(tareas, criterio, direccion));
}
// Presenta el total y las distribuciones calculadas por estado y dificultad.
function mostrarEstadisticas(tareas) {
    (0, presentacion_1.mostrarEstadisticasEnConsola)((0, estadisticas_1.obtenerEstadisticas)(tareas));
}
// Permite ejecutar consultas derivadas sobre dificultad, relaciones y vencimiento.
async function mostrarConsultas(rl, tareas) {
    var _a;
    (0, presentacion_1.mostrarMenuConsultas)();
    const opcionTexto = await preguntar(rl, 'Seleccione una consulta: ');
    const opcion = (0, validacion_1.validarOpcion)(opcionTexto, ['1', '2', '3']);
    if (opcion === 1) {
        mostrarLista((0, consultas_1.obtenerTareasPrioridadAlta)(tareas));
    }
    else if (opcion === 2) {
        const referencia = (await preguntar(rl, 'Ingrese el ID o título de la tarea: ')).trim();
        if (!referencia) {
            (0, presentacion_1.mostrarMensaje)('Debe ingresar una referencia válida.');
            return;
        }
        const origen = (_a = tareas.find((tarea) => tarea.id === referencia.trim())) !== null && _a !== void 0 ? _a : (0, buscarTarea_1.buscarTarea)(tareas, referencia)[0];
        if (!origen) {
            (0, presentacion_1.mostrarMensaje)('No se encontró la tarea de referencia.');
            return;
        }
        mostrarLista((0, consultas_1.obtenerTareasRelacionadas)(tareas, origen));
    }
    else if (opcion === 3) {
        mostrarLista((0, consultas_1.obtenerTareasVencidas)(tareas));
    }
    else {
        (0, presentacion_1.mostrarMensaje)('Consulta inválida.');
    }
}
// Imprime las opciones disponibles sin ejecutar ninguna acción.
function mostrarMenuPrincipal() {
    (0, presentacion_1.mostrarMenuPrincipal)();
}
// Ejecuta una acción del menú sin mezclar persistencia o cálculo con impresión de resultados.
async function ejecutarOpcionMenu(rl, tareas, opcion) {
    switch (opcion) {
        case 1:
            mostrarLista((0, verTarea_1.verTareas)(tareas, 'todas'));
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
            (0, presentacion_1.mostrarMensaje)('Saliendo del programa...');
            rl.close();
            break;
        default:
            (0, presentacion_1.mostrarMensaje)('Opción inválida, por favor seleccione una opción válida.');
    }
    return [...tareas];
}
async function menu(rl, tareasIniciales) {
    let opcion = 0;
    let tareas = [...tareasIniciales];
    do {
        mostrarMenuPrincipal();
        const respuesta = await preguntar(rl, 'Seleccione una opción: ');
        const opcionValida = (0, validacion_1.validarOpcion)(respuesta, ['1', '2', '3', '4', '5', '6', '7', '8']);
        opcion = opcionValida !== null && opcionValida !== void 0 ? opcionValida : 0;
        tareas = await ejecutarOpcionMenu(rl, tareas, opcion);
    } while (opcion !== 8);
}
// Carga las tareas una vez y controla los errores generales del menú.
function iniciarAplicacion() {
    const rl = readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    menu(rl, []).catch((error) => {
        (0, presentacion_1.mostrarError)(`Ocurrió un error: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        rl.close();
    });
}
iniciarAplicacion();
//# sourceMappingURL=app.js.map