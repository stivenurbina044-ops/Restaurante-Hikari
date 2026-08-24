// config.js
// Configuración centralizada del proyecto.
// Antes la URL de Firebase estaba "quemada" (hardcodeada) repetida en varias
// funciones dentro de index.html. Ahora vive en un solo lugar: si algún día
// cambia la base de datos, solo se edita este archivo.

export const DB_URL = "https://restaurante-app-4198b-default-rtdb.firebaseio.com/";
export const MENU_ENDPOINT = DB_URL + "menu.json";

// Endpoint donde se guardan los pedidos finalizados por los clientes.
// Cada pedido se guarda como un nuevo nodo dentro de "pedidos" en Firebase
// (Firebase genera un ID único automáticamente al hacer POST).
export const PEDIDOS_ENDPOINT = DB_URL + "pedidos.json";

// IVA de Colombia usado en los cálculos de pedidos (antes estaba hardcodeado
// dentro de la función tomarTodo()).
export const IVA = 0.19;

// TODO (estudiantes): si el proyecto crece, este archivo es un buen lugar
// para agregar variables de entorno o distinguir entre config de
// desarrollo y producción.
