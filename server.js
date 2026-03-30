// ============================================================
// server.js — Ponto de entrada da aplicação
// ============================================================
// Responsabilidade: criar o app Express, registrar middlewares,
// conectar ao banco e subir o servidor.
//
// Fluxo ao rodar "node server.js":
//   1. Carrega variáveis do .env
//   2. Cria o app Express
//   3. Registra middlewares (parsers de JSON e URL)
//   4. Conecta ao MongoDB
//   5. Registra as rotas
//   6. Sobe o servidor na porta definida no .env
// ============================================================

import express from 'express';
import dotenv from 'dotenv';
import Database from './config/db.js';
import router from './routes/routes.js';

// 1. Carrega as variáveis do arquivo .env
dotenv.config();

// 2. Cria o app Express
const app  = express();
const port = process.env.PORT || 3000;

// 3. Middlewares — processam a requisição antes de chegar nas rotas
app.use(express.json());                        // permite receber JSON no body
app.use(express.urlencoded({ extended: true })); // permite receber form-data no body

// 4. Conecta ao MongoDB
Database.connect();

// 5. Registra as rotas
app.use(router);

// 6. Sobe o servidor
app.listen(port, () => {
    console.log(`🚗 Servidor rodando em http://localhost:${port}`);
});
