// ============================================================
// routes/routes.js — Rotas da API
// ============================================================
// Responsabilidade: mapear cada URL + método HTTP para o
// método correto do Controller.
//
// Padrão REST:
//   GET    /carros          → listar todos
//   GET    /carros/:id      → buscar um pelo ID
//   GET    /carros/buscar/:modelo → buscar pelo modelo
//   POST   /carros          → criar novo
//   PUT    /carros/:id      → atualizar
//   DELETE /carros/:id      → deletar
// ============================================================

import express from 'express';
import CarroController from '../controllers/CarroController.js';

const router = express.Router();

// Listar todos os carros
router.get('/carros', CarroController.getAllCarros);

// Buscar carro pelo modelo (deve vir ANTES de /:id para não conflitar)
router.get('/carros/buscar/:modelo', CarroController.getCarroByModelo);

// Buscar carro pelo ID
router.get('/carros/:id', CarroController.getCarroById);

// Criar novo carro
router.post('/carros', CarroController.createCarro);

// Atualizar carro pelo ID
router.put('/carros/:id', CarroController.updateCarro);

// Deletar carro pelo ID
router.delete('/carros/:id', CarroController.deleteCarro);

export default router;
