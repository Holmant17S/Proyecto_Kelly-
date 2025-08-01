'use strict'
/* *crear e insertar elementos en el dom */

const articuloPatos = document.createElement('article');
//atributos
articuloPatos.id ="art-duck";
articuloPatos.className ="articulos";
articuloPatos.style = "color:blue; background-color lihgblue; padding:10px margin:10px; border-radius:5px"
//insertas p en el parrafo
const parrafoPatos = document.createElement ('p');
parrafoPatos.textContent ="los patos mfghjkjhbv bnm";
//insertar el elemento dom
document.body.appendChild(articuloPatos);
//insertar el parrafo en el articulo
articuloPatos.appendChild(parrafoPatos);
//necesito otro parrafo pero no puedo copiarlo de forma convencional si no que tengo que hacerlo a travez de la clonacion
const parrafoRoedores = parrafoPatos.cloneNode('true');
parrafoRoedores.textContent = "los roedores adfsgdhjiopoaiuh";
// insertar el parrafo de roedores en el articulo
articuloPatos.appendChild(parrafoRoedores);