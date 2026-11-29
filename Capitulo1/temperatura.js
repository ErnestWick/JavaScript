/**
 * @file        temperatura.js
 * @description Muestra un mensaje de alerta según la temperatura actual.
 * @author      Ernesto
 * @date        2026-11-28
 */
let temperatura=17;

if(temperatura >= 25)
{
    console.log("alerta de calor");
}
else if(temperatura >= 15 && temperatura < 25)
{
console.log("temperatura agradable");
}
else 
{
    console.log("alerta de frio");
}