# Casos de Prueba — Evidencia GA7-220501096-AA3-EV02

Este documento resume los casos de prueba ejecutados sobre el módulo de
Gestión de Clientes (codificado en la evidencia AA3-EV01), de acuerdo con
las historias de usuario y requisitos funcionales definidos en el
documento de análisis del proyecto BARBIERE 11.

## 1. Pruebas funcionales (Historias de Usuario / Requisitos Funcionales)

| # | Historia de Usuario / RF | Acción probada | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | HU2 / RF03 - Registrar clientes | Diligenciar formulario con datos válidos y guardar | El cliente se guarda y aparece en el listado | ✅ Correcto |
| 2 | RF04 - Editar clientes | Editar un cliente existente y guardar cambios | Los datos se actualizan en el listado | ✅ Correcto |
| 3 | RF05 - Eliminar clientes | Eliminar un cliente del listado | El registro desaparece de la tabla | ✅ Correcto |
| 4 | HU10 / RF06 - Buscar clientes | Buscar por nombre | Se muestran solo las coincidencias | ✅ Correcto |
| 5 | HU10 / RF06 - Buscar clientes | Buscar por teléfono | Se muestran solo las coincidencias | ✅ Correcto |
| 6 | HU10 / RF06 - Buscar clientes | Buscar un texto sin coincidencias | Se muestra el mensaje "No hay clientes registrados" | ✅ Correcto |

## 2. Pruebas de validación

| # | Tipo de validación | Dato de entrada | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Longitud mínima de texto | Nombre = "AB" (2 caracteres) | Rechazado con mensaje de error | ✅ Rechazado correctamente |
| 2 | Formato numérico | Teléfono = "abc-XYZ" | Rechazado con mensaje de error | ✅ Rechazado correctamente |
| 3 | Caracteres especiales / seguridad (XSS) | Nombre = "`<script>alert(1)</script> Perez`" | Se guarda como texto plano y se muestra escapado, sin ejecutar el script | ✅ Correcto (anti-XSS) |
| 4 | Longitud máxima | Nombre de 150 caracteres (columna es VARCHAR(100)) | La base de datos rechaza el dato y el backend responde con un error controlado | ✅ Error controlado (HTTP 500 con mensaje genérico) |
| 5 | Seguridad ante inyección SQL | Búsqueda = `%' OR '1'='1` | La consulta se ejecuta de forma segura (parámetros preparados) sin alterar el resultado ni exponer datos | ✅ Correcto |

## 3. Observaciones

- Las validaciones de longitud mínima y formato de teléfono se realizan en el
  backend (`clienteController.js`), no solo en el frontend, por lo que no
  pueden evadirse manipulando el HTML del navegador.
- Todas las consultas SQL usan parámetros preparados (`?`) a través de
  `mysql2`, por lo que los intentos de inyección SQL no tienen efecto.
- El escape de HTML se realiza en el frontend (`escaparHtml()` en
  `clientes.js`) antes de insertar cualquier dato del servidor en el DOM,
  previniendo ataques de tipo XSS almacenado.
- Se recomienda como mejora futura validar también la longitud máxima del
  nombre en el backend (por ejemplo, 100 caracteres) para devolver un
  mensaje de error más claro en vez de depender del error de base de datos.
