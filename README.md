# StudySync API - Actividad 01

API REST desarrollada para la **Actividad 01** de la materia **Programación IV | UPDS 2026**.

## Descripción

Esta API forma parte del proyecto socioformativo **StudySync**, una plataforma orientada a la coordinación de grupos de estudio entre estudiantes universitarios.

El objetivo de esta API es permitir la gestión de **sesiones de estudio**, facilitando operaciones básicas como listar, buscar, crear, actualizar y eliminar sesiones mediante endpoints REST.

Los datos se almacenan temporalmente en memoria utilizando un arreglo, ya que en esta actividad no se requiere todavía una base de datos.

## Entidad gestionada

La entidad principal de esta API es:

**Sesiones de estudio**

Cada sesión contiene los siguientes campos:

| Campo | Descripción |
|---|---|
| id | Identificador único de la sesión |
| titulo | Nombre o título de la sesión de estudio |
| materia | Materia relacionada con la sesión |
| fecha | Fecha programada para la sesión |
| hora | Hora de inicio de la sesión |
| lugar | Lugar donde se realizará la sesión |
| cupos | Cantidad de cupos disponibles |
| completada | Estado de la sesión |

## Tecnologías utilizadas

- Node.js
- Express
- Dotenv
- Git
- GitHub
- Render

## Instalación local

Clonar el repositorio:

```bash
git clone https://github.com/serrudojuanupds/actividad-01-studysync-api.git
```

Entrar a la carpeta generada:

```bash
cd actividad-01-studysync-api
```

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
PORT=3000
```

Ejecutar el proyecto:

```bash
npm run dev
```

URL local:

```txt
http://localhost:3000
```

## Endpoints disponibles

| Método | Ruta | Descripción | Status esperado |
|---|---|---|---|
| GET | `/` | Verifica que la API está funcionando | 200 |
| GET | `/api/sesiones` | Lista todas las sesiones de estudio | 200 |
| GET | `/api/sesiones/:id` | Obtiene una sesión por ID | 200 / 404 |
| POST | `/api/sesiones` | Crea una nueva sesión de estudio | 201 / 400 |
| PUT | `/api/sesiones/:id` | Actualiza una sesión existente | 200 / 400 / 404 |
| DELETE | `/api/sesiones/:id` | Elimina una sesión existente | 200 / 404 |
| GET | `/api/sesiones/buscar?q=texto` | Busca sesiones por título, materia o lugar | 200 / 400 |

## Ejemplo de respuesta principal

Ruta:

```txt
GET /
```

Respuesta:

```json
{
  "mensaje": "API StudySync funcionando correctamente"
}
```

## Ejemplo de JSON para crear una sesión

Ruta:

```txt
POST /api/sesiones
```

Body:

```json
{
  "titulo": "Repaso para examen",
  "materia": "Programacion IV",
  "fecha": "2026-05-25",
  "hora": "18:00",
  "lugar": "Biblioteca UPDS",
  "cupos": 6,
  "completada": false
}
```

Respuesta esperada:

```json
{
  "error": false,
  "mensaje": "Sesión creada correctamente",
  "data": {
    "id": 3,
    "titulo": "Repaso para examen",
    "materia": "Programacion IV",
    "fecha": "2026-05-25",
    "hora": "18:00",
    "lugar": "Biblioteca UPDS",
    "cupos": 6,
    "completada": false
  }
}
```

## Ejemplo de actualización

Ruta:

```txt
PUT /api/sesiones/1
```

Body:

```json
{
  "titulo": "Repaso actualizado",
  "materia": "Programacion IV",
  "fecha": "2026-05-28",
  "hora": "19:30",
  "lugar": "Aula 204",
  "cupos": 8,
  "completada": false
}
```

## Ejemplo de búsqueda

Ruta:

```txt
GET /api/sesiones/buscar?q=programacion
```

Esta búsqueda permite encontrar sesiones por:

- título
- materia
- lugar

La búsqueda ignora diferencias entre mayúsculas, minúsculas y tildes.

## Manejo de errores

La API maneja errores básicos mediante respuestas JSON.

Ejemplo cuando un ID no existe:

```json
{
  "error": true,
  "mensaje": "No se encontró una sesión con el ID proporcionado"
}
```

Ejemplo cuando falta un campo obligatorio:

```json
{
  "error": true,
  "mensaje": "El campo titulo es obligatorio"
}
```

Ejemplo cuando una ruta no existe:

```json
{
  "error": true,
  "mensaje": "La ruta /api/noexiste no existe"
}
```

## Estructura del proyecto

```txt
studysync-api/
│
├── src/
│   ├── controllers/
│   │   └── sesiones.controller.js
│   ├── middlewares/
│   │   └── error.middleware.js
│   ├── models/
│   │   └── sesiones.model.js
│   ├── routes/g    
│   │   └── sesiones.routes.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## URL de producción

https://studysync-api-ivi1.onrender.com

## Pruebas en producción

- https://studysync-api-ivi1.onrender.com/
- https://studysync-api-ivi1.onrender.com/api/sesiones
- https://studysync-api-ivi1.onrender.com/api/sesiones/buscar?q=programacion



-----------------------------------------------------------------------------


# Actividad 02 - Mensajería Asíncrona con Redis Pub/Sub

## Descripción

En esta segunda actividad se implementó un sistema de mensajería asíncrona utilizando Redis Pub/Sub mediante la plataforma Upstash.

El objetivo fue permitir que la API de StudySync pueda publicar eventos cuando ocurre una acción importante dentro del sistema, y que otro proceso independiente pueda escuchar esos eventos en tiempo real.

En este caso, la API actúa como publicador y un proceso separado actúa como suscriptor.

## ¿Qué es Redis Pub/Sub?

Redis Pub/Sub es un mecanismo de publicación y suscripción de mensajes.

Su funcionamiento se basa en tres elementos principales:

- Publicador: envía un mensaje a un canal.
- Canal: medio por donde viaja el mensaje.
- Suscriptor: escucha uno o varios canales y recibe los mensajes publicados.

El flujo general implementado fue:

```txt
API StudySync
     ↓
Publicador
     ↓
Redis Pub/Sub - Upstash
     ↓
Suscriptor
     ↓
Notificación en consola


## Autor

Actividad 1 desarrollada para la materia **Programación IV | UPDS 2026**.

Universidad Privada Domingo Savio  
Facultad de Ingeniería  
Carrera de Ingeniería de Sistemas
Alumno: Juan Rodrigo Serrudo Fernandez

---

# Actividad 02 - Mensajería Asíncrona, Swagger y Rate Limiting

## Descripción general

En esta etapa del proyecto se extendió la API REST de **StudySync** incorporando mensajería asíncrona mediante **Redis Pub/Sub** utilizando **Upstash Redis**.

La API ahora permite publicar eventos cuando ocurre una acción importante sobre las sesiones de estudio. Estos eventos son escuchados por un suscriptor independiente, simulando un sistema de notificaciones en tiempo real.

Además, se incorporó documentación interactiva con **Swagger** y protección básica mediante **Rate Limiting**.

---

## Tecnologías agregadas

| Tecnología | Uso dentro del proyecto |
|---|---|
| Upstash Redis | Servicio Redis en la nube utilizado para Pub/Sub. |
| ioredis | Librería para conectar Node.js con Redis. |
| Swagger UI Express | Permite mostrar documentación interactiva de la API. |
| Express Rate Limit | Limita la cantidad de solicitudes por IP. |

---

## Arquitectura de mensajería

El flujo implementado es el siguiente:

```txt
Cliente / Thunder Client
        ↓
