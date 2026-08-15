# CHANGELOG - Refactorización RestoApp

Refactor hecho siguiendo los ejercicios sugeridos en el README original.
Aquí explico (a mi nivel, todavía estoy aprendiendo) qué cambié y por qué.

## Ejercicio 1 — Convertir a MPA
- El `index.html` original tenía TODO en una sola página: pedidos, login
  y creación de productos. Ahora hay dos páginas:
  - `index.html`: solo toma de pedidos (lo que usa el mesero todo el día).
  - `admin.html`: login + creación de productos (lo que usa el admin).
- Agregué un `<nav>` simple para moverse entre las dos páginas.
- Un solo `css/styles.css` compartido por ambas páginas.

## Ejercicio 2 — Modularizar JavaScript
- Ya no hay un `<script>` gigante con todo mezclado. Se separó en módulos
  ES (`import`/`export`), cada uno con una sola responsabilidad:
  - `js/config.js` — URL de la base de datos e IVA (antes hardcodeados y
    repetidos en varias funciones).
  - `js/menu.js` — cargar el menú desde Firebase.
  - `js/pedidos.js` — cálculo del pedido (subtotal, IVA, total) separado
    de la manipulación del DOM.
  - `js/auth.js` — login/logout.
  - `js/admin.js` — crear producto.
- Ya no existen variables globales sueltas como `var items`, `var
  isLogged`, `menuData` flotando en el archivo. Cada módulo guarda su
  propio estado adentro (encapsulado) y expone solo lo necesario con
  `export`.

## Ejercicio 3 — Autenticación y seguridad
- El login sigue siendo del lado del cliente (usuario/contraseña
  hardcodeados) porque implementar un backend completo o Firebase Auth
  se sale del alcance de este taller, PERO:
  - Dejé comentarios explicando exactamente por qué es inseguro.
  - Dejé un `TODO` claro en `js/auth.js` y `js/admin.js` con el siguiente
    paso recomendado (Firebase Authentication + Reglas de seguridad en
    Realtime Database para bloquear escritura sin sesión).
  - **Cambié la base de datos** a la nueva URL indicada:
    `https://restaurante-app-4198b-default-rtdb.firebaseio.com/`
    (queda centralizada en `js/config.js`, ya no hardcodeada en cada
    función).

## Ejercicio 4 — Limpieza y pruebas
- Eliminé código muerto: la función `funcionObsoletaCalculoAnterior()`
  no se usaba en ningún lado y la quité.
- Eliminé la clase de CSS que no se usaba
  (`.clase_redundante_que_no_se_usa`).
- Cambié nombres de variables crípticos (`a`, `b`, `p`) por nombres
  descriptivos (`plato`, `cantidad`, `precio`).
- Agregué validaciones más claras y mensajes de error específicos en vez
  de un solo `alert("Error en datos")` genérico.

## Ejercicio 5 — Buenas prácticas
- Separé lógica de negocio (cálculo de impuestos, validación) de la
  manipulación del DOM, para que se puedan probar por separado.
- Agregué manejo de errores con `try/catch` en las llamadas a Firebase
  (antes solo había `.catch()` con `console.error`, ahora también se le
  muestra un mensaje claro al usuario en pantalla).

## Pendiente para una próxima iteración (no alcancé a hacerlo)
- Escribir pruebas automatizadas de verdad (el README lo menciona como
  opcional si conocemos alguna herramienta; yo todavía no he usado
  ninguna, así que quedó para después).
- Reemplazar el login falso por Firebase Authentication.
