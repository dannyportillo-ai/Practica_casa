// 41. Cuenta regresiva
// Crea una variable contador que empiece en 10.
// Utiliza while para mostrar los números del 10 al 1, disminuyendo de uno en uno.
let contador = 10;
while (contador >= 1) {
    console.log(contador);
    contador--;
}


// 42. Números pares
// Crea una variable numero que empiece en 2.
// Utiliza while para mostrar los números pares del 2 al 20, aumentando de 2 en 2.
let numero6 = 2;
while (numero6 <= 20) {
    console.log(numero6);
    numero6 += 2;
}


// 43. Suma acomulada
// Crea dos variables:
// - numero: comienza en 1.
// - suma: comienza en 0.
// Utiliza while para sumar todos los números del 1 al 5 y muestra el resultado final.
let numero7 = 1;
let suma = 0;
while (numero7 <= 5) {
    suma = suma + numero7;
    numero7++;
}
console.log(suma);


// 44. Saltar un número
// Muestra los números del 1 al 10, pero sin mostrar el número 5.
let numero8 = 0;
while (numero8 <= 9) {
    numero8++;
    if (numero8 === 5) {
        continue;
    }
    console.log(numero8);
}


// 45. Determinar el ciclo
// Muestra los números del 1 al 10, pero detén el ciclo cuando llegue al 7.
let numero9 = 1;
while (numero9 <= 10) {
    if (numero9 === 7) {
        break;
    }
    console.log(numero9) 
        numero9++;
}


// 46. Cuenta regresiva
// Crea una variable llamada contador1 que empiece en 10.
// Utiliza for para mostrar los números del 10 al 1, disminuyendo de uno en uno.
for (let contador1 = 10; contador1 >= 1; contador1-- ) {
    console.log(contador1);
}


// 47. Números pares
// Utiliza for para mostrar los números pares del 2 al 20, aumentando de 2 en 2.
for (let pares = 2; pares <=20; pares+= 2) {
    console.log(pares);
}


// 48. Suma acumulada
// Crea dos variables:
// - numero10: comienza en 1.
// - suma: comienza en 0.
// Utiliza for para sumar todos los números del 1 al 5.
let suma1 = 0;
for (let numero10 = 1; numero10 <= 5; numero10++) {
    suma1 = suma1 + numero10;
}
console.log(suma1);


// 49. Saltar un número
// Muestra los números del 1 al 10, pero sin mostrar el número 5.
for (let numero11 = 1; numero11 <= 10; numero11++) {
    if (numero11 === 5) {
        continue;
    }
    console.log(numero11);
}


// 50. Detener el ciclo
// Muestra los números del 1 al 10, pero detén el ciclo cuando llegue al 7.
for (let numero12 = 1; numero12 <= 10; numero12++) {
    if (numero12 === 7) {
        break;
    }
    console.log(numero12);
}


// 51. Cuenta regresiva
// Imagina que estás creando un pequeño temporizador.
// Debes mostrar los números del 15 al 0, disminuyendo de 3 en 3.
for (let cuenta = 15; cuenta >= 0; cuenta-= 3) {
    console.log(cuenta);
}


// 52. Productos revisados
// Una tienda tiene 8 productos.Muestra <<Produto revisado>> una vez por cada producto
for (let producto = 1; producto <= 8; producto++) {
    console.log('producto revisado');
}


// 53. Cuenta regresiva
// Muestra los números del 20 al 2, dismunuyendo de 2 en 2
for (let cuenta1 = 20; cuenta1 >=2; cuenta1-= 2) {
    console.log(cuenta1);
}


// 54. Acumulando puntos
// Empiezas con 0 puntos y sumas 5 puntos en cada repetición hasta llegar a 50.
// Debes mostrar el puntaje en cada repetición.
let puntos = 0;
while (puntos <=45) {
    puntos+= 5;
    console.log(puntos);
}


// 55. Números impares
// Muestra todos los números impares desde 1 hasta 19.
for (let impares = 1; impares <= 19; impares+= 2){
    console.log(impares);
}


// 56. Ahorro
// Empiezas con $0 ahorrados y agregas $10.000 en cada repetición.Continúa hasta alcanzar los $100.000.
let ahorrados = 0;
while (ahorrados <= 90000) {
    ahorrados+= 10000;
    console.log(ahorrados);
}


// 57. Tabla de multiplicar
// Muestra la tabla del 7, desde:
// 7 × 1
// Hasta 7 × 10.
// Muestra cada operación y su resultado en consola.
let numero13 = 1;
while (numero13 <= 10) {
    let resultado5 = 7 * numero13;
    console.log(`7 x ${numero13} = ${resultado5}`);
    numero13++;
} 


// 58. Temperatura 
// Una temperatura empieza en 30 °C y baja de 5 en 5 hasta llegar a 0 °C.
for (let temperatura = 30; temperatura >= 0; temperatura-= 5) {
    console.log(temperatura);
}


