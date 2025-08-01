/*Modos de trabajar en JS: slooping y strict*/

'use strict';
/*
* contenedores: var -> global, let-> local, const-> constante-local
*/

var vari1 = "23";
let vari2 = "Hla";
const vari3 = "Soy una constante";
if(true){
    var vari1 = 23;
    var num1 = 10;
    let vari2 = 50;
    console.log(vari2);
}

console.log(vari1, "", vari2);
console.log(num1);