// ============================================================
// models/CarroSchema.js — Schema do Mongoose
// ============================================================
// Responsabilidade: definir a "forma" dos dados no MongoDB.
// É aqui que dizemos quais campos existem, seus tipos e regras.
// ============================================================

import mongoose from 'mongoose';

// mongoose.Schema define a estrutura de um documento no banco
const CarroSchema = new mongoose.Schema(
    {
        marca:    { type: String, required: true  },  // obrigatório
        modelo:   { type: String, required: true  },  // obrigatório
        ano:      { type: Number, required: true  },  // obrigatório
        cor:      { type: String, required: false },  // opcional
        preco:    { type: Number, required: false },  // opcional
    },
    {
        timestamps: true  // cria createdAt e updatedAt automaticamente
    }
);

// Cria o Model a partir do Schema — é pelo Model que fazemos as queries
const CarroModel = mongoose.model('Carro', CarroSchema);

export default CarroModel;
