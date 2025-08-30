// Variables y constantes
const comidas = [
    { id: 1, nombre: "Milanesa de soja", precio: 2500 },
    { id: 2, nombre: "Ensalada fresca", precio: 1800 },
    { id: 3, nombre: "Pizza sin gluten", precio: 3000 }
];
let pedido = [];

// Función para cargar pedido desde localStorage
function cargarPedido() {
    const pedidoGuardado = localStorage.getItem('pedidoSinGluten');
    if (pedidoGuardado) {
        pedido = JSON.parse(pedidoGuardado);
    }
}

// Función para guardar pedido en localStorage
function guardarPedido() {
    localStorage.setItem('pedidoSinGluten', JSON.stringify(pedido));
}

// Función para mostrar el menú en el DOM
function mostrarMenu() {
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = '';
    
    comidas.forEach(comida => {
        const comidaDiv = document.createElement('div');
        comidaDiv.className = 'menu-item';
        comidaDiv.innerHTML = `
            <h3>${comida.nombre}</h3>
            <p class="precio">$${comida.precio}</p>
            <button onclick="agregarAlPedido(${comida.id})">Agregar al pedido</button>
        `;
        menuContainer.appendChild(comidaDiv);
    });
}

// Función para agregar comida al pedido
function agregarAlPedido(comidaId) {
    const comida = comidas.find(c => c.id === comidaId);
    pedido.push(comida);
    guardarPedido();
    actualizarPedido();
}

// Función para actualizar la visualización del pedido
function actualizarPedido() {
    const pedidoContainer = document.getElementById('pedido-container');
    const totalContainer = document.getElementById('total-container');
    
    if (pedido.length === 0) {
        pedidoContainer.innerHTML = '<p>No hay productos en el pedido</p>';
        totalContainer.innerHTML = '<strong>Total: $0</strong>';
        return;
    }
    
    pedidoContainer.innerHTML = '';
    pedido.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'pedido-item';
        itemDiv.innerHTML = `
            <span>${item.nombre} - $${item.precio}</span>
            <button onclick="eliminarDelPedido(${index})">Eliminar</button>
        `;
        pedidoContainer.appendChild(itemDiv);
    });
    
    const total = calcularTotal();
    totalContainer.innerHTML = `<strong>Total: $${total}</strong>`;
}

// Función para eliminar item del pedido
function eliminarDelPedido(index) {
    pedido.splice(index, 1);
    guardarPedido();
    actualizarPedido();
}

// Función para calcular el total
function calcularTotal() {
    return pedido.reduce((total, item) => total + item.precio, 0);
}

// Función para limpiar pedido
function limpiarPedido() {
    pedido = [];
    localStorage.removeItem('pedidoSinGluten');
    actualizarPedido();
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    cargarPedido();
    mostrarMenu();
    actualizarPedido();
    
    // Agregar evento al botón limpiar pedido
    document.getElementById('limpiar-pedido').addEventListener('click', limpiarPedido);
});