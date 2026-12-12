
// Arreglo donde se almacenarán las tareas.
let tareas = [];

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
    return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea solo si el título es válido.
function crearTarea(titulo, prioridad) {
    if (!esTituloValido(titulo)) {
        console.log("Título no válido");
        return false;
    }

    tareas.push({
        titulo: titulo,
        prioridad: prioridad,
        estado: "pendiente"
    });

    return true;
}

// Contar las tareas pendientes.
function contarPendientes() {
    return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas las tareas en la consola.
function listar() {
    for (const t of tareas) {
        console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
    }
}

// Seleccionar elementos del HTML.
const lista = document.querySelector("#lista-tareas");
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

// Renderizar las tareas en el DOM.
function renderTareas() {
    lista.innerHTML = "";

    if (tareas.length === 0) {
        lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
        return;
    }

    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];

        const li = document.createElement("li");
        li.classList.add("tarea");

        // Crear el texto de la tarea.
        const texto = document.createElement("span");
        texto.textContent = `${tarea.titulo} (${tarea.prioridad})`;

        li.append(texto);

        // Comprobar si está completada.
        if (tarea.estado === "completada") {
            li.classList.add("hecha");
        }

        // Guardar el índice de la tarea.
        li.dataset.indice = i;

        // Crear botón completar.
        const completar = document.createElement("button");
        completar.textContent = "Completar";
        completar.classList.add("completar");

        // Crear botón borrar.
        const borrar = document.createElement("button");
        borrar.textContent = "Borrar";
        borrar.classList.add("borrar");

        // Añadir los botones a la tarea.
        li.append(completar, borrar);

        // Añadir la tarea a la lista.
        lista.append(li);
    }
}

// Cargar las tareas desde el archivo JSON.
async function cargarTareas() {
    try {
        const respuesta = await fetch("datos/actividades.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar");
        }

        tareas = await respuesta.json();

        renderTareas();

    } catch (error) {
        aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
    }
}

// Evento para crear nuevas tareas.
formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    aviso.textContent = "";

    const titulo = campoTitulo.value.trim();

    if (!esTituloValido(titulo)) {
        aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
        return;
    }

    tareas.push({
        titulo: titulo,
        prioridad: campoPrioridad.value,
        estado: "pendiente"
    });

    renderTareas();
    campoTitulo.value = "";
});

// Delegación de eventos para completar y borrar.
lista.addEventListener("click", (e) => {
    const li = e.target.closest("li");

    if (!li) return;

    const indice = Number(li.dataset.indice);

    if (e.target.classList.contains("completar")) {
        tareas[indice].estado = "completada";
        renderTareas();
    }

    if (e.target.classList.contains("borrar")) {
        tareas.splice(indice, 1);
        renderTareas();
    }
});

// Cargar las tareas al iniciar la aplicación.
cargarTareas();
