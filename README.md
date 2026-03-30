# 🚗 Cadastro de Carros — API RESTful

Projeto simples para aprender Node.js + Express + MongoDB com o padrão MVC.

---

## Estrutura do projeto

```
carros/
├── server.js              ← ponto de entrada, sobe o servidor
├── .env                   ← variáveis de ambiente (porta, URI do banco)
├── package.json
│
├── config/
│   └── db.js              ← conecta ao MongoDB
│
├── models/
│   ├── CarroSchema.js     ← define os campos no banco (Mongoose Schema)
│   └── Carro.js           ← classe com os métodos CRUD
│
├── controllers/
│   └── CarroController.js ← recebe a requisição e responde
│
└── routes/
    └── routes.js          ← mapeia URL + método HTTP para o controller
```

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar o .env (já está pronto, só ajustar a URI se precisar)

# 3. Subir o servidor
npm start
```

---

## Rotas disponíveis (testar no Insomnia ou Postman)

| Método | URL                        | O que faz               |
|--------|----------------------------|-------------------------|
| GET    | /carros                    | Lista todos os carros   |
| GET    | /carros/:id                | Busca pelo ID           |
| GET    | /carros/buscar/:modelo     | Busca pelo modelo       |
| POST   | /carros                    | Cadastra novo carro     |
| PUT    | /carros/:id                | Atualiza um carro       |
| DELETE | /carros/:id                | Deleta um carro         |

---

## Exemplo de body para POST /carros

```json
{
    "marca":  "Honda",
    "modelo": "Civic",
    "ano":    2022,
    "cor":    "Preto",
    "preco":  120000
}
```

---

## Fluxo de uma requisição

```
Requisição HTTP
     ↓
routes.js          → decide qual controller chamar
     ↓
CarroController.js → pega os dados da req, chama o Model
     ↓
Carro.js           → executa a query no banco
     ↓
CarroSchema.js     → estrutura dos dados no MongoDB
     ↓
Resposta JSON
```
