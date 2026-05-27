// swagger.js

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Adoption API',
            version: '1.0.0',
            description: 'API de adopciones de mascotas - Backend 3 Coderhouse',
        },
        servers: [
            {
                url: 'http://localhost:8080',
                description: 'Servidor local',
            },
        ],
    },
    apis: ['./src/adoption.router.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;