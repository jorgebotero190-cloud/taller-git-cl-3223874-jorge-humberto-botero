// Función de suma
function suma(a, b) {
    return a + b;
}

// Función para agregar items a la lista
function agregarItem(texto) {
    const lista = document.getElementById('lista');
    const nuevoItem = document.createElement('li');
    nuevoItem.textContent = texto;
    lista.appendChild(nuevoItem);
}

// Mostrar en consola que la app está lista
console.log("App lista");

// Conectar el botón con la función
document.addEventListener('DOMContentLoaded', function() {
    const btnAgregar = document.getElementById('btnAgregar');
    const inputTexto = document.getElementById('inputTexto');

    btnAgregar.addEventListener('click', function() {
        const texto = inputTexto.value.trim();
        if (texto) {
            agregarItem(texto);
            inputTexto.value = '';
            inputTexto.focus();
        }
    });
});

// Exportar para tests (si se usa Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { suma };
}
