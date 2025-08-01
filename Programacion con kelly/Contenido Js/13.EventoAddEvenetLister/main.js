'use strict';

// Función principal
function notasPromedio(){
    calcularPromedio();
}

// Eventos
const btnPropiedad = document.getElementById('btn3Promedio');
btnPropiedad.onclick = calcularPromedio;

const btnAddEvenl = document.querySelector('#btnPromedio');
btnAddEvenl.addEventListener('click', calcularPromedio);

// Función de cálculo
function calcularPromedio() {
    let cantNotas = prompt("Cantidad de notas:");
    
    if (isNaN(cantNotas) || cantNotas < 2 || cantNotas > 10) {
        alert("Cantidad erronea (2-10)");
        return;
    }
    
    let suma = 0;
    let notasValidas = 0;
    
    for(let i = 0; i < cantNotas; i++){
        let nota = prompt("Nota " + (i + 1) + ":");
        
        if (!isNaN(nota) && nota >= 0 && nota <= 5) {
            suma += parseFloat(nota);
            notasValidas++;
        } else {
            alert("Nota erronea (0-5)");
            i--;
        }
    }
    
    if (notasValidas > 0) {
        alert("El promedio es: " + (suma / notasValidas).toFixed(2));
    }
}