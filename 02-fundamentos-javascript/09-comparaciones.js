/**
 * @file        09-comparaciones.js
 * @description Comparaciones numéricas, de cadenas, igualdad estricta vs flexible y casos especiales (null/undefined).
 * @author      Ernesto
 * @date        09-12-2026
 */

"use strict";

// 1. Comparaciones numéricas básicas
let edadUsuario = 18;
let edadMinima = 18;

let esMayor = edadUsuario > edadMinima;
let esMayorIgual = edadUsuario >= edadMinima;
let esMenor = edadUsuario < edadMinima;
let esMenorIgual = edadUsuario <= edadMinima;

// 2. Comparación de cadenas (orden lexicográfico / Unicode)
let cadena1 = "Zorro";
let cadena2 = "Árbol";
let esMayorTexto1 = cadena1 > cadena2;

let cadena3 = "abc";
let cadena4 = "ab";
let esMayorTexto2 = cadena3 > cadena4;

// 3. Igualdad flexible (==) vs. Igualdad estricta (===)
let numero = 5;
let texto = "5";
let igualdadFlexible = numero == texto;   // true (convierte "5" a 5)
let igualdadEstricta = numero === texto;  // false (distinto tipo de dato)

let cero = 0;
let falso = false;
let ceroFlexible = cero == falso;         // true (convierte false a 0)
let ceroEstricta = cero === falso;        // false (number vs boolean)

// 4. Caso especial: null y undefined
let nuloVsIndefinidoFlexible = null == undefined;   // true (regla especial en JS)
let nuloVsIndefinidoEstricta = null === undefined;  // false (tipos distintos)

// 5. Salida en consola etiquetada con backticks
console.log(`--- Comparaciones numéricas ---`);
console.log(`Mayor (>): ${esMayor}`);
console.log(`Mayor o igual (>=): ${esMayorIgual}`);
console.log(`Menor (<): ${esMenor}`);
console.log(`Menor o igual (<=): ${esMenorIgual}`);

console.log(`\n--- Comparaciones de texto ---`);
console.log(`"Zorro" > "Árbol": ${esMayorTexto1}`);
console.log(`"abc" > "ab": ${esMayorTexto2}`);

console.log(`\n--- Igualdad (== vs ===) ---`);
console.log(`5 == "5": ${igualdadFlexible}`);
console.log(`5 === "5": ${igualdadEstricta}`);
console.log(`0 == false: ${ceroFlexible}`);
console.log(`0 === false: ${ceroEstricta}`);

console.log(`\n--- Casos especiales ---`);
console.log(`null == undefined: ${nuloVsIndefinidoFlexible}`);
console.log(`null === undefined: ${nuloVsIndefinidoEstricta}`);
