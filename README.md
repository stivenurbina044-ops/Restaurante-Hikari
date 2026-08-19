# Hikari Sushi & Ramen — RestoApp

Versión visual y funcional del proyecto RestoApp, adaptada a la identidad del logo Hikari.

## Cambios principales

- Nuevo tema visual inspirado en el logo: crema, terracota, coral suave, azul marino y negro tinta.
- Logo Hikari integrado en navegación, login y encabezados.
- Fondos con gradientes suaves y detalles tipo papel/tinta.
- Login separado en `login.html`.
- Administración separada de la creación de productos.
- `admin.html` funciona como panel de administración.
- `productos.html` contiene únicamente la creación de productos.
- Sesión educativa conservada con `sessionStorage` para poder navegar entre módulos.
- Diseño responsive para escritorio y móvil.

## Estructura

```
restoapp/
├── index.html          Pedidos / mesero
├── login.html          Acceso al área privada
├── admin.html          Panel de administración
├── productos.html      Creación de productos
├── assets/
│   └── hikari-logo.png Logo del proyecto
├── css/
│   └── styles.css      Tema visual global
└── js/
    ├── config.js
    ├── menu.js
    ├── pedidos.js
    ├── auth.js
    └── admin.js
```

## Usuario de prueba

- Usuario: `admin`
- Contraseña: `admin`

> La autenticación sigue siendo educativa. Para producción debe reemplazarse por Firebase Authentication y reglas de seguridad de Realtime Database.

## Ejecutar

Como usa módulos JavaScript, ejecútalo con Live Server en VS Code o con:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000`.
