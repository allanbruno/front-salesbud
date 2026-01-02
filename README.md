# SalesBud Frontend

Frontend React para qualificação inteligente de leads baseada em IA.

## 🚀 Tecnologias

- **React 18** - Biblioteca para interfaces de usuário
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework de CSS utilitário
- **Axios** - Cliente HTTP para requisições à API

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── LeadForm.tsx      # Formulário de cadastro de leads
│   └── LeadResult.tsx    # Exibição dos resultados da classificação
├── services/
│   └── api.ts           # Configuração da API e endpoints
├── types/
│   └── lead.types.ts    # Definições de tipos TypeScript
├── App.tsx              # Componente principal da aplicação
├── main.tsx             # Ponto de entrada da aplicação
└── vite-env.d.ts        # Tipos para variáveis de ambiente Vite
```

## 🛠 Configuração e Instalação

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edite o arquivo `.env.local` e configure a URL da API:
   ```env
   VITE_API_BASE_URL=http://localhost:3000
   ```

3. **Iniciar em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```
   
   A aplicação estará disponível em `http://localhost:5173`

4. **Build para produção:**
   ```bash
   npm run build
   ```

## 🎯 Funcionalidades

### Formulário de Lead
- **Nome**: Campo obrigatório para o nome completo
- **Empresa**: Campo obrigatório para o nome da empresa
- **Cargo**: Campo obrigatório para o cargo do lead
- **Mensagem**: Campo obrigatório para descrição da necessidade

### Classificação
A API retorna:
- **Score**: Pontuação de 0 a 100
- **Classificação**: Quente, Morno ou Frio
- **Motivo**: Explicação detalhada da classificação

### Estados da UI
- **Loading**: Indicador visual durante o processamento
- **Erro**: Mensagens de erro amigáveis
- **Sucesso**: Exibição clara dos resultados

## 📡 Integração com API

### Endpoint
```
POST /leads/classify
```

### Payload
```json
{
  "name": "string",
  "company": "string", 
  "role": "string",
  "message": "string"
}
```

### Resposta
```json
{
  "data": {
    "score": number,
    "classification": "Quente" | "Morno" | "Frio",
    "reason": "string"
  },
  "success": boolean,
  "message": "string"
}
```

## 🎨 Interface

- Design responsivo com Tailwind CSS
- Interface limpa e funcional
- Feedback visual para interações
- Estados de loading e erro

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza build de produção
- `npm run lint` - Executa linting do código

## 📝 Tipos TypeScript

O projeto utiliza tipagem estrita com as seguintes interfaces:

- `LeadInput` - Dados do formulário de entrada
- `LeadClassificationResult` - Resultado da classificação
- `ApiResponse<T>` - Estrutura padrão de resposta da API

## 📌 Considerações Finais e Contexto do Protótipo

Este projeto foi desenvolvido voltada ao contexto de vendas e pré-vendas, com o objetivo de demonstrar como uma abordagem baseada em Inteligência Artificial (LLMs) pode apoiar a qualificação e priorização de leads.

No cenário real, as mensagens analisadas por este sistema seriam originadas de canais como WhatsApp, e-mail, formulários ou CRM, enviadas por clientes finais interessados em um produto ou serviço.
Como este é um protótipo independente de integrações externas, o usuário do sistema (cliente interno) insere manualmente essas mensagens, simulando comunicações reais recebidas no dia a dia comercial.

A análise gerada pela IA — como identificação de intenção, nível de interesse e sugestões de follow-up — é exibida exclusivamente ao usuário interno, servindo como apoio à tomada de decisão comercial. Em nenhum momento o sistema responde diretamente ao cliente final.