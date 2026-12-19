/**
 * @file        10-condicionales.js
 * @description Ejercicios prácticos de estructuras condicionales (if/else, truthy/falsy y operador ternario).
 * @author      Ernesto
 * @date        09-12-2026
 */

"use strict";

let edad = 20;

//Condicional basico  if/else (Verificación de edad)
if (edad > 18) {
    console.log("Acceso permitido:eres mayor de edad.")
} else {
    console.log("Acceso denegado:eres menor de edad.");
}

//Multiples condiciones con if else
let calificacion = 85;
if (calificacion >= 90) {
    console.log("Excelente");
} else if (calificacion >= 70) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}

//Evaluación Truthy Falsy
let nombreUSusario = "Lucy";
if (nombreUSusario !== "") {
    console.log(`Bienvenido: ${nombreUSusario}`);

} else {
    console.log("Por favor, ingresa tu nombre de usuario");
}

//Operador ternario

let mensajeAcceso = (edad >= 18) ? "Acceso permitido" : "Acceso denegado";
console.log(mensajeAcceso);


let resultado = (calificacion >= 90) ? "Excelente" :
    (calificacion >= 70) ? "Aprobado" : "Reprobado";
console.log(resultado);
