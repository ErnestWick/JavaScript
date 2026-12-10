/**
 * @file        08-operadores-matematicos.js
 * @description Programa que permite utilizar los operadores matemáticos +, -, *, /, %, ** (Potencia), suma y asignación, resta y asignación.
 * @author      Ernesto
 * @date        09-12-2026
 */

"use strict";

// 1 y 2. Operadores aritméticos básicos
let a = 15;
let b = 4;
let suma, resta, mul, div;

suma = a + b;
resta = a - b;
mul = a * b;
div = a / b;

let res = a % b;
let pot = 4 ** 3;

// 3. Operador unario + (conversión rápida a número)
let num1 = "25", num2 = "10";
let total = +num1 + +num2;

// 4. Asignación compuesta e incremento (+=, -=, ++, --)
let puntuacion = 100;
puntuacion += 50;
puntuacion -= 20;
puntuacion++;

// 5. Salida en consola
console.log(`a = ${a}, b = ${b}`);
console.log(`Suma = ${suma}, Resta = ${resta}, Multiplicación = ${mul}, División = ${div}, Residuo = ${res}, Potencia = ${pot}`);
console.log(`Suma unaria = ${total}`);
console.log(`Puntuación = ${puntuacion}`);
