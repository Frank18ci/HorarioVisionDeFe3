const btnAbrirVentana : HTMLElement | null = document.getElementById('btnAbrirVentana');
console.log(btnAbrirVentana);

let totalTiempo : number = 0;
let tBodyTablaControl : HTMLElement | null = document.querySelector('.tBodyTablaControl');
const btnEliminar : HTMLElement | null = document.querySelector("#btnEliminar")
const sltTurno : HTMLElement | null = document.getElementById('sltTurno');

const horarios : HTMLElement | null = document.getElementById('tablaControl');

const iptInicio : HTMLElement | null = document.getElementById('iptInicio');

function sumarTiempo(){
    let tiempos : HTMLCollectionOf<HTMLInputElement> = document.getElementsByClassName('tiempo') as HTMLCollectionOf<HTMLInputElement>;
    let suma : number = 0;
    for(let i = 0; tiempos.length > i ; i++){
        
        suma += parseInt(tiempos[i].value);
    }
    return suma;
}

function convierte1a2(n : number) {
    let nN = n.toString();
    return nN.length > 1 ? nN : "0" + nN;
}

function sumaHoras(h1: string, minutos: number) {
    let valores = h1.split(":")
    if(valores.length == 3){
        let hora =  parseInt(valores[0])
        let minuto = parseInt(valores[1]) + minutos
        let segundos = parseInt(valores[2]) 
        let totalSegundos = (hora * 3600) + (minuto * 60) + segundos;
        let horasN = Math.floor(totalSegundos / 3600);
        let minutosN = Math.floor((totalSegundos % 3600) / 60);
        let segundosN = totalSegundos % 60;
        return convierte1a2(horasN) + ":" + convierte1a2(minutosN) + ":" + convierte1a2(segundosN)    
    } else if(valores.length == 2){
        let hora =  parseInt(valores[0])
        let minuto = parseInt(valores[1]) + minutos
        let totalSegundos = (hora * 3600) + (minuto * 60);
        let horasN = Math.floor(totalSegundos / 3600);
        let minutosN = Math.floor((totalSegundos % 3600) / 60);
        return convierte1a2(horasN) + ":" + convierte1a2(minutosN) + ":00"    
    } else{
        console.log("Formato de hora no válido")
    }
}


function cargarHoraUnitaria(){
    let tiempos : HTMLCollectionOf<HTMLInputElement> = document.getElementsByClassName('tiempo') as HTMLCollectionOf<HTMLInputElement>;
    let inputTiempo : HTMLCollectionOf<HTMLInputElement> = document.getElementsByClassName('tiempo_parte_final') as HTMLCollectionOf<HTMLInputElement>;
    let suma : number = 0;
    for(let i = 0; tiempos.length > i ; i++){
        suma += parseInt(tiempos[i].value);
        inputTiempo[i].value = sumaHoras(iptInicio.value, suma);
    }
}


