import { guardarJSON, obtenerJSON, setearHorario, setearHorarios } from "../horario/horarios.ts";
import { horario, horarios, turnos } from "../model/horarioType";

let ventana: Window | null = null;
const btnAbrirVentana = document.getElementById('btnAbrirVentana') as HTMLButtonElement;
function openWindow(horario : horarios) {
    setearHorario(horario);
    if (ventana && !ventana.closed) {
        ventana.close();
    }
    ventana = window.open('../ventana-emergente/ventana.html', '_blank', 'width=500,height=500');
}

function horarioSeleccionado(horarios: turnos){
    let horario = horarios.turnos[parseInt(sltTurno.value)];
    return horario;
}

let totalTiempo = 0;
let tBodyTablaControl = document.querySelector('.tBodyTablaControl') as HTMLTableSectionElement;

const btnEliminar = document.querySelector("#btnEliminar") as HTMLButtonElement;

const sltTurno = document.getElementById('sltTurno') as HTMLSelectElement;

const horarios = document.getElementById('tablaControl') as HTMLTableElement;

const iptInicio = document.getElementById('iptInicio') as HTMLInputElement;



function sumarTiempo(){
    let tiempos = document.getElementsByClassName('tiempo') as HTMLCollectionOf<HTMLInputElement>;
    let suma = 0;
    for(let i = 0; tiempos.length > i ; i++){
        
        suma += parseInt(tiempos[i].value);
    }
    return suma;
}
function cargarHoraUnitaria(){
    let tiempos = document.getElementsByClassName('tiempo') as HTMLCollectionOf<HTMLInputElement>;
    let inputTiempo = document.getElementsByClassName('tiempo_parte_final') as HTMLCollectionOf<HTMLInputElement>;
    let suma = 0
    for(let i = 0; tiempos.length > i ; i++){
        suma += parseInt(tiempos[i].value)
        inputTiempo[i].value = sumaHoras(iptInicio.value, suma) ?? ""
    }   
}
function generarTabla(horarios: turnos) {
    const selectedIndex = parseInt(sltTurno.value);
    let turno = horarios.turnos[selectedIndex]
    tBodyTablaControl.innerHTML = '';
    totalTiempo = 0;
    turno.tiempos.forEach((i, indice )=> {
        
        totalTiempo += parseInt(i.tiempo);
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let input1 = document.createElement('input')
        input1.className = "inpTexto px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 w-[80%]"
        input1.type = "text"
        input1.value = i.texto;
        input1.addEventListener('keypress', () =>{
            cargarHoraFin();
            cargarHoraUnitaria()
        })
        td1.appendChild(input1)
        tr.appendChild(td1)

        let td2 = document.createElement('td')
        let input2 = document.createElement('input')
        input2.type = "number"
        input2.setAttribute("min", "0")
        input2.setAttribute("max", "1000")
        input2.value = i.tiempo;
        input2.className = "tiempo px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        input2.addEventListener('input', () =>{
            cargarHoraFin();
            cargarHoraUnitaria()
            
        })
        td2.appendChild(input2)
        tr.appendChild(td2)
        

        let td2_1 = document.createElement('td')
        let input2_1 = document.createElement('input')
        input2_1.type = "time"
        input2_1.disabled = true
        input2_1.className = "tiempo_parte_final px-2 py-1 border rounded bg-gray-100 text-gray-700 focus:outline-none"

        td2_1.appendChild(input2_1)
        tr.appendChild(td2_1)


        let td3 = document.createElement('td')
        let btnElimar = document.createElement('button')
        btnElimar.className = "px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none my-2 cursor-pointer"
        btnElimar.innerHTML = "Eliminar";
        td3.appendChild(btnElimar)
        tr.appendChild(td3)
        tBodyTablaControl.appendChild(tr)
        btnElimar.addEventListener('click', () =>{
            eliminarCampo(horarios,selectedIndex, indice)
        })
    })

    let tr2 = document.createElement('tr')
    tr2.className = "text-center"
    let td22 = document.createElement('td')
    td22.setAttribute('colspan', "4")
    td22.className = "btnCampoNuevo text-center"
    let btn22 = document.createElement('button')
    btn22.innerHTML = "agregar"
    btn22.className = "px-3 py-1 bg-blue-500 text-white text-center my-2 rounded hover:bg-blue-600 focus:outline-none cursor-pointer"
    td22.appendChild(btn22)
    tr2.appendChild(td22)
    tBodyTablaControl.appendChild(tr2)
    btn22.addEventListener('click', () => {
        generarCampo(horarios, selectedIndex)
    })
}
function eliminarCampo(horarios : turnos, selectedIndex: number, indice: number){
    horarios = obtenerJSON();
    let turno = horarios.turnos[selectedIndex]
    console.log(indice)
    turno.tiempos.splice(indice,1)
    guardarJSON(horarios)
    generarTabla(obtenerJSON())
}
// validar
let changeInInputs = false

function verifyChangeStateOfInputTextAndTime(){
    let inputsTexto = document.querySelectorAll('.inpTexto') as NodeListOf<HTMLInputElement>;
    let inputsTiempo = document.querySelectorAll('.tiempo') as NodeListOf<HTMLInputElement>;

    inputsTexto.forEach((input, index) => {
        input.addEventListener('input', () => {
            changeInInputs = true;
        });
    });
    inputsTiempo.forEach((input, index) => {
        input.addEventListener('input', () => {
            changeInInputs = true;
        });
    });

}
//------
function generarCampo(horarios: turnos, selectedIndex: number){
    
    let CampoNew = {
        "tiempo": "0",
        "texto": "Pon Texto"
    }
    let turno = horarios.turnos[selectedIndex]
    turno.tiempos.push(CampoNew)
    guardarJSON(horarios)
    generarTabla(obtenerJSON())
}

