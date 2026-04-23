const numeros = [7, 3, 6, 48, 5, 87, 37, 40, 95, 87, 47, 63, 93];
const numeros2 = [76, 43, 83, 21];

// 1. Obtener el primer elemento del array
// Enunciado: Dado un array, retorna el primer elemento del mismo.
console.log('Primer ejecericio:');
console.log(numeros[0]);
console.log();

// 2. Obtener el último elemento del array
// Enunciado: Dado un array, retorna el último elemento del mismo.
console.log('Segundo ejecericio:');
console.log(numeros[numeros.length - 1]);
console.log();

// 3. Agregar un elemento al inicio del array
// Enunciado: Agrega un elemento al inicio de un array y devuelve el array actualizado.
console.log('Tercer ejecericio:');
numeros.unshift(42);
console.log(numeros);
console.log();

// 4. Eliminar el primer elemento del array
// Enunciado: Elimina el primer elemento de un array y devuelve el array resultante.
console.log('Cuarto ejecericio:');
numeros.shift();
console.log(numeros);
console.log();

// 5. Agregar un elemento al final del array
// Enunciado: Agrega un elemento al final de un array y devuelve el array actualizado.
console.log('Quinto ejecericio:');
numeros.push(69);
console.log(numeros);
console.log();

// 6. Eliminar el último elemento del array
// Enunciado: Elimina el último elemento de un array y devuelve el array resultante.
console.log('Sexto ejecericio:');
numeros.pop(42);
console.log(numeros);
console.log();

// 7. Combinar dos arrays
// Enunciado: Dado dos arrays, combínalos en uno solo y retorna el resultado.
console.log('Séptimo ejecericio:');
console.log(numeros.concat(numeros2));
console.log();

// 8. Encontrar si un array incluye un elemento
// Enunciado: Dado un array y un elemento, verifica si el array contiene ese elemento.
console.log('Octavo ejecericio:');
console.log(numeros.includes(32));
console.log(numeros.includes(48));
console.log();

// 9. Buscar el índice de un elemento
// Enunciado: Dado un array y un elemento, encuentra el índice de la primera aparición de dicho elemento.
console.log('Noveno ejecericio:');
console.log(numeros.indexOf(48));
console.log();

// 10. Reemplazar un elemento en un array
// Enunciado: Dado un array, reemplaza un elemento en un índice específico por otro y devuelve el array modificado.
console.log('Décimo ejecericio:');
numeros[2] = 70;
console.log(numeros);
console.log();

// 11. Sumar todos los elementos del array
// Enunciado: Dado un array de números, suma todos sus elementos y devuelve el resultado.
console.log('Undécimo ejecericio:');
console.log(numeros.reduce((acc, num) => acc + num, 0));
console.log();

// 12. Multiplicar todos los elementos del array
// Enunciado: Dado un array de números, multiplica cada elemento por un valor específico y devuelve el nuevo array.
console.log('Duodécimo ejecericio:');
console.log(numeros.reduce((acc, num) => acc * num, 1));
console.log();

// 13. Filtrar números mayores a un valor
// Enunciado: Dado un array de números y un valor, devuelve un nuevo array con los números que sean mayores a ese valor.
console.log('Décimo tercero ejecericio:');
console.log(numeros.filter(num => num > 50));
console.log()

// 14. Verificar si todos los elementos son mayores a un número
// Enunciado: Dado un array de números y un valor, verifica si todos los elementos del array son mayores a ese valor.
console.log('Décimo cuarto ejecericio:');
console.log(numeros.every(num => num > 2));
console.log(numeros.every(num => num > 30));
console.log()

// 15. Obtener el primer elemento que cumple una condición
// Enunciado: Dado un array de números y un valor, encuentra el primer número que sea mayor al valor dado.
console.log('Décimo quinto ejecericio:');
console.log(numeros.find(num => num > 90));
console.log()

// 16. Imprimir cada elemento del array
// Enunciado: Dado un array de números, recorre el array e imprime cada uno de sus elementos en la consola.
console.log('Décimo sexto ejecericio:');
numeros.forEach(num => console.log(num));
console.log()

// 17. Crear un array con el doble de cada número
// Enunciado: Dado un array de números, genera un nuevo array en el que cada número sea el doble de su valor original.
console.log('Décimo séptimo ejecericio:');
console.log(numeros.map(num => num * 2));
console.log()

// 18. Convertir un array de nombres en mayúsculas
// Enunciado: Dado un array de nombres (strings), genera un nuevo array donde cada nombre esté en mayúsculas.
const nombres = ['Benito', 'Camelas', 'Mari', 'Conde', 'Playa', 'Joseba', 'Cilarte'];
console.log(nombres.map(nombre => nombre.toLocaleUpperCase()));
