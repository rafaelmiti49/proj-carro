// ============================================================
// controllers/CarroController.js — Controller
// ============================================================
// Responsabilidade: receber a requisição HTTP, chamar o Model,
// e devolver a resposta (JSON) para quem chamou a API.
//
// O Controller NUNCA acessa o banco direto — sempre usa o Model.
// Cada método corresponde a uma rota definida no routes.js.
// ============================================================

import Carro from '../models/Carro.js';

class CarroController {

    // -----------------------------------------------------------
    // GET /carros
    // Retorna todos os carros cadastrados
    // -----------------------------------------------------------
    static async getAllCarros(req, res) {
        try {
            const carros = await Carro.findAll();
            res.json(carros); // status 200 por padrão
        } catch (error) {
            console.error('Erro ao buscar carros:', error);
            res.status(500).json({ message: 'Erro interno ao buscar carros' });
        }
    }

    // -----------------------------------------------------------
    // GET /carros/:id
    // Retorna um carro pelo ID (vem na URL: /carros/abc123)
    // -----------------------------------------------------------
    static async getCarroById(req, res) {
        try {
            const { id } = req.params; // pega o :id da URL

            const carro = await Carro.findById(id);

            // Se não encontrou, retorna 404
            if (!carro) return res.status(404).json({ message: 'Carro não encontrado' });

            res.json(carro);
        } catch (error) {
            console.error('Erro ao buscar carro:', error);
            res.status(500).json({ message: 'Erro interno ao buscar carro' });
        }
    }

    // -----------------------------------------------------------
    // GET /carros/buscar/:modelo
    // Busca um carro pelo modelo (vem na URL: /carros/buscar/Civic)
    // -----------------------------------------------------------
    static async getCarroByModelo(req, res) {
        try {
            const { modelo } = req.params;

            const carro = await Carro.findByModelo(modelo);

            if (!carro) return res.status(404).json({ message: 'Carro não encontrado' });

            res.json(carro);
        } catch (error) {
            console.error('Erro ao buscar carro:', error);
            res.status(500).json({ message: 'Erro interno' });
        }
    }

    // -----------------------------------------------------------
    // POST /carros
    // Cria um novo carro (dados vêm no body da requisição)
    // -----------------------------------------------------------
    static async createCarro(req, res) {
        try {
            // Desestrutura os campos enviados no body (JSON)
            const { marca, modelo, ano, cor, preco } = req.body;

            // Verifica se já existe um carro com esse modelo
            const carroExistente = await Carro.findByModelo(modelo);
            if (carroExistente) {
                return res.status(400).json({ message: 'Já existe um carro com esse modelo' });
            }

            // Cria a instância da classe e salva no banco
            const novoCarro = new Carro(marca, modelo, ano, cor, preco);
            await novoCarro.save();

            res.status(201).json(novoCarro); // 201 = Created
        } catch (error) {
            console.error('Erro ao cadastrar carro:', error);
            res.status(500).json({ message: 'Erro interno ao cadastrar carro' });
        }
    }

    // -----------------------------------------------------------
    // PUT /carros/:id
    // Atualiza os dados de um carro pelo ID
    // -----------------------------------------------------------
    static async updateCarro(req, res) {
        try {
            const { id } = req.params;

            // Verifica se o carro existe antes de tentar atualizar
            const carroExistente = await Carro.findById(id);
            if (!carroExistente) {
                return res.status(404).json({ message: 'Carro não encontrado' });
            }

            // req.body tem só os campos que o usuário quer alterar
            const carroAtualizado = await Carro.update(id, req.body);

            res.json(carroAtualizado);
        } catch (error) {
            console.error('Erro ao atualizar carro:', error);
            res.status(500).json({ message: 'Erro interno ao atualizar carro' });
        }
    }

    // -----------------------------------------------------------
    // DELETE /carros/:id
    // Deleta um carro pelo ID
    // -----------------------------------------------------------
    static async deleteCarro(req, res) {
        try {
            const { id } = req.params;

            const carroExistente = await Carro.findById(id);
            if (!carroExistente) {
                return res.status(404).json({ message: 'Carro não encontrado' });
            }

            await Carro.delete(id);

            res.json({ message: 'Carro deletado com sucesso' });
        } catch (error) {
            console.error('Erro ao deletar carro:', error);
            res.status(500).json({ message: 'Erro interno ao deletar carro' });
        }
    }
}

export default CarroController;
