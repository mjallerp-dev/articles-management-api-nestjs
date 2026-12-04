<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# Articles Management API — NestJS y Arquitectura Hexagonal

API REST para la gestión de **usuarios** y **artículos**, construida con TypeScript y NestJS siguiendo
arquitectura hexagonal (puertos y adaptadores) y Domain-Driven Design. Es la versión en NestJS del
proyecto Spring Boot `users-management-microservice` y comparte con él la misma base de datos.

- **Usuarios:** registro, autenticación con JWT, consulta, actualización (activación y cambio de rol) y eliminación, con notificaciones por correo.
- **Artículos:** CRUD completo con validación de dominio y permisos por rol.

**Despliegue:** https://articles-management-api-nestjs.onrender.com
(Swagger UI en [`/swagger`](https://articles-management-api-nestjs.onrender.com/swagger)).

## Contenido

1. [Tecnologías](#tecnologías)
2. [Arquitectura](#arquitectura)
3. [Requisitos](#requisitos)
4. [Configuración](#configuración)
5. [Base de datos](#base-de-datos)
6. [Ejecución local](#ejecución-local)
7. [Pruebas unitarias](#pruebas-unitarias)
8. [Docker](#docker)
9. [Uso de la API](#uso-de-la-api)
10. [Correo electrónico](#correo-electrónico)
11. [Pruebas con Postman](#pruebas-con-postman)
12. [Despliegue en Render](#despliegue-en-render)
13. [Integración y despliegue continuo](#integración-y-despliegue-continuo)
14. [Control de versiones](#control-de-versiones)

---

## Tecnologías

| Categoría | Tecnología |
|---|---|
| Lenguaje y framework | TypeScript (modo `strict`), Node.js 24, NestJS 12 |
| Persistencia | PostgreSQL 16, driver `pg` con SQL parametrizado (`$1..$n`) |
| Seguridad | JWT HS256 (`@nestjs/jwt`), contraseñas con BCrypt (`bcryptjs`, costo 12) |
| Validación | `class-validator` y `class-transformer` en la capa REST; Value Objects en el dominio |
| Correo | SMTP (`nodemailer`) o API REST de Brevo |
| Documentación | OpenAPI 3 / Swagger UI (`@nestjs/swagger`) |
| Pruebas | Jest, Supertest, Postman / Newman |
| Calidad de código | Oxlint (con reglas de tipos) y Prettier |
| Infraestructura | Docker, Docker Compose, Render, Azure Database for PostgreSQL |
| Integración continua | GitHub Actions |

## Arquitectura

```
src/
├── domain/                  Modelos, Value Objects, enums, excepciones y eventos de dominio
├── application/
│   ├── port/in/             Casos de uso (clases abstractas)
│   ├── port/out/            Puertos de salida: persistencia, hash de contraseñas y envío de correo
│   └── service/             Implementación de los casos de uso, commands, queries y mappers
├── infrastructure/
│   ├── adapter/
│   │   ├── persistence/     Repositorios PostgreSQL, entidades, DTOs, mappers y PersistenceException
│   │   ├── email/           Adaptadores de correo: SMTP y Brevo
│   │   └── security/        Adaptador BCrypt del puerto de contraseñas
│   ├── entrypoint/rest/v1/  Controladores, documentación Swagger, requests/responses, mappers y filtro de errores
│   ├── security/            Servicio JWT, guards (JWT y roles) y decoradores @Public() y @Roles()
│   └── config/              Módulos de NestJS (base de datos, correo, seguridad, usuarios, artículos) y OpenAPI
├── app.module.ts            Módulo raíz: configuración, ValidationPipe y filtro de errores globales
└── main.ts                  Arranque: CORS, apagado ordenado, Swagger y puerto
```

Las dependencias apuntan hacia el dominio: **el dominio no importa nada de NestJS** y la capa de
aplicación solo conoce los puertos. Los puertos son **clases abstractas** (no interfaces), porque en
TypeScript las interfaces desaparecen al compilar y NestJS necesita un valor en tiempo de ejecución
para inyectar por tipo. Los módulos de `infrastructure/config` son el *composition root*: conectan cada
puerto con su adaptador (`useExisting`) y cada caso de uso con su servicio (`useClass`).

### Equivalencias con el proyecto Spring Boot

| Spring Boot | NestJS |
|---|---|
| `@Configuration` + `@Bean` | `@Module` con `providers` (`useClass`, `useExisting`, `useFactory`) |
| `@Service` | `@Injectable()` |
| Interfaces de puertos | Clases abstractas |
| `@RestController`, `@GetMapping`… | `@Controller`, `@Get`… |
| Bean Validation (`@NotBlank`, `@Size`…) | `class-validator` (`@IsNotEmpty`, `@MinLength`…) + `ValidationPipe` |
| `@RestControllerAdvice` | `GlobalExceptionFilter` (`@Catch()`) |
| Spring Security (filtro JWT + `hasRole`) | `JwtAuthGuard` + `RolesGuard` globales y `@Roles(...)` |
| `BigDecimal` con `HALF_UP` | `number` con redondeo `HALF_UP` a 2 decimales en los Value Objects |
| springdoc (`/swagger-ui.html`) | `@nestjs/swagger` (`/swagger`) |
| JUnit 5 + Mockito + MockMvc | Jest + `jest.fn()` + Supertest |

## Requisitos

| Herramienta | Versión | Notas |
|---|---|---|
| Node.js | **24** | La misma versión que usan el `Dockerfile` y GitHub Actions. |
| npm | 11 | Incluido con Node.js 24. |
| PostgreSQL | 16 o superior | Local, en Docker o en la nube. |
| Docker | Opcional | Para construir la imagen o ejecutar con Docker Compose. |

## Configuración

La configuración se lee de variables de entorno. Para desarrollo local, copia la plantilla y completa
los valores:

```bash
cp .env.example .env
```

`@nestjs/config` carga el archivo `.env` de la carpeta desde donde se ejecuta la aplicación. Si una
variable existe en el sistema y en el `.env`, **gana la del sistema**. El `.env` está en `.gitignore` y
en `.dockerignore`: nunca se sube al repositorio ni entra en la imagen.

| Variable | Por defecto | Descripción |
|---|---|---|
| `PORT` | `3000` | Puerto HTTP de la aplicación. Render lo asigna automáticamente. |
| `DB_HOST` | **Obligatoria** | Servidor PostgreSQL. |
| `DB_PORT` | `5432` | Puerto de PostgreSQL. |
| `DB_NAME` | **Obligatoria** | Base de datos (`pgarticlesdb`). |
| `DB_USERNAME` | **Obligatoria** | Usuario. |
| `DB_PASSWORD` | *(vacío)* | Contraseña. |
| `DB_SSL_MODE` | `disable` | `disable`, `require` o `verify-full`. Azure exige `require` o superior. |
| `EMAIL_PROVIDER` | `smtp` | Proveedor de correo: `smtp` o `brevo`. |
| `BREVO_API_KEY` | *(vacío)* | Clave de API de Brevo (`xkeysib-…`). Obligatoria si `EMAIL_PROVIDER=brevo`. |
| `BREVO_BASE_URL` | `https://api.brevo.com/v3` | URL de la API de Brevo (normalmente no se cambia). |
| `SMTP_HOST` | `smtp.gmail.com` | Servidor SMTP (solo con `smtp`). |
| `SMTP_PORT` | `587` | `587` usa STARTTLS; `465`, TLS directo (solo con `smtp`). |
| `SMTP_USERNAME` | *(vacío)* | Usuario SMTP (solo con `smtp`). |
| `SMTP_PASSWORD` | *(vacío)* | Contraseña o contraseña de aplicación (solo con `smtp`). |
| `SMTP_FROM_ADDRESS` | *(vacío)* | Remitente de los correos. Obligatorio con Brevo, donde debe ser un remitente verificado. |
| `SMTP_FROM_NAME` | `User Management System` | Nombre del remitente. |
| `JWT_SECRET` | **Obligatoria** | Clave para firmar los tokens: al menos 32 bytes aleatorios en Base64. No tiene valor por defecto. |
| `JWT_EXPIRATION_SECONDS` | `900` | Duración del token (15 minutos). Debe ser un entero positivo. |

Para generar un `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"
```

La aplicación **no arranca** si falta una variable obligatoria, si `JWT_SECRET` es demasiado corta o si
`EMAIL_PROVIDER` tiene un valor desconocido: es preferible fallar al inicio que en la primera petición.

## Base de datos

La API usa las mismas tablas que el proyecto Spring Boot `users-management-microservice` (y que el
proyecto PHP `hexagonal-ddd-example-php`), por lo que las tres aplicaciones pueden compartir la base de
datos. Si partes de una base vacía, crea las tablas:

```sql
CREATE TABLE IF NOT EXISTS users (
    id         VARCHAR(36)  PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(254) NOT NULL,
    password   VARCHAR(255) NOT NULL,
    role       VARCHAR(20)  NOT NULL,
    status     VARCHAR(20)  NOT NULL,
    created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_users_email UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS articles (
    id             VARCHAR(36)    PRIMARY KEY,
    description    VARCHAR(255)   NOT NULL,
    provider       VARCHAR(100)   NOT NULL,
    brand          VARCHAR(100)   NOT NULL,
    model          VARCHAR(100)   NOT NULL,
    category       VARCHAR(50)    NOT NULL,
    store          VARCHAR(100)   NOT NULL,
    quantity       INT            NOT NULL,
    purchase_price DECIMAL(12, 2) NOT NULL,
    sale_price     DECIMAL(12, 2) NOT NULL,
    iva            DECIMAL(5, 2)  NOT NULL,
    created_at     TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);
```

Las contraseñas se guardan como hash BCrypt. Los hashes `$2a$` creados por el proyecto Java son
compatibles con esta API, así que los usuarios existentes pueden iniciar sesión en las dos.

**Primer administrador:** un usuario recién registrado queda en estado `PENDING` y solo un ADMIN puede
activarlo. Si la base no tiene ningún ADMIN activo, registra uno con `POST /api/v1/users`
(`"role": "ADMIN"`) y actívalo una sola vez directamente en la base de datos:

```sql
UPDATE users SET status = 'ACTIVE' WHERE email = 'correo-del-admin@dominio.com';
```

No guardes las credenciales del administrador en el repositorio ni en la documentación.

**Base de datos en la nube (Azure Database for PostgreSQL):** usa `DB_SSL_MODE=require` y agrega en el
firewall del servidor (*Redes → Reglas de firewall*) la IP pública de tu equipo y las IP de salida del
servicio donde despliegues la API.

## Ejecución local

```bash
npm ci                    # instala las dependencias exactas del package-lock.json
npm run start:dev         # inicia la API en http://localhost:3000 y la reinicia con cada cambio
```

Para compilar y ejecutar como en producción:

```bash
npm run build             # compila a dist/
npm run start:prod        # ejecuta node dist/main
```

| Recurso | URL |
|---|---|
| Estado del servicio | http://localhost:3000/health |
| Swagger UI | http://localhost:3000/swagger |
| Especificación OpenAPI (JSON) | http://localhost:3000/swagger-json |

`GET /health` responde `{"status":"UP","name":"articles-management-api-nestjs","version":"0.0.1"}`
(nombre y versión de `package.json`). Indica que la API está en línea; no comprueba la base de datos ni
el proveedor de correo.

| Script | Qué hace |
|---|---|
| `npm run lint` | Oxlint sobre `src/` y `test/`, con reglas que usan los tipos de TypeScript. |
| `npm run build` | Compila con la CLI de NestJS (`tsconfig.build.json`, sin los tests). |
| `npm test` | Ejecuta las pruebas unitarias. |
| `npm run test:cov` | Pruebas unitarias con reporte de cobertura en `coverage/`. |
| `npm run test:e2e` | Prueba de extremo a extremo de `/health` con la aplicación completa (necesita el `.env`). |

## Pruebas unitarias

Las pruebas están en `test/`, separadas del código, con la misma estructura de carpetas que `src/`.
No necesitan base de datos, red ni `.env`: los puertos se reemplazan por dobles de prueba.

```bash
npm test                  # 422 pruebas en 54 archivos
npm run test:cov -- --collectCoverageFrom="src/**/*.ts"
```

> Ejecuta las pruebas siempre con `npm test`, no con `npx jest`: el script añade el flag
> `--experimental-vm-modules` que necesita NestJS 12.

| Capa | Qué se prueba |
|---|---|
| Dominio | Value Objects (normalización, longitudes mínimas, redondeo `HALF_UP`, valores nulos o no finitos), enums, excepciones, modelos y eventos. |
| Aplicación | Servicios con puertos falsos (`PortMock`): id o correo repetido, inexistentes, hash de la contraseña, login y notificaciones. |
| Infraestructura | Repositorios con un `Pool` falso (SQL y parámetros), BCrypt, SMTP y Brevo sin red, configuración, JWT, guards y filtro de errores. |
| REST | Cada controlador con la capa web completa (guards, `ValidationPipe` y filtro) y casos de uso falsos, como `@WebMvcTest`: 401, 403, 400, 404, 409, 500, 201 y 204. |
| Cableado | `module-wiring.spec.ts` arranca los módulos reales y comprueba que cada caso de uso y puerto se resuelve con la clase correcta, y que Swagger publica todas las rutas. |

La cobertura de líneas es del **99,9 %**. Quedan fuera `main.ts` y `app.module.ts`, que cargan el `.env`.
Los datos de prueba compartidos están en `test/fixtures/`.

## Docker

El [`Dockerfile`](Dockerfile) es multi-etapa: la primera etapa instala las dependencias, compila y
elimina las de desarrollo; la segunda solo contiene `dist/`, las dependencias de producción y
`package.json`, y se ejecuta con el usuario `node` (sin privilegios). Incluye un `HEALTHCHECK` sobre
`/health`.

```bash
docker build -t articles-management-api .
docker run --env-file .env -p 3000:3000 articles-management-api
```

Con [`compose.yaml`](compose.yaml), que toma la configuración del `.env`:

```bash
docker compose up -d --build        # construir e iniciar
docker compose logs -f api          # ver los logs de la API
docker compose down                 # detener
```

A diferencia del proyecto Java, `compose.yaml` no levanta PostgreSQL: la API se conecta a la base
configurada en el `.env` (por ejemplo, Azure).

## Uso de la API

### Autenticación

Todas las rutas, salvo las públicas, requieren un token JWT en la cabecera
`Authorization: Bearer <token>`.

```http
POST /api/v1/auth/login
Content-Type: application/json

{ "email": "correo@dominio.com", "password": "tu-contraseña" }
```

```json
{ "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "tokenType": "Bearer", "expiresIn": 900 }
```

El token solo contiene el id del usuario (`sub`) y su rol. En Swagger UI, pulsa **Authorize** y pega
solo el valor de `accessToken`.

### Endpoints y permisos

| Método | Ruta | Acceso | Respuestas |
|---|---|---|---|
| GET | `/health` | Público | 200 |
| POST | `/api/v1/auth/login` | Público | 200, 400, 401 |
| POST | `/api/v1/users` | Público (registro) | 201, 400, 409 |
| GET | `/api/v1/users` | ADMIN, REVIEWER | 200 |
| GET | `/api/v1/users/{id}` | ADMIN, REVIEWER | 200, 404 |
| PUT | `/api/v1/users/{id}` | ADMIN | 200, 400, 404, 409 |
| DELETE | `/api/v1/users/{id}` | ADMIN | 204, 404 |
| GET | `/api/v1/articles` | ADMIN, REVIEWER, MEMBER | 200 |
| GET | `/api/v1/articles/{id}` | ADMIN, REVIEWER, MEMBER | 200, 404 |
| POST | `/api/v1/articles` | ADMIN | 201, 400, 409 |
| PUT | `/api/v1/articles/{id}` | ADMIN | 200, 400, 404 |
| DELETE | `/api/v1/articles/{id}` | ADMIN | 204, 404 |

Sin token, las rutas protegidas responden **401**; con un rol sin permiso, **403**. A diferencia del
proyecto Java (`/api/...`), las rutas llevan la versión: `/api/v1/...`.

### Ciclo de vida de los usuarios

1. Un usuario se registra con `POST /api/v1/users` (roles: `ADMIN`, `MEMBER`, `REVIEWER`) y queda en
   estado `PENDING`. Recibe un correo de bienvenida.
2. Mientras esté `PENDING` no puede iniciar sesión.
3. Un ADMIN lo activa con `PUT /api/v1/users/{id}` (`"status": "ACTIVE"`) y puede cambiar su rol. Si el
   cuerpo no incluye `password`, se conserva la contraseña actual.

> **Importante:** el rol lo indica el propio usuario al registrarse. **Antes de activar una cuenta, el
> ADMIN debe verificar el rol solicitado y corregirlo si no corresponde.**

Estados posibles: `PENDING`, `ACTIVE`, `INACTIVE`, `BLOCKED`. Las respuestas **nunca** incluyen la
contraseña ni su hash.

### Artículos

Ejemplo de cuerpo para `POST /api/v1/articles` (en `PUT` se envían los mismos campos sin `id`, que
viene en la URL):

```json
{
  "id": "art-001",
  "description": "Laptop 14 inches 16GB RAM",
  "provider": "Tech Supplies Inc",
  "brand": "Lenovo",
  "model": "ThinkPad E14",
  "category": "electronica",
  "store": "Main Store",
  "quantity": 5,
  "purchasePrice": 2500000.5,
  "salePrice": 3200000,
  "iva": 19
}
```

| Campo | Reglas |
|---|---|
| `id` | Obligatorio y único. |
| `description`, `provider`, `brand`, `model`, `store` | Obligatorios, mínimo 3 caracteres. |
| `category` | Una de: `electronica`, `ropa`, `calzado`, `alimentos`, `bebidas`, `hogar`, `belleza`, `deportes`, `papeleria`, `ferreteria`, `otros` (no distingue mayúsculas; se devuelve en minúsculas). |
| `quantity` | Entero mayor o igual a 0. |
| `purchasePrice`, `salePrice` | Números mayores que 0; se redondean a 2 decimales (`HALF_UP`). |
| `iva` | Número entre 0 y 100; se redondea a 2 decimales. |

Los campos desconocidos se descartan (`whitelist`). `GET /api/v1/articles` devuelve los artículos
ordenados por descripción.

### Errores

Todas las respuestas de error tienen el mismo formato:

```json
{ "status": 404, "message": "The article with id 'art-404' was not found." }
```

| Código | Cuándo |
|---|---|
| 400 | Datos inválidos (los mensajes de validación se unen con comas), categoría inexistente o JSON mal formado (`The request body is not valid JSON.`). |
| 401 | Sin token, token inválido o expirado, credenciales incorrectas o cuenta no activa. |
| 403 | El rol del usuario no tiene permiso. |
| 404 | El usuario o artículo no existe. |
| 409 | Correo de usuario o id de artículo ya registrado. |
| 500 | Error interno (`Persistence error.` o `Internal server error.`). El detalle solo va al log. |

## Correo electrónico

Al registrar y al actualizar un usuario se envía una notificación por correo **sin esperar el
resultado**: si el envío falla, la operación se completa igual y el error queda en el log. Los valores
del correo se escapan para evitar inyección de HTML.

`EMAIL_PROVIDER` decide el adaptador que se usa:

| Valor | Adaptador | Uso recomendado |
|---|---|---|
| `smtp` (por defecto) | `SmtpEmailSenderAdapter` (`nodemailer`) | Desarrollo local, por ejemplo con Gmail y una contraseña de aplicación. |
| `brevo` | `BrevoEmailSenderAdapter` (API REST por HTTPS) | Render y cualquier entorno que bloquee los puertos SMTP. |

Ambos adaptadores implementan el puerto `EmailSenderPort`, por lo que cambiar de proveedor no afecta
al dominio ni a los casos de uso.

### Configurar Brevo

1. Crea una cuenta gratuita en [brevo.com](https://www.brevo.com) (300 correos al día).
2. Verifica el remitente en *Senders, Domains & Dedicated IPs → Senders*. Ese correo será
   `SMTP_FROM_ADDRESS`.
3. Genera una **clave de API** en *SMTP & API → API Keys* (empieza por `xkeysib-`; las claves SMTP
   `xsmtpsib-` no sirven), con acceso restringido y solo el permiso *Transactional email*.
4. En *Security → Authorized IPs*, deja **desactivado** el bloqueo de IP para las claves de API
   (Render no tiene IP fijas).
5. Configura `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY` y `SMTP_FROM_ADDRESS` en el `.env` o en las
   variables del servicio.

Si Brevo rechaza un envío, el log muestra el código HTTP y su motivo; la clave nunca se escribe en el
log.

## Pruebas con Postman

La carpeta [`postman/`](postman) contiene la colección y dos entornos:

| Archivo | Uso |
|---|---|
| `articles-management-api.postman_collection.json` | Colección: health, autenticación, CRUD de artículos, permisos por rol, usuarios y limpieza (30 peticiones, 48 comprobaciones). |
| `render.postman_environment.json` | Despliegue en Render. |
| `local.postman_environment.json` | `http://localhost:3000` (local o Docker). |

1. En Postman, **Import** → selecciona los archivos de `postman/`.
2. Elige el entorno arriba a la derecha y completa `adminEmail` y `adminPassword` en **Current value**
   (no en *Initial value*, para que no se guarden al exportar).
3. Clic derecho en la colección → **Run collection** → **Run**.

El login guarda el token automáticamente y todas las peticiones lo heredan. La colección se puede
ejecutar varias veces: genera ids únicos y la carpeta *6. Cleanup* borra el artículo y el usuario
creados.

También se puede ejecutar por línea de comandos con Newman:

```bash
npx newman run postman/articles-management-api.postman_collection.json \
  -e postman/render.postman_environment.json \
  --env-var adminEmail=<correo> --env-var adminPassword=<contraseña>
```

> La colección registra y activa un usuario de prueba, lo que **envía 2 correos** a direcciones
> `@example.com`. Contra un entorno con correo real (Render con Brevo) esos correos rebotan y cuentan
> para el límite diario.

## Despliegue en Render

[`render.yaml`](render.yaml) define el servicio web (Docker, plan gratuito) y el chequeo de salud en
`/health`. Render construye la imagen con el `Dockerfile` del repositorio, por lo que no se necesita
un registro de imágenes. El despliegue automático de Render está desactivado
(`autoDeployTrigger: "off"`): los despliegues los dispara GitHub Actions solo cuando las pruebas pasan
(ver [Integración y despliegue continuo](#integración-y-despliegue-continuo)). El plan gratuito de
Render **bloquea los puertos SMTP**, por eso el despliegue usa Brevo (`EMAIL_PROVIDER=brevo`).

1. Prepara la base de datos (ver [Base de datos](#base-de-datos)).
2. En Render: **New → Blueprint** y selecciona este repositorio.
3. Completa los secretos que pide el Blueprint:

   | Variable | Valor |
   |---|---|
   | `DB_HOST`, `DB_USERNAME`, `DB_PASSWORD` | Datos de la base de datos |
   | `BREVO_API_KEY` | Clave de API de Brevo |
   | `SMTP_FROM_ADDRESS` | Remitente verificado en Brevo |

   El resto ya viene en `render.yaml`: `DB_PORT=5432`, `DB_NAME=pgarticlesdb`, `DB_SSL_MODE=require`,
   `EMAIL_PROVIDER=brevo`, `JWT_SECRET` (generado por Render, 256 bits en Base64),
   `JWT_EXPIRATION_SECONDS=900` y `NODE_OPTIONS=--max-old-space-size=384` (limita la memoria de Node
   a los 512 MB del plan gratuito). `PORT` lo asigna Render.
4. **Permite las IP de Render en la base de datos.** En Render, *Connect → Outbound* muestra los rangos
   de salida del servicio. Son los mismos para todos los servicios de una región: si el proyecto Java
   ya está desplegado en la misma región, el firewall ya los tiene. Si falta este paso, las peticiones
   que usan la base de datos responden 500 y el log muestra un error de conexión.
5. Despliega y verifica `/health` y `/swagger` en la URL asignada (`https://<servicio>.onrender.com`).

En el plan gratuito el servicio se suspende tras unos 15 minutos sin uso: la primera petición
posterior tarda entre 30 y 60 segundos.

Las credenciales nunca deben guardarse en `render.yaml` ni en el repositorio: se configuran como
variables de entorno o secretos del servicio.

## Integración y despliegue continuo

El workflow [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) de GitHub Actions tiene tres
trabajos:

| Trabajo | Cuándo se ejecuta | Qué hace |
|---|---|---|
| **Lint, build and test** | En cada `push` a cualquier rama, en cada pull request hacia `main` y a mano (*Run workflow*) | Con Node.js 24: `npm ci`, lint, verificación de tipos (incluidas las pruebas), build y pruebas con cobertura. Publica el reporte (`coverage-report`) como artefacto durante 7 días. |
| **Build the Docker image** | Si el trabajo anterior pasó | Construye la imagen, la arranca sin base de datos y comprueba que `/health` responde. |
| **Deploy to Render** | Solo en `push` a `main` y solo si los dos anteriores pasaron | Llama al *Deploy Hook* de Render para desplegar el commit. |

Así, una versión con pruebas fallidas o con un `Dockerfile` roto nunca llega a producción.

**Configuración (una sola vez):**

1. En Render: tu servicio → **Settings → Deploy Hook** → copia la URL.
2. En GitHub: el repositorio → **Settings → Secrets and variables → Actions → New repository secret**,
   con el nombre `RENDER_DEPLOY_HOOK_NESTJS_URL` y la URL como valor.

La URL del Deploy Hook permite disparar despliegues: guárdala solo como secreto. Si falta el secreto,
el trabajo de despliegue falla con un mensaje que lo indica.

## Control de versiones

- **Ramas:** una rama por capa o entrega, que se integra en cascada hacia `main`:
  `feature/domain` → `feature/application` → `feature/infrastructure` → `main`, y después
  `feature/tests`, `feature/deployment` y `feature/postman`.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/) en inglés, con la capa como
  alcance: `feat(domain): add article value objects`, `feat(infrastructure): add article REST controller with role permissions`,
  `test(application): add unit tests for application mappers and services`, `ci: add GitHub Actions pipeline and Render blueprint`.
