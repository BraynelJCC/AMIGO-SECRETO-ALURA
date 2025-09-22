// ---------------------------
// Array para almacenar los nombres de los amigos
// ---------------------------
let amigos = [];

// ---------------------------
// Función para agregar un amigo
// ---------------------------
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);   // Añadir al array
    mostrarLista();        // Actualizar lista en pantalla
    input.value = "";      // Limpiar campo de texto
}

// ---------------------------
// Función para mostrar la lista de amigos en la página
// ---------------------------
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";  // Limpiar lista antes de agregar

    amigos.forEach((nombre, index) => {
        const li = document.createElement("li");
        li.textContent = nombre;

        // Crear botón de eliminar para cada nombre
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "❌"; // Icono de eliminar
        btnEliminar.className = "btn-eliminar";
        btnEliminar.onclick = () => eliminarAmigo(index);

        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });
}

// ---------------------------
// Función para eliminar un amigo por índice
// ---------------------------
function eliminarAmigo(index) {
    amigos.splice(index, 1); // Elimina 1 elemento en la posición index
    mostrarLista();          // Actualiza la lista en pantalla
}

// ---------------------------
// Función para sortear un amigo aleatorio
// ---------------------------
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const seleccionado = amigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `🎉 El amigo secreto es: <strong>${seleccionado}</strong>`;
}
