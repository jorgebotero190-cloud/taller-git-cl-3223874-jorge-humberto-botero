// Función de suma
function suma(a, b) {
    return a + b;
}

// Mostrar en consola que la app está lista
console.log("App lista");

// Exportar para tests (si se usa Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { suma };
}
