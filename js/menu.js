// js/menu.js
// Responsabilidad única: obtener el menú desde la base de datos y
// pintarlo en un <select>. Antes esta lógica vivía mezclada dentro del
// <script> gigante de index.html junto con el login y el pedido.
//
// Nota para estudiantes: en vez de variables globales (como "menuData"
// en la versión vieja), esta función devuelve los datos con "return".
// Quien la llama decide qué hacer con ellos. Así el módulo no depende
// de que exista tal o cual variable afuera.

import { MENU_ENDPOINT } from "./config.js";

/**
 * Descarga el menú desde Firebase y llena un <select> con las opciones.
 * @param {HTMLSelectElement} selectEl - el <select> donde se pintan los platos
 * @returns {Promise<Object>} menuData - objeto { idPlato: precio, ... }
 */
export async function cargarMenu(selectEl) {
    selectEl.innerHTML = '<option value="">--Cargando menú--</option>';

    try {
        const res = await fetch(MENU_ENDPOINT);
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        const menuData = {};
        selectEl.innerHTML = '<option value="">--Selecciona plato--</option>';

        if (Array.isArray(data)) {
            data.forEach((item, idx) => {
                if (!item) return; // Firebase puede dejar huecos "null" en arreglos
                agregarOpcion(selectEl, menuData, item.id ?? idx, item);
            });
        } else if (data && typeof data === "object") {
            Object.keys(data).forEach((key) => {
                agregarOpcion(selectEl, menuData, key, data[key] || {});
            });
        }

        return menuData;
    } catch (err) {
        console.error("Error cargando menu:", err);
        selectEl.innerHTML = '<option value="">--Error cargando menú--</option>';
        return {};
    }
}

/**
 * Función auxiliar interna: agrega una <option> al select y guarda su precio.
 * (Está fuera de cargarMenu solo para no repetir el mismo bloque dos veces.)
 */
function agregarOpcion(selectEl, menuData, id, item) {
    const name = item.name || `Plato ${id}`;
    const price = item.price ?? item.precio ?? 0;

    menuData[id] = price;

    const opt = document.createElement("option");
    opt.value = id;
    opt.text = `${name} ($${price})`;
    selectEl.appendChild(opt);
}
