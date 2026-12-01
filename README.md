# Examen Final — Programación de Componentes (Examen-Final / HexaWeb)

Aplicación web desarrollada en **React** (con Vite y Bootstrap) e integrada con **Firebase** (Authentication y Cloud Firestore), estructurada para cumplir los ejercicios de la asignatura **Programación de Componentes** y los requisitos de entrega indicados en la rúbrica.

## Funcionalidades Implementadas

1. **Ejercicio 1 — Carta y Pedido de Comidas:**
   - Listado dinámico de comidas/platos con cálculo automático del total a pagar en CLP.
   - Formulario con validación para agregar nuevos platos y opción para quitar ítems del pedido.

2. **Ejercicio 2 — Reseñas de Comidas y Firestore Database:**
   - Formulario en React con validaciones configuradas mediante `simple-react-validator`.
   - Publicación, lectura y eliminación de reseñas de comidas (con calificación de 1 a 5 estrellas y comentarios con emojis) almacenadas en **Cloud Firestore** (`resenas_comidas`).

3. **Ejercicio 3 — Acceso y Respaldo de Comprobantes:**
   - Registro, inicio y cierre de sesión con **Firebase Authentication** (correo y contraseña) y escucha del estado de sesión.
   - Carga (hasta 700 KB), vista previa en imágenes, descarga y eliminación de comprobantes respaldados en **Cloud Firestore** (`comprobantes_pagos`).

> **Nota sobre la rúbrica:** La rúbrica de la asignatura contempla además contenidos como comunicación padre-hijo (`props` / callbacks / `this.setState({})`), Firebase Storage y empaquetado híbrido/móvil (Android Studio, Gradle, Apache Cordova / APK), así como los entregables de repositorio en GitHub, despliegue en Netlify, archivo comprimido (`ZIP` o `RAR`) y documentación (`README.md`). Verifica con tu docente qué puntos aplican específicamente a tu evaluación.

## Tecnologías Utilizadas

- **Frontend:** React, Vite, Bootstrap, React Router DOM
- **Validaciones:** `simple-react-validator`
- **Backend / Servicios Cloud:** Firebase (Authentication y Cloud Firestore)
- **Control de Versiones y Entregables:** Git / GitHub, Netlify y empaquetado en archivo comprimido (`ZIP` / `RAR`)

## Estructura Principal del Proyecto

```text
examen-final-react/
├── src/
│   ├── components/
│   │   ├── Ejercicio1.jsx
│   │   ├── Ejercicio2.jsx
│   │   └── Ejercicio3.jsx
│   ├── firebase.js          # Configuración de Firebase (Examen-Final / HexaWeb)
│   ├── App.jsx              # Enrutamiento y barra de navegación
│   └── main.jsx
├── package.json
└── README.md
## Enlaces del Proyecto

- **Link GitHub:** https://github.com/migferreiraleiva/Examen-Programacion-componentes
- **Link (Netlify):** https://examen-programacion-componentes-e14r.netlify.app