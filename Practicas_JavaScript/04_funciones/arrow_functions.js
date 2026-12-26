const multiplicar = (a, b) => {
    return a * b;
};

console.log(multiplicar(6, 4));


const restar = (a, b) => {
    return a - b;
}
console.log(restar(15, 7));


const sumar = (a, b) => a + b;

console.log(sumar(10, 5));


const cuadrado = (a) => a * a;

console.log(cuadrado(5)); 

// O

const cuadrado1 = a => a * a;

console.log(cuadrado1(5));


// 1. Sin parámetros
// Crea una Arrow Function llamada presentacion que:
// - No reciba parámetros.
// - Devuelva el texto 'Estoy aprendiendo JavaScript'.
// - Muestre el resultado con console.log().
const presentacion = () => {
    return 'Estoy aprendiendo JavaScript';
}

console.log(presentacion());


// 2. Con un parámetro
// Crea una Arrow Function llamada saludar que:
// 1. Reciba un parámetro llamado nombre.
// 2. Use return para devolver 'Hola, ' seguido del nombre.
// 3. Muestre el resultado con console.log().
// 4. Llámala enviando tu nombre.
const saludar = (nombre) => {
    return 'Hola ' + nombre;
}

console.log(saludar('Danny'));


// 3. Una operación matemática
// Crea una Arrow Function llamada cuadrado que:
// 1. Reciba un parámetro llamado numero.
// 2. Use return para devolver el número multiplicado por sí mismo.
// 3. Muestre el resultado con console.log().
const cuadrado2 = (numero) => numero * numero;

console.log(cuadrado2(7));


// 4. Dos parámetros
// Crea una Arrow Function llamada sumar que:
// 1. Reciba dos parámetros llamados a y b.
// 2. Use return para devolver la suma.
// 3. Muestre el resultado con console.log().
const sumar1 = (a, b) => {
    return a + b;
}

console.log(sumar1(7, 9));


// 5. Return explícito
// Crea una Arrow Function llamada multiplicar que:
// 1. Reciba dos parámetros.
// 2. Utilice llaves {} y return.
// 3. Devuelva la multiplicación de ambos números.
// 4. Muestre el resultado con console.log().
const multiplicar1 = (a, b) => {
    return a * b;
}

console.log(multiplicar1(9, 8));


// 6. Return implícito
// Crea una Arrow Function llamada restar que:
// 1. Reciba dos parámetros.
// 2. Devuelva la resta directamente después de =>.
// 3. No utilice llaves {} ni return.
// 4. Muestre el resultado con console.log().
const restar1 = (a, b) => a - b;

console.log(restar1(105, 82));


// 7. Convertir una función tradicional
// Convierte la siguiente función en una Arrow Function:
// 1. Conserva los parámetros a y b.
// 2. Conserva la operación de división.
// 3. Utiliza const y =>.
// 4. Conserva el return.
// 5. Muestra el resultado con console.log().

// function dividir(a, b) {
//     return a / b;
// }
const dividir = (a, b) => {
    return a / b;
}

console.log(dividir(44, 4));


// 8. Parámetro predeterminado
// Crea una Arrow Function llamada bienvenida que:
// 1. Reciba un parámetro llamado nombre.
// 2. Tenga 'Invitado' como valor predeterminado.
// 3. Use return para devolver 'Bienvenido, ' seguido del nombre.
// 4. Muestre el resultado con console.log().
// 5. Pruébala con y sin enviar un nombre.
const bienvenida = (nombre = 'Invitado') => {
    return 'Bienvenido ' + nombre;
}

console.log(bienvenida('Danny'));


// 9. Detectar y corregir el error
// Observa el siguiente código y corrígelo para que:
// 1. La función despedir reciba un parámetro llamado nombre.
// 2. Devuelva 'Adiós, ' seguido del nombre.
// 3. Se ejecute correctamente.
// 4. Muestre el resultado con console.log().

// const despedir = (nombre) => {
//     return 'Adiós, ' + nombre;
// }

// console.log(despedir);
const despedir = (nombre) => {
    return 'Adiós, ' + nombre;
}

console.log(despedir('Juan'));


// 10. Tu propia función
// Crea una Arrow Function llamada calcularEdad que:
// 1. Reciba un parámetro llamado nacimiento.
// 2. Calcule la edad aproximada usando el año 2026.
// 3. Use return para devolver el resultado.
// 4. Muestre el resultado con console.log().
const calcularEdad = (nacimiento) => {
    return 2026 - nacimiento;
}

console.log(calcularEdad(2005));


// THIS es una función tradicional
const estudiante = {
    nombre: 'Danny',

    presentarse: function() {
        console.log(' Mi nombre es ' + this.nombre);
    }
};

estudiante.presentarse();



// forEach(). Es un método que permite recorrer un arreglo y ejecutar una función por cada elemento
const frutas = ['Manzana', 'Pera', 'Mango'];

frutas.forEach((fruta) => {
    console.log(fruta);
});


const lenguajes = ['JavaScript', 'Python', 'Java', 'C++'];

lenguajes.forEach((lenguaje) => {
    console.log(lenguaje);    
});

// O
const lenguajes1 = ['JavaScript', 'Python', 'Java', 'C++']

lenguajes1.forEach((lenguaje) => console.log(`${lenguaje}`));


const estudiantes = ['Juan', 'Carlos', 'Pipe'];

estudiantes.forEach((estudiante, indice) => console.log(`${estudiante}, ${indice}`));

const numeros = [2, 4, 6, 8, 10];

numeros.forEach((numero) => console.log(numero * 2))
