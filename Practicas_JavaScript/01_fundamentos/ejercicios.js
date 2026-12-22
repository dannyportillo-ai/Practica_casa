// 1. Mayúsculas
// Convierte el nombre a mayúsculas.
let nombre = "danny";
console.log(nombre.toLocaleUpperCase());


// 2. Minúsculas
// Convierte la ciudad a minúsculas.
let ciudad = "BOGOTA";
console.log(ciudad.toLocaleLowerCase());


// 3. Longitud
// Comprueba cuántos caracteres tiene.
let palabra = "JavaScript";
console.log(palabra.length);


// 4. Mayor de edad
// Comprueba si la persona es mayor de edad. Debe devolver true o false.
let edad = 18;
console.log(edad >=18);


// 5. Número par
// Comprueba si el número es par.
let numero = 14;
console.log(numero % 2 === 0);


// 6. Comparaciones
// Comprueba si el primer número es mayor que el segundo.
let numero1 = 25;
let numero2 = 40;
console.log(numero1 > numero2);


// 7. Contiene una palabra
// Comprueba si la frase contiene la palabra "JavaScript".
let frase = "Estoy aprendiendo JavaScript";
console.log(frase.includes("JavaScript"));


// 8. Contraseña
// Comprueba si tiene al menos 8 caracteres.
let contraseña = "danny123";
console.log(contraseña.length >=8);


// 9. Dos condiciones
// Comprueba si cumple ambas condiciones para poder ingresar.
let edad1 = 20;
let tieneDocumento = true;
console.log(edad1 >= 18 && tieneDocumento);


// 10. Arrays
// Comprueba si el array contiene "River Plate".
let equipos = ["Nacional", "River Plate", "Real Madrid"];
console.log(equipos.includes("River Plate"));


// 11. Eliminar espacios
// Elimina los espacios innecesarios al principio y al final del nombre.
let nombre1 = '   Danny Portillo   ';
console.log(nombre1.trim());


// 12. Extrae una palabra
// Obtén únicamente la palabra "Script".
let lenguaje = 'JavaScript';
console.log(lenguaje.slice(4));


// 13.Reemplazar palabras
// Cambia "Python" por "JavaScript".
let frase1 = 'Me gusta Python';
console.log(frase1.replaceAll('Python', 'JavaScript'));


// 14. Agregar un elemento
// Agrega "Real Madrid" al final de la lista.
let equipos1 = ['River Plate', 'Nacional'];
equipos1.push('Real Madrid');
console.log(equipos1);


// 15. Eliminar un elemento
// Elimina el último elemento de la lista.
let frutas = ['Manzana', 'Pera', 'Banano'];
frutas.pop();
console.log(frutas);


// 16. Buscar una posición
// Comprueba en qué posición se encuentra "Verde".
let colores = ['Rojo', 'Azul', 'Verde', 'Negro'];
console.log(colores.indexOf('Verde'));


// 17. Separar un texto
// Convierte ese texto en una lista de nombres.
let nombres = 'Danny, Pamela, Carlos';
console.log(nombres.split(', '));


// 18. Separar un texto
// Une las palabras en una sola frase, separadas por espacios.
let palabras = ['Estoy', 'aprendiendo', 'JavaScript'];
console.log(palabras.join(' '));


// 19. Eliminar duplicados (reto)
// Crea una nueva lista que contenga los números sin repetir.
let numeros = [1, 2, 3, 2, 4, 1, 5];
let unicos = new Set(numeros);
let resultado = [...unicos];
console.log(resultado);


// 20. Buscar el número mayor (reto)
// Obtén el número más grande de la lista.
let numeros1 = [15, 8, 32, 4, 21];
let mayor = Math.max(...numeros1);
console.log(mayor);


// 21. Mayúsculas y mayor de edad
// Convertir todo el nombre a mayúscula, comprobar si la edad es mayor o igual a 18.
let nombre2 = 'danny portillo';
let edad2 = 17;
console.log(nombre2.toLocaleUpperCase());
console.log(edad2 >= 18);


// 22. Transformación de texto
// Comprueba que la ciudad no tenga espacios sobrantes y convierte ambos textos a mayúsculas.
let ciudad1 = '  bogotá  ';
let pais = 'colombia';
console.log(ciudad1.trim().toLocaleUpperCase());
console.log(pais.toUpperCase());


// 23. Búsqueda en arrays
// Comprueba si Atlético Nacional está en la lista de equipos.
let equipos2 = ['Real Madrid', 'River Plate', 'Atlético Nacional'];
console.log(equipos2.includes('Atlético Nacional'));


// 24. Comparación de números
// Comprueba si el promedio es mayor o igual a 3.0.
let promedio = 3.8;
console.log(promedio >= 3.0);


// 25. Longitud de texto
// Comprueba si la contraseña tiene al menos 8 caracteres.
let contraseña1 = 'RiverPlate2026';
console.log(contraseña1.length >= 8);


// 26. Búsqueda de texto
// Comprueba si el nombre contiene la palabra «Danny».
let usuario = 'Danny Portillo';
console.log(usuario.includes('Danny'));


// 27. Operadores lógicos
// Comprueba si la persona es mayor de edad y tiene documento.
let edad3 = 20;
let tieneDocumento1 = true;
console.log(edad3 >= 18 && tieneDocumento1);


// 28. Manipulación de arrays
// Agrega «Atlético Nacional» al final de la lista y muestra el array actualizado.
let equipos3 = ['River Plate', 'Real Madrid'];
equipos3.push('Atlético Nacional');
console.log(equipos3);


// 29. Eliminar elementos
// Elimina el último elemento del array y muestra el resultado.
let frutas1 = ['Manzana', 'Pera', 'Banano', 'Uva'];
frutas1.pop();
console.log(frutas1);


// 30. Obtener el número mayor
// Encuentra el número más grande del array y muéstralo en consola
let numeros2 = [12, 45, 7, 89, 23];
let mayor1 = Math.max(...numeros2);
console.log(mayor1);