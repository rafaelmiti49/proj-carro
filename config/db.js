// ============================================================
// config/db.js — Conexão com o banco de dados MongoDB
// ============================================================
// Responsabilidade: conectar ao MongoDB usando Mongoose.
// É chamado uma vez no server.js quando o app sobe.
// ============================================================

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // carrega as variáveis do arquivo .env

class Database {

    // Método estático: chamado direto na classe, sem precisar de new Database()
    static async connect() {
        try {
            // Pega a URI do .env e conecta
            const uri = process.env.MONGODB_URI;
            await mongoose.connect(uri);
            console.log('✅ MongoDB conectado com sucesso!');
        } catch (error) {
            console.error('❌ Erro ao conectar o MongoDB:', error.message);
            process.exit(1); // Encerra o app se não conseguir conectar
        }
    }
}

export default Database;
