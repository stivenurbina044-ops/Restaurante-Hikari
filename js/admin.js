import { MENU_ENDPOINT } from "./config.js";
import { isLogged } from "./auth.js";

export function validarProducto(nombre, precio) {
    if (!nombre || nombre.trim() === "") return "El nombre no puede estar vacío.";
    if (isNaN(precio) || precio <= 0) return "El precio debe ser un número mayor a 0.";
    return null;
}

export async function crearProducto(nombre, precio) {
    if (!isLogged()) throw new Error("No autorizado");

    const body = { name: nombre, price: precio };
    const res = await fetch(MENU_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error("Error al crear producto");
    return res.json();
}
