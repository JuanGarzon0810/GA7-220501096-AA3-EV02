# BARBIERE 11 — Módulo: Gestión de Clientes

**Evidencia:** GA7-220501096-AA3-EV01. Codificación de módulos del software stand-alone, web y móvil.
**Aprendiz:** Juan Esteban Garzón Riaño
**Ficha:** 3186590
**Instructor:** José Hoover Marmolejo Betancourt

## 1. Descripción

Este repositorio contiene la codificación del **módulo de Gestión de Clientes** del proyecto
**BARBIERE 11** (sistema web administrativo para barberías), desarrollado con el stack definido
en el plan de trabajo del proyecto:

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS, consumo de API REST con `fetch`)
- **Backend:** Node.js + Express (framework visto en el componente formativo)
- **Base de datos:** MySQL

El módulo cubre los siguientes requisitos funcionales definidos en el documento de análisis:

| Requisito | Descripción |
|-----------|-------------|
| RF03 | El sistema debe permitir registrar clientes |
| RF04 | El sistema debe permitir editar clientes |
| RF05 | El sistema debe permitir eliminar clientes |
| RF06 | El sistema debe permitir buscar clientes |

Corresponde a la **Historia de Usuario 2 (Registrar clientes)** y a la **Historia de Usuario 10
(Buscar clientes)**, y sigue el flujo definido en los diagramas de secuencia y de actividades
del documento de diseño, así como el wireframe "Clientes" (identidad visual negro/dorado, Poppins).

## 2. Estructura del proyecto

```
BARBIERE11-clientes/
├── backend/
│   ├── config/
│   │   └── db.js              # Conexión a MySQL (pool)
│   ├── controllers/
│   │   └── clienteController.js
│   ├── models/
│   │   └── clienteModel.js    # Consultas SQL de la tabla clientes
│   ├── routes/
│   │   └── clienteRoutes.js   # Endpoints REST /api/clientes
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Punto de entrada del backend
├── database/
│   └── barbiere11.sql         # Script de creación de la BD + datos de prueba
├── frontend/
│   ├── css/style.css
│   ├── js/clientes.js
│   └── index.html             # Interfaz de Gestión de Clientes
├── .gitignore
└── README.md
```

## 3. Instalación y ejecución

### Requisitos previos
- Node.js 18+
- MySQL 8+

### Pasos

1. **Crear la base de datos**

   Ejecutar el script `database/barbiere11.sql` en MySQL Workbench o por consola:

   ```bash
   mysql -u root -p < database/barbiere11.sql
   ```

2. **Configurar variables de entorno**

   Dentro de `backend/`, copiar `.env.example` a `.env` y ajustar las credenciales de MySQL.

3. **Instalar dependencias**

   ```bash
   cd backend
   npm install
   ```

4. **Ejecutar el servidor**

   ```bash
   npm start
   ```

5. **Abrir en el navegador**

   ```
   http://localhost:3000
   ```

## 4. Endpoints de la API

| Método | Ruta                | Descripción              |
|--------|---------------------|---------------------------|
| GET    | `/api/clientes`     | Lista todos los clientes (admite `?buscar=`) |
| GET    | `/api/clientes/:id` | Obtiene un cliente por id |
| POST   | `/api/clientes`     | Registra un nuevo cliente |
| PUT    | `/api/clientes/:id` | Edita un cliente existente |
| DELETE | `/api/clientes/:id` | Elimina un cliente |

## 5. Estándares de codificación aplicados

- Nomenclatura en español y camelCase para variables y funciones.
- Separación en capas (rutas → controladores → modelo → base de datos).
- Comentarios JSDoc en cada función explicando propósito, parámetros y retorno.
- Validación de datos de entrada en el backend antes de tocar la base de datos.
- Manejo centralizado de errores con respuestas HTTP coherentes (`200`, `201`, `400`, `404`, `500`).
- Uso de consultas parametrizadas (`?`) para prevenir inyección SQL.
- Escape de HTML en el frontend antes de pintar datos del servidor.

## 6. Control de versiones

Este proyecto se gestiona con **Git** y se aloja en **GitHub**, tal como se definió en la
sección "Versionamiento" del plan de trabajo del proyecto.

Enlace del repositorio: **ver archivo `enlace_repositorio.txt`**
