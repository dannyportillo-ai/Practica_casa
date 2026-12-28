// 72. Funciones
// Crea una función llamada presentarse que:
// 1. Muestre en la terminal el mensaje: 'Estoy aprendiendo JavaScript'.
// 2. Después, llama a la función para que se ejecute.
function presentarse() {
    console.log('Estoy aprendiendo JavaScript');
}
presentarse();


// 73. parámetros
// Crea una función llamada mostrarEdad que reciba un parámetro llamado edad y muestre en la terminal:
// Tengo 17 años

function mostrarEdad(edad) {
    console.log('Tengo ' + edad);
}
mostrarEdad('17 años');


// 74. Varios parámetros
// Crea una función llamada presentacion que reciba tres parámetros:
// - nombre
// - edad
// - ciudad
// Y que muestre un mensaje como este:
// Hola, soy Danny, tengo 18 años y vivo en Soacha.
function presentacion(nombre, edad, ciudad) {
    console.log(' Hola soy ' + nombre + ', tengo ' + edad + ' años y vivo en ' + ciudad + '.');
}
presentacion('Danny', 18, 'Soacha');


// 75. Multiplicación
function multiplicar(numero1, numero2) {
    return numero1 * numero2
}
let total1 = multiplicar(5, 8);
console.log(total1);


// 76. Mini ejercicio 
// Teniendo esta función: 
// function restar(a, b) {
//     return a - b;
// }
// ¿Cómo harías para mostrar directamente el resultado de restar 20 menos 7, sin crear una variable?
function restar(a, b) {
    return a - b;
}
console.log(restar(20, 7));


// 77. Funciones + parámetros + return + if
// Crea una función llamada verificarEdad que:
// 1. Reciba un parámetro llamado edad.
// 2. Si la edad es mayor o igual a 18, devuelva 'Eres mayor de edad'.
// 3. Si es menor de 18, devuelva 'Eres menor de edad'.
// 4. Muestra el resultado directamente en la terminal.
function verificarEdad(edad) {
    if (edad >= 18) {
        return 'Eres mayor de edad';
    } else {
        return 'Eres menor de edad';
    }
}
console.log(verificarEdad('18'));


// 78. Funciones + cálculos + condiciones
// Crea una función llamada calcularDescuento que:
// 1. Reciba dos parámetros: precio y descuento.
// 2. Si el descuento es mayor que 0, calcula cuánto dinero se descuenta.
// 3. Devuelve el precio final después del descuento.
// 4. Si el descuento es 0 o menor, devuelve el precio original.
// 5. Muestra el resultado en la terminal.
// Ejemplo: un producto cuesta 100.000 y tiene un descuento del 20 %. El precio final sería 80.000.
function calcularDescuento(precio, descuento) {
    if (descuento > 0) {
        return precio - (precio * descuento / 100);
    } else {
        return precio;
    }
}
console.log(calcularDescuento(100000, 20));


// Con variable:
function calcularDescuento(precio, descuento) {
    if (descuento > 0) {
        let dineroDescontado = precio * descuento / 100;
        return precio - dineroDescontado;
    } else {
        return precio;
    }
}
let resultado1 = calcularDescuento(100000, 20);
console.log(resultado1);


// 79. ¿Par o impar?
// Crea una función llamada esPar(numero) que:
// 1. Reciba un número.
// 2. Si es divisible entre 2, devuelva 'Es par'.
// 3. Si no, devuelva 'Es impar'.
function esPar(numero) {
    if (numero % 2 === 0) {
        return 'Es par';
    } else {
        return 'Es impar';
    }
}
console.log(esPar(1));

// Con ternario:
function esPar(numero) {
    return numero % 2 === 0 ? 'Par' : 'Impar';
}
console.log(esPar(2));