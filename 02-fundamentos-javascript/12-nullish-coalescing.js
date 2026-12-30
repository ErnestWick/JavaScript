/**
 * @file        12-nullish-coalescing.js
 * @description Comparación entre el operador OR (||) y Nullish Coalescing (??).
 * @author      Ernesto
 * @date        30-12-2026
 */

"use strict";

// 1. Datos de entrada (const porque no serán reasignados)
let intentosFallidos=0;
let tiempoEspera=null;
let mensajePersonalizado=undefined;
let modoSilencioso=false;


//2. Comparación entre || y ??
let intentosConOr=intentosFallidos || 3;
let intentosReales= intentosFallidos ?? 3;
let timeoutFinal=tiempoEspera ?? 5000;
let saludoFinal=mensajePersonalizado ?? "Bienvenido al sistema"
let silencioFinal=modoSilencioso ?? true;

// 3. Salida descriptiva en consola
console.log(`Intentos con || (ignora 0): ${intentosConOr}`);
console.log(`Intentos con ?? (respeta 0): ${intentosReales}`);
console.log(`Timeout final: ${timeoutFinal} ms`);
console.log(`Saludo: ${saludoFinal}`);
console.log(`Modo silencioso: ${silencioFinal}`);