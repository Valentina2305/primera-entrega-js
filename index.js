// Variables y constantes
const comidas = ["Milanesa de soja", "Ensalada fresca", "Pizza sin gluten"];
const precios = [2500, 1800, 3000];
let pedido = [];

// Función para mostrar el menú
function mostrarMenu() {
    console.log("Menú sin TACC:");
    for (let i = 0; i < comidas.length; i++) {
        console.log(`${i + 1}. ${comidas[i]} - $${precios[i]}`);
    }
}

// Función para agregar comida al pedido
function agregarComida() {
    let opcion = parseInt(prompt("Ingrese el número del plato que desea:"));
    if (opcion >= 1 && opcion <= comidas.length) {
        pedido.push(precios[opcion - 1]);
        alert(`${comidas[opcion - 1]} agregado al pedido.`);
    } else {
        alert("Opción inválida.");
    }
}

// Función para calcular el total
function calcularTotal() {
    let total = 0;
    for (let precio of pedido) {
        total += precio;
    }
    return total;
}

// Flujo principal
alert("Bienvenido a La Despensa Sin Gluten");
let continuar = true;

while (continuar) {
    mostrarMenu();
    agregarComida();
    continuar = confirm("¿Desea agregar otro plato?");
}

alert("El total de su pedido es: $" + calcularTotal());
console.log("Pedido final:", pedido);
