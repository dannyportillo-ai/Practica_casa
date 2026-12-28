// 31. Acceso al sistema
// Determina si una persona puede ingresar al sistema según su edad y si tiene carnet. Si cumple ambas condiciones, muestra que tiene acceso; de lo contrario, muestra que no tiene acceso.
let edad4 = 18;
let tieneCarnet = true;
if (edad4 >= 18 && tieneCarnet) {
    console.log('Tiene acceso');
} else {
    console.log('No tiene acceso');
}


// 32. Clasificación de notas
// Clasifica el rendimiento del estudiante según su nota: excelente (4.5 o más), bueno (3.5 o más), aceptable (3.0 o más) o reprobado.
let nota = 4.2;
if (nota >= 4.5) {
    console.log('excelente');
} else if (nota >= 3.5) {
    console.log('bueno');
} else if (nota >= 3.0) {
    console.log('aceptable');
} else {
    console.log('reprobado')
}


// 33. Descuento en una tienda
// Calcula qué descuento recibe un cliente según el valor de su compra: 20% si supera $200.000, 10% si supera $100.000 y 0% en los demás casos.
let compra = 150000;
if (compra > 200000) {
    console.log('20%');
} else if (compra > 100000) {
    console.log('10%');
} else {
    console.log('0%');
}


// 34. Inicio de sesión
// Comprueba si el usuario y la contraseña son correctos. Si ambos coinciden, permite el acceso; si no, muestra un mensaje de error.
let usuario1 = 'Danny';
let contraseña2 = '12345';
let usuarioIngresado = 'Danny';
let contraseñaIngresada = '12345';
if (usuario1 === usuarioIngresado && contraseña2 === contraseñaIngresada) {
    console.log('acceso permitido');
} else {
    console.log('error');
}

// Ternario ? :
// let usuario1 = 'Danny';
// let contraseña2 = '12345';
// let usuarioIngresado = 'Danny';
// let contraseñaIngresada = '1234';
// let resultado2 = usuario1 === usuarioIngresado && contraseña2 === contraseñaIngresada ? 'acceso permitido' : 'eror';
// console.log(resultado2);


// 35. Semáforo
// Según el color del semáforo, muestra qué debe hacer el conductor: avanzar, esperar o detenerse.
let color = 'amarillo';
if (color === 'verde') {
    console.log('avanzar');
} else if (color === 'amarillo') {
    console.log('esperar');
} else {
    console.log('detenerse');
}


// 36. Calculadora de operaciones
// Según el operador, realiza la operación correspondiente: suma, resta, multiplicación o división. Si el operador no es válido, muestra un error.
let numero3 = 20;
let numero4 = 5;
let operador = '*';
if (operador === '+') {
    console.log(numero3 + numero4);
}  else if (operador === '-') {
    console.log(numero3 - numero4);
} else if (operador === '*') {
    console.log(numero3 * numero4);
} else if (operador === '/') {
    console.log(numero3 / numero4);
} else {
    console.log('error');
}


// 37. Evaluación de acceso
// Comprueba si una persona puede acceder: debe tener al menos 18 años y cumplir una de estas dos condiciones: tener carnet o estar autorizada.
let edad5 = 19;
let tieneCarnet1 = false;
let estaAutorizado = true;
if (edad5 >= 18 && tieneCarnet1 || estaAutorizado) { 
    console.log('puede acceder');
} else {
    console.log('no puede acceder');
}

// Terrenario ? :
// let edad5 = 19;
// let tieneCarnet1 = false;
// let estaAutorizado = true;
// let resultado3 = edad5 >= 18 && tieneCarnet1 || estaAutorizado ? 'puede acceder' : 'no puede acceder';
// console.log(resultado3);


// 38. Envío gratuito
// Determina si un cliente obtiene envío gratuito: debe comprar al menos $150.000 o pertenecer a la categoría premium.
let compra2 = 120000;
let esPremium = false;
if (compra2 >= 150000 || esPremium) {
    console.log('envío gratuito');
} else {
    console.log('sin envio gratuito');
}

// Terenario
// let compra2 = 120000;
// let esPremium = false;
// let resultado4 = compra2 >= 150000 || esPremium ? 'envío gratuito' : 'sin envio gratuito';
// console.log(resultado4);


// 39. Categoría de edad
// Clasifica a una persona según su edad:
// - Menor de 13: niño.
// - De 13 a 17: adolescente.
// - De 18 a 59: adulto.
// - 60 o más: adulto mayor.
let edad6 = 17;
if (edad6 < 13) {
    console.log('niño');
} else if (edad6 >= 13 && edad6 <= 17) {
    console.log('adolescente');
} else if (edad6 >= 18 && edad6 <= 59) {
    console.log('adulto');
} else {
    console.log('adulto mayor')
}


// 40. Número positivo, negativo o cero
// Crea una variable llamada numero5 y utiliza if, else if y else para mostrar:
// - Si es mayor que 0: "positivo".
// - Si es menor que 0: "negativo".
// - Si es igual a 0: "cero".
let numero5 = -5;
if (numero5 > 0) {
    console.log('positivo');
} else if (numero5 < 0) {
    console.log('negativo');
} else {
    console.log('cero');
}