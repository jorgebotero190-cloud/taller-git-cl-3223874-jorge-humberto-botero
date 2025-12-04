// Test simple de la función suma
const { suma } = require('../src/app.js');

// Test básico
function testSuma() {
    const resultado = suma(2, 3);
    const esperado = 5;

    if (resultado === esperado) {
        console.log('✓ Test suma(2, 3) = 5 PASSED');
        return true;
    } else {
        console.error(`✗ Test FAILED: esperado ${esperado}, obtenido ${resultado}`);
        process.exit(1);
    }
}

// Ejecutar test
testSuma();
console.log('Todos los tests pasaron correctamente');
