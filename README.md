# Adoption API 🐾

API REST de adopciones de mascotas desarrollada con Node.js y Express.  
Entregable Final — Backend 3 Coderhouse.

## Imagen Docker

```bash
docker pull hybridkid499/adoption-api:1.0.0
```

🔗 [Ver en DockerHub](https://hub.docker.com/r/hybridkid499/adoption-api)

---

## Estructura del proyecto
adoption-api/
├── src/
│   ├── main.js              # Entry point, configuración del servidor
│   ├── adoption.router.js   # Endpoints de adopciones + documentación Swagger
│   └── adoptionService.js   # Capa de datos en memoria
├── test/
│   └── adoption.test.js     # Tests funcionales con Jest + Supertest
├── swagger.js               # Configuración de swagger-jsdoc
├── Dockerfile               # Imagen optimizada multistage con node:18-alpine
├── .env.example             # Variables de entorno disponibles
├── package.json
└── README.md

---

## Endpoints

| Método | Ruta             | Descripción                  |
|--------|------------------|------------------------------|
| GET    | /adoptions       | Listar todas las adopciones  |
| POST   | /adoptions       | Crear una nueva adopción     |
| GET    | /adoptions/:id   | Obtener una adopción por ID  |

Documentación interactiva disponible en `http://localhost:8080/api-docs` al levantar el servidor.

---

## Ejecutar con Docker

### 1. Pulls de la imagen
```bash
docker pull hybridkid499/adoption-api:1.0.0
```

### 2. Correr el contenedor
```bash
docker run -p 8080:8080 hybridkid499/adoption-api:1.0.0
```

### 3. Verificar que funciona
Abrí el navegador en `http://localhost:8080/api-docs`

---

## Construir la imagen localmente

```bash
# Clonar el repositorio
git clone <URL_DEL_REPO>
cd adoption-api

# Instalar dependencias
npm install

# Construir la imagen
docker build -t adoption-api:1.0.0 .

# Correr el contenedor
docker run -p 8080:8080 adoption-api:1.0.0
```

---

## Correr los tests

```bash
npm test
```

Output esperado: **10 tests pasando** cubriendo los 3 endpoints con casos de éxito, error y borde.

---

## Stack técnico

- **Runtime:** Node.js 18
- **Framework:** Express 4
- **Tests:** Jest 29 + Supertest
- **Documentación:** swagger-jsdoc + swagger-ui-express
- **Contenedor:** Docker con node:18-alpine (multistage build)