function generarComboBox(horarios : turnos) {

    let i = 0;
    sltTurno.innerHTML = ""
    try{
        horarios.turnos.forEach(e => {
            let option = document.createElement('option');
            option.value = i.toString();
            option.textContent = e.nombre;
    
            sltTurno.appendChild(option);
            i++;
        });
    } catch{
        setearHorarios()
    }
    

}
function cargaPrimerTurno(horarios : turnos) {
    iptInicio.value = horarios.turnos[0].horainicio;
}
function changeSelect(horarios : turnos) {
    let sltV = sltTurno.value != null ? parseInt(sltTurno.value) : 0;
    iptInicio.value = horarios.turnos[sltV].horainicio;
    generarTabla(horarios);
    cargarHoraFin();
    cargarHoraUnitaria()
}

const btnAgregar = document.querySelector('#btnAgregar') as HTMLButtonElement;
const btnConfirmar = document.querySelector('#btnConfirmar') as HTMLButtonElement;
const btnCancelar = document.querySelector('#btnCancelar') as HTMLButtonElement;
const boxNombre = document.querySelector('.box-nombre') as HTMLDivElement;
boxNombre.style.display = "none";
btnCancelar.style.display = "none";
btnConfirmar.style.display = "none";

btnAgregar.addEventListener('click', () => {
    boxNombre.style.display = "block"
    btnCancelar.style.display = "block"
    btnConfirmar.style.display = "block"
    btnAgregar.style.display = "none"
})
btnCancelar.addEventListener('click', () => {
    boxNombre.style.display = "none"
    btnCancelar.style.display = "none"
    btnConfirmar.style.display = "none"
    btnAgregar.style.display = "block"
})
const iptNombre = document.querySelector('.iptNombre') as HTMLInputElement;


btnConfirmar.addEventListener('click', () => {
    if (iptNombre.value != null && iptNombre.value.length > 0) {
        let horario : horarios = {
            nombre: iptNombre.value,
            horainicio: "12:00:00",
            tiempos: [] as horario[]
        }
        let horarios = obtenerJSON();
        horarios.turnos.push(horario);
        guardarJSON(horarios);
        
        boxNombre.style.display = "none"
        iptNombre.value = ""
        btnCancelar.style.display = "none"
        btnConfirmar.style.display = "none"
        btnAgregar.style.display = "block"
        actualizarHorarios()
        generarComboBox(obtenerJSON())
    }
})
const iptFin = document.querySelector("#iptFin") as HTMLInputElement;
function cargarHoraFin(){
    let valorI = iptInicio.value;
    let varlorF = sumaHoras(valorI, sumarTiempo())
    iptFin.value = varlorF ? varlorF.toString() : "";
    
}

function sumaHoras(h1 : string, minutos : number){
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
        console.log("error here")
    }
}




function convierte1a2(n_ : number) {
    let nN = n_.toString();
    return nN.length > 1 ? nN : "0" + nN;
}
function btnEliminarHorario(horarios : turnos){
    horarios.turnos.splice(parseInt(sltTurno.value), 1)
    guardarJSON(horarios)
    generarComboBox(obtenerJSON())
    generarTabla(obtenerJSON())
}


const btnActualizar = document.getElementById('btnActualizar') as HTMLButtonElement;
const btnDefecto = document.getElementById('btnDefecto') as HTMLButtonElement;
function cargarTodo(){
    
    let horarios = obtenerJSON();
    generarComboBox(horarios);
    generarTabla(horarios)
    cargaPrimerTurno(horarios);
    sltTurno.addEventListener('change', () => { changeSelect(obtenerJSON())})    
    btnAbrirVentana.addEventListener('click', () => { openWindow(horarioSeleccionado(horarios))});
    btnEliminar.addEventListener('click', () => { btnEliminarHorario(horarios) } )
    cargarHoraFin()
    cargarHoraUnitaria()
    
}
cargadoInicial()
function cargadoInicial(){
    if(obtenerJSON() != null){
        cargarTodo();    
    }
}


btnDefecto.addEventListener('click', establecerDefecto)
function establecerDefecto(){
    setearHorarios()
    cargarTodo()
}
btnActualizar.addEventListener('click', actualizarHorarios)

function actualizarHorarios(){
    let horarios = obtenerJSON()
    horarios.turnos[parseInt(sltTurno.value)].horainicio = sumaHoras(iptInicio.value, 0) ?? "";
    horarios.turnos[parseInt(sltTurno.value)].tiempos = crearTurnos()
    cargarHoraFin()
    cargarHoraUnitaria()
    guardarJSON(horarios)
    setearHorario(horarios.turnos[parseInt(sltTurno.value)]);
    console.log(obtenerJSON())
}

function crearTurnos(){
    let textos = document.getElementsByClassName('inpTexto') as HTMLCollectionOf<HTMLInputElement>;
    let tiempos = document.getElementsByClassName('tiempo') as HTMLCollectionOf<HTMLInputElement>;
    let horariosN = [];
    for(let i = 0; i < textos.length; i++){
        horariosN.push( 
            {
                tiempo: tiempos[i].value,
                texto: textos[i].value
            });
    }
    return horariosN
}

