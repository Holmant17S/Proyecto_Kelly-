'use strict'

document.addEventListener('DOMContentLoaded', () => {
    const btnOK = document.getElementById('ok');
    const ListaNotas = document.getElementById('listaNotas');
    
    const btnPromedio = document.createElement('button');
    btnPromedio.type = "button";
    btnPromedio.textContent = "Promedio";
    btnPromedio.className = "btn btn-info";
    
    btnOK.addEventListener('click', () => {
        let cantNotas = document.getElementById('cantNotas').value;
        
        if (!isNaN(parseInt(cantNotas)) && parseInt(cantNotas) >= 2 && parseInt(cantNotas) <= 10) {
            for(let i = 0; i < cantNotas; i++){
                const div = document.createElement('div');
                div.className = 'col-md-6 col-sm-6';
                
                const label = document.createElement('label');
                label.textContent = `Nota ${i + 1}:`;
                
                const input = document.createElement('input');
                input.setAttribute('type', 'number');
                input.setAttribute('id', 'nota');
                input.max = 5;
                input.min = 0;
                input.className = "form-control";
                
                div.appendChild(label);
                div.appendChild(input);
                ListaNotas.appendChild(div);
            }
            ListaNotas.appendChild(btnPromedio);
        } else {
            alert('Ingrese cantidad válida entre 2 y 10');
        }
    });
    
    btnPromedio.onclick = function(){
        let arrayInput = document.querySelectorAll('input[id^="nota"]');
        let promedio = 0;
        let notasValidas = 0;
        
        arrayInput.forEach(e => {
            let valor = parseFloat(e.value);
            if(!isNaN(valor) && valor >= 0 && valor <= 5){
                promedio += valor;
                notasValidas++;
            }
        });
        
        if(notasValidas > 0) {
            promedio = promedio / notasValidas;
            alert(`El promedio es: ${promedio.toFixed(2)}`);
        } else {
            alert('Ingrese notas válidas entre 0 y 5');
        }
    }
});