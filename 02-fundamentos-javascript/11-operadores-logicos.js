/**
 * @file        11-operadores-logicos.js
 * @description Práctica de operadores lógicos (||, &&, !) y cortocircuito.
 * @author      Ernesto
 * @date        29-12-2026
 */

"use strict";

// 1. Datos de entrada
let usuario = "";
let alias = "Ernesto_QA";
let edad = 25;
let tieneCredencial = true;
let cuentaSuspendida = false;
let esAdministrador = false;

// 2. Nombre a mostrar (respaldo con OR)
let nombreMostrado = usuario || alias || "Anónimo";
console.log(nombreMostrado);

// 3. Acceso general (todas las condiciones deben cumplirse)
let puedeIngresar = tieneCredencial && edad >= 18 && !cuentaSuspendida;
console.log(puedeIngresar);

// 4. Permiso de edición (precedencia controlada con paréntesis)
let puedeEditar = puedeIngresar && (esAdministrador || edad > 30);
console.log(puedeEditar);

// 5. Mensaje en cortocircuito
puedeIngresar && console.log("Acceso concedido a: " + nombreMostrado);
