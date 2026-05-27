// src/main.js

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger');
const adoptionRouter = require('./adoption.router');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/adoptions', adoptionRouter);

// Health check
app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Adoption API running' });
});

// Solo levanta el servidor si no estamos en modo test
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
}

module.exports = app;