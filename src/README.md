# 🍳 Cook Book React

## 📌 Descripción del proyecto

**Cook Book React** es una aplicación web desarrollada con React JavaScript que permite gestionar recetas de cocina mediante una interfaz dinámica e interactiva.

La aplicación consume una API REST pública para obtener información de recetas, permite registrar nuevas recetas mediante un formulario controlado, editar y eliminar registros, además de conservar la información utilizando almacenamiento local del navegador.

---

# 🚀 Funcionalidades principales

✅ Consumo de API REST pública.
✅ Visualización dinámica de recetas.
✅ Creación de nuevas recetas.
✅ Edición de recetas existentes.
✅ Eliminación de recetas.
✅ Formulario controlado con React Hooks.
✅ Validación de campos obligatorios.
✅ Persistencia de datos mediante `localStorage`.
✅ Organización mediante componentes reutilizables.

---

# 🛠️ Tecnologías utilizadas

* React JS
* Vite
* JavaScript
* CSS
* HTML5
* API REST
* Fetch API
* LocalStorage

---

# 📂 Estructura del proyecto

```
cookbook-react
│
├── src
│   │
│   ├── api
│   │   └── recetasAPI.js
│   │
│   ├── components
│   │   ├── FormularioReceta.jsx
│   │   └── TarjetaReceta.jsx
│   │
│   ├── assets
│   │   └── pupusas.jpg
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
```

---

# 🧩 Componentes principales

## App.jsx

Componente principal de la aplicación.

Responsabilidades:

* Administrar el estado de las recetas.
* Consumir la API REST.
* Controlar las operaciones CRUD.
* Gestionar el almacenamiento local.

---

## FormularioReceta.jsx

Componente encargado de:

* Registrar nuevas recetas.
* Editar recetas existentes.
* Controlar los datos ingresados por el usuario.
* Ejecutar validaciones.

---

## TarjetaReceta.jsx

Componente encargado de:

* Mostrar la información de cada receta.
* Presentar imagen, nombre y descripción.
* Ejecutar acciones de editar y eliminar.

---

# 🌐 Consumo de API REST

La aplicación utiliza la API pública:

**TheMealDB API**

La información obtenida se transforma al formato utilizado dentro de la aplicación:

* ID de receta.
* Nombre.
* Descripción.
* Imagen.

---

# 💾 Almacenamiento local

Se implementó `localStorage` para mantener las recetas creadas por el usuario.

Permite que la información permanezca disponible aunque se actualice la página del navegador.

Funciones utilizadas:

```javascript
localStorage.setItem()
```

```javascript
localStorage.getItem()
```

```javascript
JSON.stringify()
```

```javascript
JSON.parse()
```

---

# ⚙️ Instalación y ejecución

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto:

```bash
cd cookbook-react
```

Instalar dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm run dev
```

---

# 📸 Capturas del proyecto

Agregar aquí las evidencias de funcionamiento:

* Página principal.
* Lista de recetas.
* Formulario de registro.
* Edición y eliminación.
* Consumo de API.

---

# 👨‍💻 Autor

Erick

Proyecto desarrollado como práctica de React, consumo de API REST, manejo de estados y componentes reutilizables.
