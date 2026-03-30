// ============================================================
// models/Carro.js — Classe Model
// ============================================================
// Responsabilidade: encapsular todas as operações no banco
// relacionadas a Carro. O Controller usa essa classe,
// nunca acessa o CarroModel direto.
//
// Métodos:
//   save()           → instância → cria novo carro no banco
//   findAll()        → estático  → busca todos os carros
//   findById(id)     → estático  → busca um carro pelo ID
//   findByModelo(m)  → estático  → busca um carro pelo modelo
//   update(id,dados) → estático  → atualiza um carro
//   delete(id)       → estático  → deleta um carro
// ============================================================

import CarroModel from './CarroSchema.js';

class Carro {

    // constructor: define os campos do objeto ao criar com "new Carro(...)"
    constructor(marca, modelo, ano, cor, preco) {
        this.marca  = marca;
        this.modelo = modelo;
        this.ano    = ano;
        this.cor    = cor;
        this.preco  = preco;
    }

    // -----------------------------------------------------------
    // save() — método de instância (precisa de new Carro() antes)
    // Cria um novo documento no MongoDB
    // -----------------------------------------------------------
    async save() {
        const novoCarro = new CarroModel({
            marca:  this.marca,
            modelo: this.modelo,
            ano:    this.ano,
            cor:    this.cor,
            preco:  this.preco,
        });
        return await novoCarro.save(); // salva no banco e retorna o documento
    }

    // -----------------------------------------------------------
    // Métodos estáticos — chamados direto na classe:
    //   Carro.findAll()  ← sem precisar de new Carro()
    // -----------------------------------------------------------

    // Busca todos os carros cadastrados
    static async findAll() {
        return await CarroModel.find();
    }

    // Busca um carro pelo ID do MongoDB
    static async findById(id) {
        return await CarroModel.findById(id);
    }

    // Busca um carro pelo nome do modelo (ex: "Civic")
    static async findByModelo(modelo) {
        return await CarroModel.findOne({ modelo });
    }

    // Atualiza os dados de um carro pelo ID
    // { new: true } faz retornar o documento JÁ atualizado
    static async update(id, dados) {
        return await CarroModel.findByIdAndUpdate(id, dados, { new: true });
    }

    // Deleta um carro pelo ID
    static async delete(id) {
        return await CarroModel.findByIdAndDelete(id);
    }
}

export default Carro;
