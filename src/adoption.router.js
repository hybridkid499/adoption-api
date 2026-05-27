// src/adoption.router.js

const express = require('express');
const router = express.Router();
const service = require('./adoptionService');

/**
 * @swagger
 * tags:
 *   name: Adoptions
 *   description: Endpoints para gestión de adopciones
 */

/**
 * @swagger
 * /adoptions:
 *   get:
 *     summary: Obtener todas las adopciones
 *     tags: [Adoptions]
 *     responses:
 *       200:
 *         description: Lista de adopciones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   petId:
 *                     type: string
 *                   userId:
 *                     type: string
 *                   createdAt:
 *                     type: string
 */
router.get('/', (req, res) => {
    const adoptions = service.getAll();
    res.status(200).json(adoptions);
});

/**
 * @swagger
 * /adoptions/{id}:
 *   get:
 *     summary: Obtener una adopción por ID
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la adopción
 *     responses:
 *       200:
 *         description: Adopción encontrada
 *       404:
 *         description: Adopción no encontrada
 */
router.get('/:id', (req, res) => {
    const adoption = service.getById(req.params.id);
    if (!adoption) {
        return res.status(404).json({ error: 'Adoption not found' });
    }
    res.status(200).json(adoption);
});

/**
 * @swagger
 * /adoptions:
 *   post:
 *     summary: Crear una nueva adopción
 *     tags: [Adoptions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - petId
 *               - userId
 *             properties:
 *               petId:
 *                 type: string
 *               userId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Adopción creada exitosamente
 *       400:
 *         description: Datos inválidos
 */
router.post('/', (req, res) => {
    const { petId, userId } = req.body;

    if (!petId || !userId) {
        return res.status(400).json({ error: 'petId and userId are required' });
    }

    const adoption = service.create(petId, userId);
    res.status(201).json(adoption);
});

module.exports = router;