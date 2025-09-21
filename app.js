// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Creando array para almacenar los nombres de amigos
let amigos = [];

//Implementar función para agregar nombre de amigos
function agregarAmigo() {
    //Capturar el valor de entrada
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();
    //Validando entrada
    if (nombre === "") {
        alert("Por favor, ingrese un nombre valido.");
        return;
    }
    //Actualiza el array de nombre de amigos
    amigos.push(nombre);
    //Limpiando campo de entrada
    input.value = "";
    mostrarLista();
}
//Implementar función para actualizar la lista de nombre de amigos
function mostrarLista() {
    //Obteniendo el elemento de la lista de nombre de amigos
    let lista = document.getElementById("listaAmigos");
    //Limpia lista existente
    lista.innerHTML = "";
    //Iterando agregando elementos a la lista de amigos
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}
//Implementando una función para sortear los nombres de amigos
function sortearAmigo() {
    let resultado = document.getElementById("resultado");
     if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }
    //Generando índice aleatorio para el sorteo de amigos ingresados
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];
    //Obteniendo el nombre sorteado de la lista de amigos
    resultado.innerHTML = `<li> El amigo secreto es: <strong>${amigoSecreto}</strong> </li>`;
    //Mostrando resultado del sorteo
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}
