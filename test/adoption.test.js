// test/adoption.test.js

const request = require('supertest');
const app = require('../src/main');
const service = require('../src/adoptionService');

// Limpia el estado antes de cada test
beforeEach(() => {
    service.reset();
});

// ─────────────────────────────────────────
// GET /adoptions
// ─────────────────────────────────────────
describe('GET /adoptions', () => {
    test('debe retornar un array vacío cuando no hay adopciones', async () => {
        const res = await request(app).get('/adoptions');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual([]);
    });

    test('debe retornar todas las adopciones existentes', async () => {
        service.create('pet-1', 'user-1');
        service.create('pet-2', 'user-2');

        const res = await request(app).get('/adoptions');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveLength(2);
        expect(res.body[0]).toHaveProperty('petId', 'pet-1');
        expect(res.body[1]).toHaveProperty('petId', 'pet-2');
    });
});

// ─────────────────────────────────────────
// GET /adoptions/:id
// ─────────────────────────────────────────
describe('GET /adoptions/:id', () => {
    test('debe retornar una adopción existente por ID', async () => {
        const created = service.create('pet-10', 'user-10');

        const res = await request(app).get(`/adoptions/${created.id}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', created.id);
        expect(res.body).toHaveProperty('petId', 'pet-10');
        expect(res.body).toHaveProperty('userId', 'user-10');
    });

    test('debe retornar 404 si la adopción no existe', async () => {
        const res = await request(app).get('/adoptions/999');
        expect(res.statusCode).toBe(404);
        expect(res.body).toHaveProperty('error', 'Adoption not found');
    });

    test('debe retornar 404 con ID que no es número', async () => {
        const res = await request(app).get('/adoptions/abc');
        expect(res.statusCode).toBe(404);
        expect(res.body).toHaveProperty('error', 'Adoption not found');
    });
});

// ─────────────────────────────────────────
// POST /adoptions
// ─────────────────────────────────────────
describe('POST /adoptions', () => {
    test('debe crear una adopción con datos válidos', async () => {
        const res = await request(app)
            .post('/adoptions')
            .send({ petId: 'pet-5', userId: 'user-5' });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('petId', 'pet-5');
        expect(res.body).toHaveProperty('userId', 'user-5');
        expect(res.body).toHaveProperty('createdAt');
    });

    test('debe retornar 400 si falta petId', async () => {
        const res = await request(app)
            .post('/adoptions')
            .send({ userId: 'user-5' });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('error', 'petId and userId are required');
    });

    test('debe retornar 400 si falta userId', async () => {
        const res = await request(app)
            .post('/adoptions')
            .send({ petId: 'pet-5' });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('error', 'petId and userId are required');
    });

    test('debe retornar 400 si el body está vacío', async () => {
        const res = await request(app)
            .post('/adoptions')
            .send({});

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('error', 'petId and userId are required');
    });

    test('cada adopción creada debe tener un ID único e incremental', async () => {
        const res1 = await request(app)
            .post('/adoptions')
            .send({ petId: 'pet-1', userId: 'user-1' });

        const res2 = await request(app)
            .post('/adoptions')
            .send({ petId: 'pet-2', userId: 'user-2' });

        expect(res1.body.id).toBe(1);
        expect(res2.body.id).toBe(2);
    });
});