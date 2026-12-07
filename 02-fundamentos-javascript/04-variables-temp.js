/**
 * @file        04-variables-temp.js
 * @description Uso de variables temporales
 * @author      Ernesto
 * @date        06-12-2026
 */

"use strict";
let a = "primero";
let b="segundo";

console.log("Valores orginales");
console.log(a);
console.log(b);

let temp;
temp=a;
a=b;
b=temp;

console.log("Depsues del una var temporal!");
console.log(a);
console.log(b);
