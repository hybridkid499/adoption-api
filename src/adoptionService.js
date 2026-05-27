// src/adoptionService.js

let adoptions = [];
let nextId = 1;

const getAll = () => adoptions;

const getById = (id) => {
    return adoptions.find(a => a.id === parseInt(id));
};

const create = (petId, userId) => {
    const adoption = {
        id: nextId++,
        petId,
        userId,
        createdAt: new Date().toISOString()
    };
    adoptions.push(adoption);
    return adoption;
};

const reset = () => {
    adoptions = [];
    nextId = 1;
};

module.exports = { getAll, getById, create, reset };