/**
 * @file        Arreglo1.js
 * @description Muestra un mensaje de alerta según la temperatura actual.
 * @author      Ernesto
 * @date        2026-11-29
 */

let temperatura=new Array(25,24,11,17,26);

function alertaTemperatura(temperatura)
{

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
}

for(let i=0; i<temperatura.length; i++)
{
    alertaTemperatura(temperatura[i]);
}   