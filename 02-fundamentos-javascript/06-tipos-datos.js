/**
 * @file        06-tipos-datos.js.
 * @description Tipos de datos primitivos, uso de backticks y el operador typeof.
 * @author      Ernesto
 * @date        07-12-2026
 */

"use strict";

const nombreProducto="Teclado mecánico";
const precio=89.99;
const enStock=true;
const cuponDescuento=null;
let fechaEntrega=undefined;


console.log(`Este es mi producto: ${nombreProducto}, precio: $${precio}, disponible: ${enStock}`);

console.log(typeof nombreProducto); //string
console.log(typeof precio); //number
console.log(typeof enStock); //boolean
console.log(typeof cuponDescuento); //object histórico en JS
console.log(typeof fechaEntrega); //undefined
