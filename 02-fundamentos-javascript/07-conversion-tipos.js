/**
 * @file        07-conversion-tipos.js
 * @description Conversión explícita de tipos de datos (Number, parseInt, Boolean, String) y verificación con typeof.
 * @author      Ernesto
 * @date        08-12-2026
 */

// 1. Datos de entrada (simulan valores sin procesar de un formulario)
"use strict";
let precio="89.99";
let cantidad="2";
let codigDescuento="";
let envio=null;

// 2. Conversiones explícitas con nombres descriptivos
let precioNumero=Number(precio);
let cantidadNumero=parseInt(cantidad);
let tieneDescuento=Boolean(codigDescuento);
let costoEnvio=Number(envio);

//3. Cálculo  y conversión a texto
let total=precioNumero * cantidadNumero;
let totalTexto=String(total);

// 4. Salida con backticks y comprobación de tipos
console.log(`Total a pagar: $${totalTexto} (Descuento activo: ${tieneDescuento}, Envío: $${costoEnvio})`);

console.log(typeof precioNumero);   // number
console.log(typeof cantidadNumero); // number
console.log(typeof tieneDescuento); // boolean
console.log(typeof costoEnvio);     // number (null convertido a número es 0)
console.log(typeof totalTexto);     // string