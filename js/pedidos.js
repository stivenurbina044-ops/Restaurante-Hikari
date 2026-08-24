// js/pedidos.js
// Antes: una sola función "tomarTodo()" hacía TODO junto (leer inputs,
// validar, calcular impuestos, y modificar el DOM). Eso es lo que se conoce
// como "función monolítica" y es difícil de leer, probar y reutilizar.
//
// Ahora dividimos en dos partes:
//   1) calcularPedido()  -> solo hace matemáticas, no toca el DOM.
//   2) manejarSubmitPedido() -> lee el formulario y actualiza la pantalla.
// Así, si mañana queremos probar el cálculo del IVA, no necesitamos
// un navegador ni un formulario: solo llamamos calcularPedido().

import { IVA, PEDIDOS_ENDPOINT } from "./config.js";
import { cargarMenu } from "./menu.js";

const PEDIDO_KEY = "hikari_pedido_actual";

export function obtenerPedido() {
    try {
        return JSON.parse(localStorage.getItem(PEDIDO_KEY)) || [];
    } catch {
        return [];
    }
}

export function guardarPedido(pedido) {
    localStorage.setItem(PEDIDO_KEY, JSON.stringify(pedido));
}

export function agregarAlPedido(item) {
    const pedido = obtenerPedido();
    const existente = pedido.find((producto) => producto.id === item.id);

    if (existente) {
        existente.cantidad += item.cantidad;
        existente.subtotal = existente.cantidad * existente.precioUnitario;
    } else {
        pedido.push(item);
    }

    guardarPedido(pedido);
    return pedido;
}

/**
 * Calcula subtotal, impuesto y total de un pedido.
 * Lógica de negocio pura (sin DOM), fácil de testear.
 */
export function calcularPedido(cantidad, precioUnitario) {
    const subtotal = cantidad * precioUnitario;
    const impuesto = subtotal * IVA;
    const total = subtotal + impuesto;
    return { subtotal, impuesto, total };
}

/**
 * Conecta el formulario de pedidos con calcularPedido() y pinta el resultado.
 * Recibe los elementos del DOM como parámetros en vez de buscarlos con
 * document.getElementById() adentro de la función: así queda desacoplada
 * de la estructura exacta del HTML.
 */
export function manejarSubmitPedido({ selectPlato, inputCantidad, inputPrecio, resultado }) {
    const platoId = selectPlato.value;
    const cantidad = Number(inputCantidad.value);
    const precioUnitario = Number(inputPrecio.value);

    if (platoId === "" || cantidad <= 0 || isNaN(cantidad) || isNaN(precioUnitario)) {
        alert("Por favor selecciona un plato y una cantidad válida.");
        return;
    }

    const { subtotal, impuesto, total } = calcularPedido(cantidad, precioUnitario);
    const optionText = selectPlato.options[selectPlato.selectedIndex].text;
    const nombre = optionText.replace(/\s*\(\$.*\)\s*$/, "");

    agregarAlPedido({
        id: platoId,
        nombre,
        cantidad,
        precioUnitario,
        subtotal
    });

    resultado.innerHTML =
        `✓ ${nombre} agregado al pedido. ` +
        `Subtotal: $${subtotal.toFixed(2)} · IVA: $${impuesto.toFixed(2)} · ` +
        `Total de este producto: $${total.toFixed(2)}. ` +
        `<a href="mi-pedido.html">Ver mi pedido</a>`;

    // Limpiar formulario para el siguiente producto
    selectPlato.value = "";
    inputCantidad.value = "";
    inputPrecio.value = "";
}

/**
 * Envía el pedido actual a Firebase (nodo "pedidos") usando la API REST.
 * Firebase responde con { name: "-Nxxxxx..." }, que es el ID único
 * generado para ese pedido.
 *
 * @param {Array} pedido - lista de productos (la que devuelve obtenerPedido())
 * @returns {Promise<string>} el ID generado por Firebase para este pedido
 */
export async function guardarPedidoEnFirebase(pedido) {
    if (!pedido || pedido.length === 0) {
        throw new Error("El pedido está vacío, no hay nada que guardar.");
    }

    const subtotal = pedido.reduce((sum, item) => sum + item.cantidad * item.precioUnitario, 0);
    const { impuesto, total } = calcularPedido(1, subtotal);

    const body = {
        productos: pedido,
        subtotal,
        iva: impuesto,
        total,
        fecha: new Date().toISOString(),
        estado: "pendiente"
    };

    const res = await fetch(PEDIDOS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error("Error al guardar el pedido en la base de datos.");

    const data = await res.json();
    return data.name; // ID generado por Firebase para este pedido
}

/**
 * Inicializa la página de toma de pedidos: carga el menú y conecta los
 * eventos. Se llama una sola vez desde index.html.
 */
export function initPedidos() {
    const selectPlato = document.getElementById("plato");
    const inputCantidad = document.getElementById("cantidad");
    const inputPrecio = document.getElementById("precio");
    const resultado = document.getElementById("resultado");
    const form = document.getElementById("formPedido");

    let menuData = {};

    cargarMenu(selectPlato).then((data) => {
        menuData = data;
    });

    // Autocompletar precio al elegir un plato
    selectPlato.addEventListener("change", () => {
        const val = selectPlato.value;
        if (menuData[val] !== undefined) {
            inputPrecio.value = menuData[val];
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // evitamos que la página se recargue
        manejarSubmitPedido({ selectPlato, inputCantidad, inputPrecio, resultado });
    });
}