API StudySync
        ↓
Publicador de eventos
        ↓
Redis Pub/Sub - Upstash
        ↓
Suscriptor
        ↓
Notificación en consola
```

La API actúa como **publicador**, mientras que el suscriptor se ejecuta como un proceso separado que escucha los canales definidos.

---

## Canales Pub/Sub implementados

| Acción | Endpoint | Canal publicado |
|---|---|---|
| Crear sesión | `POST /api/sesiones` | `study-session.created` |
| Marcar sesión como llena | `POST /api/sesiones/:id/llenar` | `study-session.full` |
| Actualizar sesión | `PUT /api/sesiones/:id` | `study-session.updated` |
| Eliminar sesión | `DELETE /api/sesiones/:id` | `study-session.deleted` |
| Vaciar sesiones | `DELETE /api/sesiones` | `study-session.cleared` |

---

## Estructura agregada al proyecto

```txt
src/
├── config/
│   └── redis.js
├── docs/
│   └── swagger.js
├── events/
│   ├── channels.js
│   └── publisher.js
├── middlewares/
│   └── rateLimit.middleware.js
├── scripts/
│   ├── test-redis.js
│   └── test-publisher.js
├── subscribers/
│   └── notification.subscriber.js
```

---

## Descripción de archivos agregados

| Archivo | Descripción |
|---|---|
| `src/config/redis.js` | Configura la conexión con Upstash Redis. |
| `src/events/channels.js` | Centraliza los nombres de los canales Pub/Sub. |
| `src/events/publisher.js` | Contiene la función encargada de publicar eventos en Redis. |
| `src/subscribers/notification.subscriber.js` | Escucha los canales de Redis y muestra notificaciones en consola. |
| `src/scripts/test-redis.js` | Prueba la conexión con Redis mediante PING. |
| `src/scripts/test-publisher.js` | Publica un evento manual de prueba. |
| `src/docs/swagger.js` | Define la documentación Swagger/OpenAPI de la API. |
| `src/middlewares/rateLimit.middleware.js` | Limita la cantidad de solicitudes permitidas por IP. |

---

## Variables de entorno

Para ejecutar correctamente Redis Pub/Sub, se debe crear un archivo `.env` en la raíz del proyecto.

```env
PORT=3000
REDIS_URL=rediss://default:TU_TOKEN@TU_HOST.upstash.io:6379
```

El archivo `.env` no debe subirse a GitHub porque contiene credenciales privadas.

También se incluye un archivo `.env.example` como referencia:

```env
PORT=3000
REDIS_URL=rediss://default:TU_TOKEN@TU_HOST.upstash.io:6379
```

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia la API localmente. |
| `npm start` | Inicia la API en producción. |
| `npm run subscriber` | Inicia el suscriptor de Redis Pub/Sub. |
| `npm run test:redis` | Prueba la conexión con Redis. |
| `npm run test:publisher` | Publica un evento de prueba. |

---

## Prueba de conexión con Redis

Para verificar la conexión con Upstash Redis:

```bash
npm run test:redis
```

Respuesta esperada:

```txt
Redis Publisher conectado correctamente
Respuesta de Redis: PONG
Conexión con Upstash Redis funcionando correctamente
```

---

## Prueba del publicador

Para publicar un evento manual de prueba:

```bash
npm run test:publisher
```

Respuesta esperada:

```txt
Redis Publisher conectado correctamente
Evento publicado en el canal: study-session.created
```

Si el suscriptor está activo, también mostrará el evento recibido.

---

## Prueba completa con suscriptor

Para probar el sistema Pub/Sub completo se usan dos terminales.

### Terminal 1 - Suscriptor

```bash
npm run subscriber
```

Respuesta esperada:

```txt
Redis Subscriber conectado correctamente
Suscriptor iniciado correctamente
Escuchando canales:
- study-session.created
- study-session.updated
- study-session.deleted
- study-session.full
- study-session.cleared
```

### Terminal 2 - API

```bash
npm run dev
```

Luego, desde Thunder Client, se ejecutan las acciones sobre la API.

---

## Ejemplo: crear sesión y publicar evento

Endpoint:

```txt
POST /api/sesiones
```

Body:

```json
{
  "titulo": "Prueba con Redis PubSub",
  "materia": "Programacion IV",
  "fecha": "2026-06-01",
  "hora": "18:00",
  "lugar": "Biblioteca UPDS",
  "cupos": 5,
  "completada": false
}
```

Evento publicado:

```txt
study-session.created
```

El suscriptor recibe una notificación indicando que se creó una nueva sesión de estudio.

---

## Ejemplo: marcar sesión como llena

Endpoint:

```txt
POST /api/sesiones/1/llenar
```

Evento publicado:

```txt
study-session.full
```

El suscriptor recibe una notificación indicando que la sesión ya no tiene cupos disponibles.

---

## Ejemplo: actualizar sesión

Endpoint:

```txt
PUT /api/sesiones/1
```

Body:

```json
{
  "titulo": "Sesión modificada con PubSub",
  "materia": "Programacion IV",
  "fecha": "2026-06-02",
  "hora": "19:00",
  "lugar": "Aula 205",
  "cupos": 10,
  "completada": false
}
```

Evento publicado:

```txt
study-session.updated
```

---

## Ejemplo: eliminar sesión

Endpoint:

```txt
DELETE /api/sesiones/1
```

Evento publicado:

```txt
study-session.deleted
```

---

## Ejemplo: vaciar sesiones

Endpoint:

```txt
DELETE /api/sesiones
```

Evento publicado:

```txt
study-session.cleared
```

Este evento indica que todas las sesiones almacenadas en memoria fueron eliminadas.

---

## Swagger

Se agregó documentación interactiva mediante Swagger.

Ruta local:

```txt
http://localhost:3000/api-docs
```

Ruta en producción:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

Swagger permite visualizar los endpoints disponibles, revisar sus parámetros, observar ejemplos de request body y probar las rutas directamente desde el navegador.

---

## Rate Limiting

Se agregó Rate Limiting para proteger la API contra demasiadas solicitudes repetidas.

Configuración aplicada:

```txt
100 solicitudes cada 15 minutos por IP
```

Cuando se supera el límite, la API responde con:

```json
{
  "error": true,
  "mensaje": "Demasiadas solicitudes. Intente nuevamente más tarde."
}
```

Código HTTP aplicado:

```txt
429 Too Many Requests
```

---

## Manejo de errores

La API maneja errores mediante respuestas JSON.

| Código | Descripción | Caso de uso |
|---|---|---|
| `400` | Solicitud incorrecta | Faltan campos obligatorios. |
| `404` | No encontrado | El ID o la ruta no existe. |
| `429` | Demasiadas solicitudes | Se superó el límite de peticiones. |
| `500` | Error interno | Error inesperado del servidor. |

---

## Pruebas recomendadas

| Prueba | Endpoint | Resultado esperado |
|---|---|---|
| Ver API activa | `GET /` | `200 OK` |
| Listar sesiones | `GET /api/sesiones` | Lista de sesiones |
| Crear sesión | `POST /api/sesiones` | Evento `study-session.created` |
| Llenar sesión | `POST /api/sesiones/:id/llenar` | Evento `study-session.full` |
| Actualizar sesión | `PUT /api/sesiones/:id` | Evento `study-session.updated` |
| Eliminar sesión | `DELETE /api/sesiones/:id` | Evento `study-session.deleted` |
| Vaciar sesiones | `DELETE /api/sesiones` | Evento `study-session.cleared` |
| Ver documentación | `GET /api-docs` | Swagger UI |
| Ruta inexistente | `GET /api/noexiste` | `404 Not Found` |

---

## Despliegue en Render

La API fue desplegada en Render y conectada al repositorio de GitHub.

Para que Redis funcione en producción, se configuró la variable de entorno `REDIS_URL` dentro del panel de Render.

URL de producción:

```txt
https://studysync-api-ivi1.onrender.com
```

---

## Conclusión

Con esta implementación, la API StudySync evolucionó de una API REST básica a un sistema más completo, incorporando mensajería asíncrona, documentación interactiva y protección contra exceso de solicitudes.

Redis Pub/Sub permite desacoplar procesos, ya que la API publica eventos y otros componentes pueden reaccionar a ellos de manera independiente. Swagger facilita la documentación y prueba de endpoints, mientras que Rate Limiting agrega una capa básica de seguridad para el consumo de la API.  git


---

# Actividad 03 - BD en la Nube + Redis Integrado

## Descripción general

En la Actividad 03 se integró la API REST de **StudySync** con una base de datos en la nube utilizando **Supabase PostgreSQL** y **Prisma ORM**.

El objetivo principal fue reemplazar el almacenamiento en memoria por una base de datos persistente, manteniendo la integración con Redis para eventos en tiempo real y agregando caché para mejorar el rendimiento de las consultas.

Con esta implementación, la API ahora permite:

- Guardar sesiones de estudio en una base de datos real.
- Consultar datos persistentes aunque el servidor se reinicie.
- Publicar eventos en Redis Pub/Sub cuando cambia la base de datos.
- Utilizar Redis Cache para acelerar lecturas frecuentes.
- Invalidar el caché cuando se crea, actualiza, elimina, llena o vacía una sesión.
- Ejecutar pruebas automatizadas de integración con Jest y Supertest.

---

## Objetivo de la actividad

Integrar los componentes desarrollados en actividades anteriores:

```txt
Actividad 01 → API REST
Actividad 02 → Redis Pub/Sub
Actividad 03 → Supabase PostgreSQL + Prisma ORM
```

El resultado final es una API con base de datos en la nube, mensajería asíncrona, caché integrado, documentación interactiva y pruebas automatizadas.

---

## Tecnologías utilizadas

| Tecnología | Uso dentro del proyecto |
|---|---|
| Node.js | Entorno de ejecución del backend. |
| Express | Framework para construir la API REST. |
| Supabase | Plataforma cloud utilizada para la base de datos PostgreSQL. |
| PostgreSQL | Motor de base de datos relacional. |
| Prisma ORM | ORM utilizado para mapear modelos del código hacia tablas de la base de datos. |
| Upstash Redis | Servicio Redis en la nube. |
| Redis Pub/Sub | Publicación de eventos en tiempo real. |
| Redis Cache | Almacenamiento temporal para acelerar consultas. |
| Swagger | Documentación interactiva de endpoints. |
| Express Rate Limit | Protección contra exceso de solicitudes. |
| Jest | Framework utilizado para ejecutar pruebas automatizadas. |
| Supertest | Librería utilizada para probar endpoints HTTP de Express. |
| Render | Plataforma de despliegue de la API. |
| GitHub | Control de versiones y repositorio del proyecto. |

---

## ¿Qué es un ORM?

Un ORM significa **Object Relational Mapping**, o en español, **Mapeo Objeto-Relacional**.

Un ORM permite trabajar con una base de datos usando modelos y objetos del lenguaje de programación, sin escribir SQL manualmente para cada operación.

En este proyecto, el ORM utilizado es:

```txt
Prisma ORM
```

Ejemplo de consulta con Prisma:

```js
await prisma.sesion.findMany();
```

Esto reemplaza una consulta SQL tradicional como:

```sql
SELECT * FROM "Sesion";
```

---

## Aplicación de Prisma ORM en el proyecto

Prisma se aplica principalmente en estos archivos:

| Archivo | Función |
|---|---|
| `prisma/schema.prisma` | Define los modelos de datos y sus relaciones. |
| `prisma.config.ts` | Configura la conexión hacia la base de datos. |
| `src/config/prisma.js` | Crea la instancia de Prisma Client para usarla en el backend. |
| `src/controllers/sesiones.controller.js` | Usa Prisma para realizar operaciones CRUD sobre Supabase. |

---

## Modelos definidos en Prisma

Se definieron dos modelos principales: `Usuario` y `Sesion`.

```prisma
model Usuario {
  id        Int      @id @default(autoincrement())
  nombre    String
  email     String   @unique
  sesiones  Sesion[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Sesion {
  id         Int      @id @default(autoincrement())
  titulo     String
  materia    String
  fecha      String
  hora       String
  lugar      String
  cupos      Int
  completada Boolean  @default(false)

  usuarioId  Int?
  usuario    Usuario? @relation(fields: [usuarioId], references: [id])

  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@index([materia])
  @@index([fecha])
  @@index([usuarioId])
  @@index([completada])
  @@index([materia, fecha])
}
```

---

## Relación entre modelos

La relación definida es:

```txt
Usuario 1 ---- N Sesion
```

Esto significa que un usuario puede tener muchas sesiones de estudio, pero cada sesión pertenece a un solo usuario.

Esta relación permite estructurar mejor la información y cumplir con una arquitectura de base de datos más sólida.

---

## Índices justificados

Para mejorar el rendimiento de las consultas en Supabase PostgreSQL, se agregaron índices en campos estratégicos del modelo `Sesion`.

| Índice | Justificación |
|---|---|
| `materia` | Permite optimizar búsquedas o filtros por materia. |
| `fecha` | Permite consultar sesiones por día o fecha específica. |
| `usuarioId` | Optimiza la relación entre usuarios y sesiones. |
| `completada` | Permite filtrar sesiones pendientes o completadas. |
| `materia + fecha` | Optimiza búsquedas combinadas por materia y fecha. |

Estos índices ayudan a que la base de datos responda de forma más eficiente cuando existan muchos registros.

---

## Arquitectura general del sistema

La arquitectura final del proyecto integra API REST, base de datos, ORM, Redis Pub/Sub y Redis Cache.

```txt
┌──────────────────────┐
│ Cliente / Thunder    │
│ Client / Swagger     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ API REST StudySync   │
│ Node.js + Express    │
└──────────┬───────────┘
           │
           ├────────────────────────────┐
           │                            │
           ▼                            ▼
┌──────────────────────┐      ┌──────────────────────┐
│ Prisma ORM           │      │ Redis Cache           │
│ Mapeo objeto-relac.  │      │ Lecturas rápidas      │
└──────────┬───────────┘      └──────────────────────┘
           │
           ▼
┌──────────────────────┐
│ Supabase PostgreSQL  │
│ Base de datos nube   │
└──────────────────────┘


┌──────────────────────┐
│ API REST StudySync   │
└──────────┬───────────┘
           │ Publica eventos
           ▼
┌──────────────────────┐
│ Redis Pub/Sub        │
│ Upstash Redis        │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Subscriber           │
│ Notificaciones       │
└──────────────────────┘
```

---

## Explicación de la arquitectura

Supabase PostgreSQL se utiliza como base de datos principal para almacenar la información de forma persistente.

Prisma ORM permite comunicar la API con la base de datos mediante modelos y métodos de consulta, evitando escribir SQL manualmente en cada operación.

Redis se utiliza con dos propósitos principales:

1. **Redis Pub/Sub:** para publicar eventos cuando ocurren cambios en la base de datos.
2. **Redis Cache:** para almacenar temporalmente consultas frecuentes y mejorar el rendimiento.

Redis no reemplaza a la base de datos. La complementa.

```txt
La base de datos guarda la información.
Redis acelera lecturas y notifica cambios.
```

---

## Flujo del CRUD persistente

Antes, las sesiones se almacenaban en memoria mediante un arreglo local.

Ahora, las operaciones se realizan directamente en Supabase PostgreSQL usando Prisma.

| Operación | Antes | Ahora |
|---|---|---|
| Listar sesiones | Arreglo en memoria | `prisma.sesion.findMany()` |
| Buscar por ID | `sesiones.find()` | `prisma.sesion.findUnique()` |
| Crear sesión | `sesiones.push()` | `prisma.sesion.create()` |
| Actualizar sesión | Reemplazo en arreglo | `prisma.sesion.update()` |
| Eliminar sesión | `sesiones.splice()` | `prisma.sesion.delete()` |
| Vaciar sesiones | `sesiones.length = 0` | `TRUNCATE` o `deleteMany()` |

---

## Endpoints principales

| Método | Endpoint | Función |
|---|---|---|
| `GET` | `/api/sesiones` | Lista las sesiones registradas. |
| `GET` | `/api/sesiones/:id` | Obtiene una sesión por ID. |
| `POST` | `/api/sesiones` | Crea una nueva sesión. |
| `PUT` | `/api/sesiones/:id` | Actualiza una sesión existente. |
| `POST` | `/api/sesiones/:id/llenar` | Marca una sesión como llena. |
| `DELETE` | `/api/sesiones/:id` | Elimina una sesión por ID. |
| `DELETE` | `/api/sesiones` | Elimina todas las sesiones. |
| `GET` | `/api/sesiones/buscar?q=texto` | Busca sesiones por texto. |

---

## Integración Redis + Base de Datos

Cada vez que se modifica la base de datos, la API publica un evento en Redis Pub/Sub.

| Acción | Endpoint | Evento Redis |
|---|---|---|
| Crear sesión | `POST /api/sesiones` | `study-session.created` |
| Actualizar sesión | `PUT /api/sesiones/:id` | `study-session.updated` |
| Eliminar sesión | `DELETE /api/sesiones/:id` | `study-session.deleted` |
| Marcar sesión llena | `POST /api/sesiones/:id/llenar` | `study-session.full` |
| Vaciar sesiones | `DELETE /api/sesiones` | `study-session.cleared` |

El flujo es:

```txt
Cliente realiza petición
        ↓
API modifica Supabase con Prisma
        ↓
API invalida caché Redis
        ↓
API publica evento Redis Pub/Sub
        ↓
Subscriber recibe notificación
```

---

## Redis Cache

Se agregó caché Redis para acelerar las consultas frecuentes.

Cuando se ejecuta:

```txt
GET /api/sesiones
```

la API primero intenta obtener los datos desde Redis Cache.

Si los datos existen en caché:

```txt
Cache HIT → Responde desde Redis
```

Si los datos no existen:

```txt
Cache MISS → Consulta Supabase → Guarda resultado en Redis
```

---

## Invalidación de caché

Para evitar datos desactualizados, el caché se invalida cuando se modifica la base de datos.

| Acción | Caché invalidado |
|---|---|
| Crear sesión | Lista general y sesión creada. |
| Actualizar sesión | Lista general y sesión actualizada. |
| Eliminar sesión | Lista general y sesión eliminada. |
| Marcar sesión llena | Lista general y sesión modificada. |
| Vaciar sesiones | Todo el caché de sesiones. |

Esto garantiza que después de una modificación, la siguiente consulta vuelva a consultar Supabase y actualice el caché.

---

## Evidencia de caché

Primera consulta:

```txt
GET /api/sesiones
```

Respuesta esperada:

```json
{
  "error": false,
  "mensaje": "Sesiones obtenidas desde Supabase",
  "origen": "supabase",
  "data": []
}
```

Segunda consulta al mismo endpoint:

```json
{
  "error": false,
  "mensaje": "Sesiones obtenidas desde Redis Cache",
  "origen": "redis-cache",
  "data": []
}
```

En consola se puede observar:

```txt
Cache MISS: cache:sesiones:list
Cache SET: cache:sesiones:list
Cache HIT: cache:sesiones:list
```

---

## Variables de entorno

Para que el sistema funcione correctamente, se utilizan las siguientes variables:

```env
PORT=3000
REDIS_URL=rediss://default:TU_TOKEN@TU_HOST.upstash.io:6379
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
```

Estas variables no deben subirse a GitHub en el archivo `.env`.

Se debe incluir un archivo `.env.example` con valores de referencia sin credenciales reales.

---

## Comandos utilizados

| Comando | Función |
|---|---|
| `npm install prisma --save-dev` | Instala Prisma como dependencia de desarrollo. |
| `npm install @prisma/client` | Instala Prisma Client para usarlo en el código. |
| `npm install @prisma/adapter-pg pg` | Instala el adaptador PostgreSQL requerido por Prisma 7. |
| `npm install jest supertest --save-dev` | Instala herramientas para pruebas automatizadas. |
| `npx prisma init` | Inicializa Prisma en el proyecto. |
| `npx prisma db push` | Sincroniza los modelos con la base de datos. |
| `npx prisma generate` | Genera Prisma Client. |
| `npm run dev` | Ejecuta la API localmente. |
| `npm run subscriber` | Ejecuta el suscriptor Redis Pub/Sub. |
| `npm run test:redis` | Prueba la conexión con Redis. |
| `npm run test:publisher` | Publica un evento de prueba. |
| `npm test` | Ejecuta la suite de pruebas automatizadas. |

---

## Pruebas realizadas

### 1. Crear sesión

```txt
POST /api/sesiones
```

Resultado esperado:

```txt
La sesión se guarda en Supabase.
Se invalida el caché.
Se publica el evento study-session.created.
El subscriber recibe la notificación.
```

---

### 2. Consultar sesiones

```txt
GET /api/sesiones
```

Resultado esperado:

```txt
Primera consulta: origen supabase.
Segunda consulta: origen redis-cache.
```

---

### 3. Actualizar sesión

```txt
PUT /api/sesiones/:id
```

Resultado esperado:

```txt
La sesión se actualiza en Supabase.
El caché se invalida.
Se publica el evento study-session.updated.
```

---

### 4. Eliminar sesión

```txt
DELETE /api/sesiones/:id
```

Resultado esperado:

```txt
La sesión se elimina de Supabase.
El caché se invalida.
Se publica el evento study-session.deleted.
```

---

### 5. Vaciar sesiones

```txt
DELETE /api/sesiones
```

Resultado esperado:

```txt
Las sesiones se eliminan de Supabase.
Se invalida todo el caché de sesiones.
Se publica el evento study-session.cleared.
```

---

## Pruebas automatizadas con Jest y Supertest

Para alcanzar un nivel estratégico en las pruebas de integración, se implementó una suite básica de pruebas automatizadas utilizando **Jest** y **Supertest**.

Estas pruebas permiten validar automáticamente el comportamiento principal de la API sin depender únicamente de pruebas manuales en Thunder Client.

Archivo de pruebas:

```txt
src/test/sesiones.test.js
```

Comando para ejecutar las pruebas:

```bash
npm test
```

Las pruebas automatizadas validan:

| Prueba | Descripción |
|---|---|
| `GET /` | Verifica que la API esté activa. |
| `GET /api/sesiones` | Verifica que la API liste sesiones correctamente. |
| `POST /api/sesiones` | Crea una sesión en Supabase mediante Prisma. |
| `GET /api/sesiones/:id` | Consulta la sesión creada por ID. |
| `PUT /api/sesiones/:id` | Actualiza una sesión existente. |
| `POST /api/sesiones/:id/llenar` | Marca una sesión como llena. |
| `DELETE /api/sesiones/:id` | Elimina la sesión creada. |
| `GET /api/sesiones/:id` después de eliminar | Verifica que la API devuelva `404` si la sesión ya no existe. |

Resultado esperado:

```txt
PASS src/test/sesiones.test.js
```

Estas pruebas demuestran que el CRUD principal funciona correctamente y que la API está integrada con Supabase PostgreSQL mediante Prisma ORM.

Además, durante las pruebas se validan acciones que también interactúan con Redis, como la invalidación de caché y la publicación de eventos Pub/Sub al crear, actualizar, llenar o eliminar una sesión.

---

## Prueba de persistencia

Para comprobar que los datos ya no se guardan en memoria:

1. Crear una sesión con `POST /api/sesiones`.
2. Verificar que aparece en Supabase.
3. Reiniciar el servidor.
4. Ejecutar `GET /api/sesiones`.
5. Confirmar que la sesión sigue existiendo.

Esto demuestra que los datos son persistentes y se almacenan en una base de datos en la nube.

---

## Despliegue en Render

La API fue desplegada en Render.

En Render se configuraron las siguientes variables de entorno:

```txt
REDIS_URL
DATABASE_URL
```

Además, para que Prisma funcione correctamente en producción, se agregó generación del cliente Prisma durante el proceso de instalación o despliegue.

URL de producción:

```txt
https://studysync-api-ivi1.onrender.com
```

---

## Swagger

La documentación interactiva de la API se mantiene disponible en:

```txt
/api-docs
```

Ejemplo local:

```txt
http://localhost:3000/api-docs
```

Ejemplo en producción:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

---

## Rate Limiting

La API mantiene protección básica contra exceso de solicitudes mediante `express-rate-limit`.

Configuración:

```txt
100 solicitudes cada 15 minutos por IP
```

Cuando se supera el límite, la API responde:

```json
{
  "error": true,
  "mensaje": "Demasiadas solicitudes. Intente nuevamente más tarde."
}
```

Código HTTP:

```txt
429 Too Many Requests
```

---

## Nivel estratégico alcanzado

| Criterio | Implementación realizada |
|---|---|
| BD en la nube funcional | Supabase PostgreSQL, Prisma ORM, modelos relacionados e índices justificados. |
| Integración Redis + BD | Redis Pub/Sub, Redis Cache e invalidación de caché al modificar la base de datos. |
| Arquitectura documentada | Diagrama de API, Prisma, Supabase, Redis Cache y Redis Pub/Sub, explicando por qué Redis complementa a la base de datos. |
| Pruebas de integración | Pruebas manuales con Thunder Client y suite automatizada básica con Jest + Supertest. |

---

## Conclusión

La Actividad 03 permitió evolucionar StudySync API hacia una arquitectura más completa y cercana a un entorno real.

La API ya no depende de datos en memoria, sino que utiliza Supabase PostgreSQL para almacenar la información de forma persistente. Prisma ORM permite trabajar con la base de datos mediante modelos y métodos de consulta. Redis se utiliza tanto para eventos Pub/Sub como para caché, lo que mejora la comunicación y el rendimiento del sistema.

Con esta integración, StudySync API cuenta con una base de datos en la nube, comunicación asíncrona, invalidación de caché, documentación interactiva, despliegue en Render y pruebas automatizadas. Esto permite demostrar una arquitectura más completa, persistente, documentada y preparada para un entorno backend real.

---

# Actividad 04 - JWT, Swagger y Seguridad

## Descripción general

En la Actividad 04 se incorporó autenticación y seguridad a la API REST de **StudySync** utilizando **JWT**, protección de rutas privadas, documentación Swagger con autorización Bearer Token y medidas adicionales de seguridad.

El objetivo principal fue permitir que solo usuarios registrados y autenticados puedan acceder a los endpoints privados de sesiones.

Además, se implementó cierre de sesión seguro mediante una **blacklist de tokens en Redis**, lo que permite invalidar tokens JWT antes de que expiren.

---

## Objetivo de la actividad

Implementar autenticación y seguridad en la API REST, integrando:

```txt
JWT → Autenticación de usuarios
bcrypt → Hash seguro de contraseñas
Middleware → Protección de rutas privadas
Redis → Blacklist de tokens
Swagger → Documentación con Bearer Token
Helmet + CORS + Rate Limiting → Seguridad adicional
```

---

## Tecnologías utilizadas

| Tecnología | Uso dentro del proyecto |
|---|---|
| JSON Web Token | Generación y validación de tokens de autenticación. |
| bcryptjs | Hash seguro de contraseñas. |
| Prisma ORM | Consulta de usuarios en Supabase PostgreSQL. |
| Supabase PostgreSQL | Almacenamiento de usuarios y sesiones. |
| Redis | Blacklist de tokens cerrados e invalidados. |
| Swagger | Documentación interactiva con Bearer Auth. |
| Helmet | Agrega headers de seguridad HTTP. |
| CORS | Controla el acceso externo a la API. |
| Express Rate Limit | Limita solicitudes repetidas. |
| Jest + Supertest | Pruebas automatizadas con JWT. |

---

## Modelo Usuario actualizado

Para implementar autenticación, el modelo `Usuario` fue actualizado agregando el campo `passwordHash`.

```prisma
model Usuario {
  id           Int      @id @default(autoincrement())
  nombre       String
  email        String   @unique
  passwordHash String
  sesiones     Sesion[]
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@index([email])
}
```

El campo `passwordHash` almacena la contraseña de forma segura, después de aplicar hash con `bcryptjs`.

---

## ¿Qué es JWT?

JWT significa **JSON Web Token**.

Es un estándar utilizado para autenticar usuarios mediante tokens. Cuando un usuario inicia sesión correctamente, el servidor genera un token firmado. Luego, el cliente debe enviar ese token en cada solicitud privada.

Formato utilizado:

```txt
Authorization: Bearer TOKEN
```

---

## Flujo de autenticación

```txt
Usuario se registra
        ↓
La contraseña se guarda con hash bcrypt
        ↓
Usuario inicia sesión
        ↓
La API genera un token JWT
        ↓
El cliente envía el token como Bearer Token
        ↓
El middleware valida el token
        ↓
La API permite acceder a rutas privadas
```

---

## Endpoints de autenticación

| Método | Endpoint | Función | Requiere token |
|---|---|---|---|
| `POST` | `/auth/register` | Registra un nuevo usuario. | No |
| `POST` | `/auth/login` | Inicia sesión y genera JWT. | No |
| `GET` | `/auth/me` | Devuelve el usuario autenticado. | Sí |
| `POST` | `/auth/logout` | Cierra sesión e invalida el token. | Sí |

---

## Registro de usuario

Endpoint:

```txt
POST /auth/register
```

Body:

```json
{
  "nombre": "Usuario Demo",
  "email": "demo@test.com",
  "password": "123456"
}
```

Respuesta esperada:

```json
{
  "error": false,
  "mensaje": "Usuario registrado correctamente",
  "data": {
    "id": 1,
    "nombre": "Usuario Demo",
    "email": "demo@test.com"
  }
}
```

---

## Inicio de sesión

Endpoint:

```txt
POST /auth/login
```

Body:

```json
{
  "email": "demo@test.com",
  "password": "123456"
}
```

Respuesta esperada:

```json
{
  "error": false,
  "mensaje": "Login correcto",
  "token": "TOKEN_JWT",
  "usuario": {
    "id": 1,
    "nombre": "Usuario Demo",
    "email": "demo@test.com"
  }
}
```

---

## Protección de rutas privadas

Las rutas de sesiones fueron protegidas con middleware JWT.

Antes se podía acceder directamente a:

```txt
GET /api/sesiones
```

Ahora se requiere enviar el token:

```txt
Authorization: Bearer TOKEN_JWT
```

Si no se envía token, la API responde:

```json
{
  "error": true,
  "mensaje": "Token no proporcionado"
}
```

Código HTTP:

```txt
401 Unauthorized
```

---

## Middleware de autenticación

El middleware `auth.middleware.js` se encarga de:

- Verificar si existe el header `Authorization`.
- Validar que el formato sea `Bearer TOKEN`.
- Verificar la firma del token JWT.
- Buscar el usuario en Supabase mediante Prisma.
- Revisar si el token está en blacklist de Redis.
- Permitir o denegar el acceso a la ruta privada.

---

## Logout con blacklist en Redis

JWT por sí solo no se elimina del servidor, porque es un token firmado que sigue siendo válido hasta que expire.

Para mejorar la seguridad, se implementó una **blacklist de tokens en Redis**.

Cuando el usuario cierra sesión:

```txt
POST /auth/logout
```

la API guarda el token en Redis con un tiempo de vida igual al tiempo restante del token.

Después de eso, si se intenta usar el mismo token, la API responde:

```json
{
  "error": true,
  "mensaje": "Token inválido por cierre de sesión"
}
```

---

## Flujo del logout seguro

```txt
Usuario inicia sesión
        ↓
Recibe token JWT
        ↓
Usa rutas privadas
        ↓
Ejecuta POST /auth/logout
        ↓
El token se guarda en Redis Blacklist
        ↓
El mismo token ya no puede usarse
```

---

## Seguridad adicional implementada

| Seguridad | Implementación |
|---|---|
| Contraseñas seguras | Uso de `bcryptjs` para hash. |
| JWT | Tokens firmados para autenticación. |
| Rutas privadas | Middleware `autenticarToken`. |
| Logout seguro | Blacklist de tokens en Redis. |
| Helmet | Headers de seguridad HTTP. |
| CORS | Control de origen permitido. |
| Rate Limiting | Límite de solicitudes por IP. |
| Manejo de errores | Respuestas `401`, `403`, `429` y `500`. |

---

## Variables de entorno agregadas

En el archivo `.env` se agregaron:

```env
JWT_SECRET=clave_secreta_larga_y_segura
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:3000
```

En Render también se configuraron:

```txt
JWT_SECRET
JWT_EXPIRES_IN
CORS_ORIGIN
```

---

## Swagger con Bearer Token

Swagger fue actualizado para soportar autenticación mediante Bearer Token.

Ruta local:

```txt
http://localhost:3000/api-docs
```

Ruta en producción:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

Desde Swagger se puede:

1. Ejecutar `/auth/login`.
2. Copiar el token JWT.
3. Presionar el botón **Authorize**.
4. Pegar el token.
5. Probar rutas protegidas como `/api/sesiones`.

---

## Rutas protegidas en Swagger

Las rutas de sesiones aparecen protegidas con Bearer Auth:

| Endpoint | Protección |
|---|---|
| `GET /api/sesiones` | JWT requerido |
| `POST /api/sesiones` | JWT requerido |
| `PUT /api/sesiones/:id` | JWT requerido |
| `DELETE /api/sesiones/:id` | JWT requerido |
| `POST /api/sesiones/:id/llenar` | JWT requerido |
| `DELETE /api/sesiones` | JWT requerido |

---

## Pruebas realizadas

### 1. Registro de usuario

```txt
POST /auth/register
```

Resultado esperado:

```txt
Usuario creado en Supabase con contraseña hasheada.
```

---

### 2. Login

```txt
POST /auth/login
```

Resultado esperado:

```txt
La API devuelve un token JWT válido.
```

---

### 3. Ruta privada sin token

```txt
GET /api/sesiones
```

Resultado esperado:

```txt
401 Unauthorized
```

---

### 4. Ruta privada con token

```txt
GET /api/sesiones
Authorization: Bearer TOKEN
```

Resultado esperado:

```txt
200 OK
```

---

### 5. Logout

```txt
POST /auth/logout
Authorization: Bearer TOKEN
```

Resultado esperado:

```txt
Token agregado a blacklist en Redis.
```

---

### 6. Uso de token después del logout

```txt
GET /api/sesiones
Authorization: Bearer TOKEN_INVALIDADO
```

Resultado esperado:

```txt
401 Unauthorized
Token inválido por cierre de sesión.
```

---

## Pruebas automatizadas con JWT

Se actualizaron las pruebas automatizadas con **Jest** y **Supertest** para validar la autenticación JWT.

Las pruebas ahora verifican:

| Prueba | Descripción |
|---|---|
| `GET /` | Verifica que la API esté activa. |
| `POST /auth/register` | Registra un usuario de prueba. |
| `POST /auth/login` | Inicia sesión y obtiene token JWT. |
| `GET /api/sesiones` sin token | Verifica que devuelva `401`. |
| `GET /auth/me` con token | Verifica usuario autenticado. |
| `GET /api/sesiones` con token | Verifica acceso autorizado. |
| `POST /api/sesiones` con token | Crea sesión protegida. |
| `PUT /api/sesiones/:id` con token | Actualiza sesión protegida. |
| `POST /api/sesiones/:id/llenar` con token | Marca sesión como llena. |
| `DELETE /api/sesiones/:id` con token | Elimina sesión protegida. |
| `POST /auth/logout` | Invalida el token en Redis. |
| `GET /api/sesiones` con token invalidado | Verifica bloqueo por blacklist. |

Comando:

```bash
npm test
```

Resultado esperado:

```txt
PASS src/test/sesiones.test.js
```

---

## Despliegue en Render

La API fue desplegada en Render con las variables necesarias:

```txt
DATABASE_URL
REDIS_URL
JWT_SECRET
JWT_EXPIRES_IN
CORS_ORIGIN
```

URL de producción:

```txt
https://studysync-api-ivi1.onrender.com
```

Documentación Swagger en producción:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

---

## Nivel estratégico alcanzado

| Criterio | Implementación realizada |
|---|---|
| Autenticación JWT | Registro, login, Bearer Token, middleware JWT, rutas privadas y blacklist de tokens en Redis. |
| BD en la nube funcional | Usuarios y sesiones almacenados en Supabase PostgreSQL mediante Prisma ORM. |
| Documentación Swagger | Endpoints de autenticación documentados y rutas privadas protegidas con Bearer Auth. |
| Seguridad adicional | bcrypt, Helmet, CORS, Rate Limiting, validaciones, manejo de errores y logout seguro. |

---

## Conclusión

La Actividad 04 permitió fortalecer StudySync API agregando autenticación, autorización y seguridad.

El sistema ahora permite registrar usuarios, iniciar sesión, generar tokens JWT, proteger rutas privadas y cerrar sesión de forma segura mediante blacklist en Redis. Además, Swagger permite probar la autenticación desde una interfaz visual, y las pruebas automatizadas validan el flujo completo de autenticación y acceso protegido.
git
Con esta implementación, StudySync API cuenta con una arquitectura más segura, documentada y preparada para escenarios reales de backend.

---

# Proyecto Final - StudySync API

## Descripción general

**StudySync API** es un sistema backend distribuido desarrollado para coordinar sesiones de estudio entre estudiantes. El proyecto integra una API REST segura, base de datos en la nube, mensajería en tiempo real, autenticación JWT, documentación Swagger, pruebas automatizadas y despliegue en producción.

El sistema permite registrar usuarios, iniciar sesión, crear sesiones de estudio, consultar sesiones disponibles, unirse a sesiones, controlar cupos y recibir notificaciones en tiempo real mediante Socket.IO.

---

## Problema identificado

Los estudiantes suelen tener dificultades para coordinar sesiones de estudio, organizar horarios, conocer cupos disponibles y recibir avisos cuando una sesión cambia, se llena o se elimina.

Esto genera desorganización, pérdida de tiempo y falta de comunicación entre los participantes.

---

## Solución propuesta

StudySync propone una API distribuida que permite:

- Registrar usuarios.
- Iniciar sesión de forma segura con JWT.
- Crear y administrar sesiones de estudio.
- Permitir que un usuario autenticado se una a una sesión.
- Descontar cupos automáticamente.
- Guardar la información en una base de datos en la nube.
- Notificar eventos en tiempo real con Redis Pub/Sub y Socket.IO.
- Probar la API desde Swagger.
- Validar el sistema con pruebas automatizadas.

---

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución backend. |
| Express | Framework para construir la API REST. |
| Supabase PostgreSQL | Base de datos en la nube. |
| Prisma ORM | Comunicación entre la API y PostgreSQL. |
| Redis / Upstash | Pub/Sub, caché y blacklist de tokens. |
| Socket.IO | Notificaciones en tiempo real hacia el navegador. |
| JWT | Autenticación y autorización. |
| bcryptjs | Hash seguro de contraseñas. |
| Swagger / OpenAPI | Documentación interactiva de endpoints. |
| Helmet | Headers de seguridad HTTP. |
| CORS | Control de orígenes permitidos. |
| Express Rate Limit | Protección contra exceso de solicitudes. |
| Jest + Supertest | Pruebas automatizadas. |
| Render | Despliegue en producción. |
| GitHub Actions | Integración continua. |

---

## Arquitectura del sistema

```txt
Cliente / Swagger / Thunder Client
        ↓
API REST StudySync
Node.js + Express
        ↓
Middleware JWT
        ↓
Prisma ORM
        ↓
Supabase PostgreSQL
```

Además:

```txt
API REST StudySync
        ↓
Redis Pub/Sub
        ↓
Eventos backend
        ↓
Socket.IO
        ↓
Dashboard /notifications
```

Y también:

```txt
API REST StudySync
        ↓
Redis Cache
        ↓
Lecturas rápidas e invalidación de caché
```

---

## Componentes principales

| Componente | Descripción |
|---|---|
| API REST | Expone endpoints para usuarios y sesiones. |
| JWT Auth | Protege rutas privadas. |
| Prisma ORM | Gestiona modelos y consultas a Supabase. |
| Redis Pub/Sub | Publica eventos cuando ocurren cambios. |
| Redis Cache | Acelera consultas frecuentes de sesiones. |
| Redis Blacklist | Invalida tokens después del logout. |
| Socket.IO | Muestra eventos en tiempo real en el navegador. |
| Swagger | Permite probar la API desde `/api-docs`. |
| GitHub Actions | Ejecuta pruebas automáticamente al subir cambios. |

---

## Modelo de datos

### Usuario

```prisma
model Usuario {
  id              Int                  @id @default(autoincrement())
  nombre          String
  email           String               @unique
  passwordHash    String
  sesiones        Sesion[]
  participaciones SesionParticipante[]
  createdAt       DateTime             @default(now())
  updatedAt       DateTime             @updatedAt

  @@index([email])
}
```

### Sesion

```prisma
model Sesion {
  id             Int                  @id @default(autoincrement())
  titulo         String
  materia        String
  fecha          String
  hora           String
  lugar          String
  cupos          Int
  completada     Boolean              @default(false)

  usuarioId      Int?
  usuario        Usuario?             @relation(fields: [usuarioId], references: [id])
  participantes  SesionParticipante[]

  createdAt      DateTime             @default(now())
  updatedAt      DateTime             @updatedAt

  @@index([materia])
  @@index([fecha])
  @@index([usuarioId])
  @@index([completada])
  @@index([materia, fecha])
}
```

### SesionParticipante

```prisma
model SesionParticipante {
  id        Int      @id @default(autoincrement())
  usuarioId Int
  sesionId  Int
  createdAt DateTime @default(now())

  usuario   Usuario  @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
  sesion    Sesion   @relation(fields: [sesionId], references: [id], onDelete: Cascade)

  @@unique([usuarioId, sesionId])
  @@index([usuarioId])
  @@index([sesionId])
}
```

---

## Endpoints principales

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/register` | Registra un usuario. |
| POST | `/auth/login` | Inicia sesión y devuelve JWT. |
| GET | `/auth/me` | Devuelve el usuario autenticado. |
| POST | `/auth/logout` | Invalida el token usando Redis blacklist. |

### Sesiones

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/sesiones` | Lista sesiones. |
| GET | `/api/sesiones/:id` | Obtiene una sesión por ID. |
| POST | `/api/sesiones` | Crea una sesión. |
| PUT | `/api/sesiones/:id` | Actualiza una sesión. |
| DELETE | `/api/sesiones/:id` | Elimina una sesión. |
| POST | `/api/sesiones/:id/llenar` | Marca una sesión como llena. |
| POST | `/api/sesiones/:id/unirse` | Permite que un usuario se una a una sesión. |
| GET | `/api/sesiones/buscar?q=texto` | Busca sesiones por texto. |

---

## Autenticación JWT

El sistema utiliza JWT para proteger rutas privadas.

Flujo:

```txt
Usuario se registra
        ↓
Contraseña se guarda con bcrypt
        ↓
Usuario inicia sesión
        ↓
API genera token JWT
        ↓
Cliente envía Authorization: Bearer TOKEN
        ↓
Middleware valida token
        ↓
Acceso permitido a rutas privadas
```

Las rutas `/api/sesiones` requieren token JWT.

---

## Logout seguro con Redis Blacklist

JWT normalmente sigue siendo válido hasta su expiración. Para mejorar la seguridad, StudySync implementa una blacklist de tokens en Redis.

Cuando el usuario ejecuta:

```txt
POST /auth/logout
```

el token se guarda en Redis con un TTL igual al tiempo restante del token.

Si el mismo token se vuelve a usar, la API responde:

```json
{
  "error": true,
  "mensaje": "Token inválido por cierre de sesión"
}
```

---

## Redis Pub/Sub

Cada acción importante publica un evento en Redis.

| Acción | Evento |
|---|---|
| Crear sesión | `study-session.created` |
| Actualizar sesión | `study-session.updated` |
| Eliminar sesión | `study-session.deleted` |
| Marcar sesión llena | `study-session.full` |
| Vaciar sesiones | `study-session.cleared` |
| Unirse a sesión | `study-session.joined` |

---

## Redis Cache

Redis también se utiliza como caché para acelerar consultas.

Flujo:

```txt
GET /api/sesiones
        ↓
Buscar en Redis Cache
        ↓
Si existe → responder desde Redis
        ↓
Si no existe → consultar Supabase
        ↓
Guardar resultado en Redis
```

Cuando se crea, actualiza, elimina, llena o une un usuario a una sesión, el caché se invalida para evitar datos desactualizados.

---

## Socket.IO y notificaciones en tiempo real

Se agregó un dashboard web disponible en:

```txt
/notifications
```

Este dashboard recibe eventos en tiempo real mediante Socket.IO.

Ejemplo:

```txt
Usuario crea una sesión
        ↓
API guarda en Supabase
        ↓
API publica evento Redis
        ↓
Socket.IO emite al navegador
        ↓
Dashboard muestra la notificación
```

La interfaz permite visualizar eventos como:

- Nueva sesión creada.
- Sesión actualizada.
- Usuario unido a sesión.
- Sesión llena.
- Sesión eliminada.

También incluye modo claro y modo oscuro.

---

## Swagger / OpenAPI

La documentación interactiva se encuentra en:

```txt
/api-docs
```

Ejemplo local:

```txt
http://localhost:3000/api-docs
```

Ejemplo producción:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

Swagger permite:

1. Registrar usuario.
2. Iniciar sesión.
3. Copiar el token JWT.
4. Usar el botón **Authorize**.
5. Probar rutas protegidas.

---

## Seguridad implementada

| Seguridad | Implementación |
|---|---|
| Hash de contraseña | bcryptjs |
| Autenticación | JWT |
| Rutas privadas | Middleware Bearer Token |
| Logout seguro | Redis blacklist |
| Headers seguros | Helmet |
| Control de origen | CORS |
| Límite de solicitudes | Express Rate Limit |
| Variables sensibles | `.env`, GitHub Secrets y Render Environment Variables |

---

## Pruebas automatizadas

Se implementaron pruebas con Jest y Supertest.

Comando:

```bash
npm test
```

Las pruebas validan:

- API activa.
- Registro de usuario.
- Login con JWT.
- Ruta privada sin token devuelve 401.
- Ruta privada con token devuelve 200.
- Crear sesión.
- Actualizar sesión.
- Unirse a sesión.
- Marcar sesión como llena.
- Eliminar sesión.
- Logout.
- Token invalidado por Redis blacklist.

---

## GitHub Actions

Se configuró integración continua con GitHub Actions.

Archivo:

```txt
.github/workflows/ci.yml
```

El workflow ejecuta:

```txt
npm install
npx prisma generate
npm test
```

Esto permite validar automáticamente el proyecto cada vez que se suben cambios a `main`.

---

## Despliegue en producción

La API está desplegada en Render.

URL principal:

```txt
https://studysync-api-ivi1.onrender.com
```

Swagger:

```txt
https://studysync-api-ivi1.onrender.com/api-docs
```

Dashboard de notificaciones:

```txt
https://studysync-api-ivi1.onrender.com/notifications
```

---

## Variables de entorno necesarias

```env
PORT=3000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/postgres
DIRECT_URL=postgresql://USER:PASSWORD@HOST:5432/postgres
REDIS_URL=rediss://default:TOKEN@HOST:6379
JWT_SECRET=clave_secreta_larga
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:3000
```

El archivo `.env` no debe subirse a GitHub.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Ejecuta la API localmente. |
| `npm start` | Ejecuta la API en producción. |
| `npm run subscriber` | Ejecuta el subscriber Redis. |
| `npm run test:redis` | Prueba conexión Redis. |
| `npm run test:publisher` | Publica evento de prueba. |
| `npm test` | Ejecuta pruebas automatizadas. |

---

## Evidencias recomendadas para defensa

- Render funcionando.
- Swagger abierto.
- Login generando JWT.
- Ruta privada sin token devolviendo 401.
- Ruta privada con token devolviendo 200.
- Supabase mostrando datos.
- Dashboard `/notifications` recibiendo eventos.
- GitHub Actions en verde.
- README actualizado.
- Pruebas `npm test` pasando.

---

## Conclusión

StudySync API integra los principales componentes trabajados durante la materia: API REST, Redis Pub/Sub, autenticación JWT, base de datos en la nube, Swagger, seguridad, pruebas automatizadas, despliegue en producción y CI básico.

El proyecto demuestra una arquitectura backend distribuida, segura y documentada, capaz de resolver un problema real de coordinación de sesiones de estudio y notificaciones en tiempo real.