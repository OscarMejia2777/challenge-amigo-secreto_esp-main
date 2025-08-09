const listaAmigos = [];
const listaAmigosUl = document.getElementById("listaAmigos");

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();
  if (nombre === "") {
    alert("Por favor, escribe un nombre válido");
    return;
  }
  if (listaAmigos.includes(nombre)) {
    alert("El nombre ya está en la lista");
    return;
  }

  listaAmigos.push(nombre);
  input.value = "";
  mostrarLista();
}

function mostrarLista() {
  listaAmigosUl.innerHTML = "";
  listaAmigos.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    listaAmigosUl.appendChild(li);
  });
}

function sortearAmigo() {
  if (listaAmigos.length === 0) {
    alert("No hay amigos para sortear");
    return;
  }

  // Elegir índice aleatorio
  const indiceGanador = Math.floor(Math.random() * listaAmigos.length);
  const ganador = listaAmigos[indiceGanador];

  // Mostrar resultado en el ul con id "resultado"
  const resultadoUl = document.getElementById("resultado");
  resultadoUl.innerHTML = "";

  const li = document.createElement("li");
  li.textContent = `¡El ganador es: ${ganador}! 🎉`;
  resultadoUl.appendChild(li);
}