// 59. Sumando números
// Suma todos los números desde el 1 hasta el 10 y muestra únicamente el resultado final.
let suma2 = 0;
for (let numero14 = 1; numero14 <=10 ; numero14++) {
    suma2 = suma2 + numero14;
}
console.log(suma2);


// 60. Contador de intentos
// Empieza con 1 intento.
// Mientras los intentos sean menores que 6:
// Muestra el número del intento.
// Aumenta el contador en 1.
let intentos = 0;
while (intentos <= 5) {
    intentos++;
    console.log(intentos);
}


// 61. Múltiplos de 4
// Muestra todos los múltiplos de 4 desde 4 hasta 40.
let multiplos = 0;
while (multiplos <=36) {
    multiplos+= 4;
    console.log(multiplos);
}

for (let multiplo = 4; multiplo<=40; multiplo+=4) {
    console.log(multiplo);
}


// 62. Clsificador de números 
// Debes crear un programa que indique:
// Si el número es positivo, negativo o cero.
// Si es par o impar.
let numero15 = 15;
if (numero15 > 0) {
    console.log('positivo');
} else if (numero15 < 0) {
    console.log('negativo');
} else  {
    console.log('cero');
}

if (numero15 % 2 !== 0) {
    console.log('impar');
} else {
    console.log('par');
}


// 63. Suma de números pares
// Recorre los números del 1 al 20 y realiza lo siguiente:
// 1. Identifica cuáles son pares.
// 2. Suma esos números en una variable acumuladora.
// 3. Muestra únicamente el resultado final.
let total = 0;
for (let suma3 = 1; suma3 <= 20; suma3++) {
    if (suma3 % 2 === 0) {
        total += suma3;
    }
}
console.log(total);


// 64. Contador números positivos
// Tienes una serie de 10 números. Debes:
// 1. Recorrerlos del 1 al 10.
// 2. Identificar cuáles son mayores que 5.
// 3. Contar cuántos cumplen esa condición.
// 4. Mostrar únicamente la cantidad final.
let mayor2 = 0;
for (let contador2 = 1; contador2 <=10; contador2++) {
    if (contador2 > 5) {
        mayor2++
    }
}
console.log(mayor2);


// 65: Números múltiplos
// Recorre los números del 1 al 30.
// 1. Identifica los múltiplos de 3.
// 2. Cuenta cuántos hay.
// 3. Muestra únicamente la cantidad final.
let multiplos1 = 0;
for (let multiplo = 1; multiplo <=30; multiplo++) {
    if (multiplo % 3 === 0) {
        multiplos1++
    }
}
console.log(multiplos1);


// 66. Suma de números impares
// Recorre los números del 1 al 15 y:
// 1. Identifica los números impares.
// 2. Súmalos utilizando un acumulador.
// 3. Muestra únicamente el resultado final.
let impares = 0;
for (let numeros3 = 1; numeros3 <= 15; numeros3++) {
    if (numeros3 % 2 !== 0) {
        impares += numeros3;
    }
}
console.log(impares);

// 67. Tabla de multiplicar del 8
// Crea un programa que muestre la tabla de multiplicar del número 8, desde el 1 hasta el 10.
let tabla = 1;
while (tabla <=10) {
    let resultado6 = 8 * tabla;
    console.log(`8 x ${tabla} = ${resultado6} ` );
    tabla++
} 


// 68. Cuenta regresiva
// Muestra los números del 20 al 0, disminuyendo de 2 en 2.
let cuenta = 20;
while (cuenta >=0) {
    console.log(cuenta);
    cuenta-=2;
}


for (let cuenta = 20; cuenta >= 0; cuenta -= 2) {
    console.log(cuenta);
}


// 69. Suma de múltiplos 
// Crea un programa que sume todos los múltiplos de 4 desde el 1 hasta el 20.
let multiplos2 = 0;
for (let suma3 =1; suma3 <=20; suma3++) {
    if (suma3 % 4 === 0) {
       multiplos2 += suma3;
    }
}
console.log(multiplos2);


// 70. Contador de números
// Crea un programa que recorra los números del 1 al 50 y cuente cuántos son divisibles entre 5, pero que no sean divisibles entre 10.
// Al final debe mostrar cuántos encontró.
let cuantos = 0;
for (let numeros4 = 1; numeros4<=50; numeros4++) {
    if (numeros4 % 5 === 0 && numeros4 % 10 !== 0) {
        cuantos++
    }
}
console.log(cuantos);


// 71. Suma regresiva
// Crea un programa que comience en 100 y vaya restando 10 hasta llegar a 0.
// Al final debe mostrar la suma de todos los valores obtenidos, incluyendo el 100 y el 0.
let suma3 =0;
for (let regresiva = 100; regresiva>= 0; regresiva-= 10) {
    suma3 += regresiva;
}
console.log(suma3)

let suma4 = 0;
let regresiva1 = 100;
while (regresiva1 >=0) {
    suma4 += regresiva1;
    regresiva1 -=10;
}
console.log(suma4);