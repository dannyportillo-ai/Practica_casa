// console.log(' [O O] ');
// console.log(' | ^ | ');
// console.log(' |___| ');
// console.log(' /| |\\ ');
// console.log('/_| |_\\');

function personaje(nombre, color, espacios) {
    console.log('Hola, ' + nombre);
    console.log('Color: ' + color);
    console.log(' '.repeat(espacios) + ' [O O] ');
    console.log(' '.repeat(espacios) + ' | ^ | ');
    console.log(' '.repeat(espacios) + ' |___| ');
    console.log(' '.repeat(espacios) + ' /| |\\ ');
    console.log(' '.repeat(espacios) + '/_| |_\\');
}


// for (let i = 0; i <=20; i++) {
//     personaje('Danny', 'Verde', i);
// }

// setTimeout(() => {
//     console.log('Hola Danny');
// }, 2000); 

// setTimeout(() => {
//      personaje('Danny', 'Verde', 10);
// }, 2000);

// setTimeout(() => {
//     personaje('Danny', 'Verde', 20);
// }, 4000);

// function contar(numero) {
//     console.log(numero);

//     if (numero < 5) {
//         contar(numero + 1)
//     }
// }
// contar(1);

// function mover(espacios) {
//     personaje('Danny', 'Verde', espacios);

//     if (espacios < 20) {
//         mover(espacios + 1);
//     }
// }

// mover(0);


// PRIMERA PARTE
// let temporizador;
// let detenido = false;
// function mover(espacios, direccion) {
//     console.clear();
//     personaje('Danny', 'Verde', espacios);

//     if (espacios === 0) {
//         direccion = 1;
//     }

//     if (espacios < 20) {
//         temporizador = setTimeout(() => {
//             mover(espacios + direccion, direccion);
//         }, 200);
//     } else {
//         direccion = -1;
//         temporizador = setTimeout(() => {
//             mover(espacios + direccion, direccion);
//         }, 200);
//     }

// }
// mover(0, 1);
// console.log(process.stdin.isTTY);
// process.stdin.setRawMode(true);
// process.stdin.resume();

// process.stdin.on('data', (tecla) => {
//     if (detenido) {
//         detenido = false;
//         mover(0, 1);
//     } else {
//         detenido = true;
//         clearTimeout(temporizador);
//     }
// });


// Segunda parte
let temporizador;
let detenido = false;
let posicion = 0;
let direccion = 1;
function mover() {
    console.clear();
    personaje('Danny', 'Verde', posicion);

    if (posicion === 0) {
        direccion = 1;
    }

    if (posicion < 20) {
        temporizador = setTimeout(() => {
            posicion += direccion;
            mover();
        }, 200);
    } else {
        direccion = -1;
        temporizador = setTimeout(() => {
            posicion += direccion;
            mover();
        }, 200);
    }

}
mover();
console.log(process.stdin.isTTY);
process.stdin.setRawMode(true);
process.stdin.resume();

// process.stdin.on('data', (tecla) => {
//     if (detenido) {
//         detenido = false;
//         mover();
//     } else {
//         detenido = true;
//         clearTimeout(temporizador);
//     }
// });

// La tecla 'X' cierra el programa
// process.stdin.on('data', (tecla) => {

//     if (tecla.toString().toLowerCase() === 'x') {
//         clearTimeout(temporizador);
//         process.exit();
//     }

//     if (detenido) {
//         detenido = false;
//         mover();
//     } else {
//         detenido = true;
//         clearTimeout(temporizador);
//     }

// });
     
// Tecla ESPACIO = Pausar / reanudar, Tecla X = Salir
process.stdin.on('data', (tecla) => {
    let teclaPresionada = tecla.toString().toLowerCase();

    if (teclaPresionada === 'x') {
        clearTimeout(temporizador);
        process.exit();
    }

    if (teclaPresionada === ' ') {
        if (detenido) {
            detenido = false;
            mover();
        } else {
            detenido = true;
            clearTimeout(temporizador);
        }
    }
});