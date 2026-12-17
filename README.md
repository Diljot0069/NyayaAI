# ⚖️ NyayaAI – AI-Powered Legal Assistance Platform

NyayaAI is an AI-powered legal assistance platform designed to make legal information more accessible and easier to understand. It combines modern web technologies, Natural Language Processing (NLP), information retrieval, and locally hosted Large Language Models (LLMs) to help users explore legal information and interact with legal knowledge.

The platform aims to simplify access to legal information through an intuitive interface and AI-assisted legal question answering.

## &#x20;Features

- **AI-Powered Legal Chat:** Ask legal questions in natural language and receive context-aware responses.
- **Legal Information Retrieval:** Retrieve relevant legal information from a structured collection of Supreme Court judgments.
- **Document Management:** Upload and manage legal documents through the application interface.
- **Legal Document Analysis:** Document analysis interface with demo functionality.
- **Authentication:** User authentication and account management using Supabase.
- **Modern Dashboard:** Organized dashboard for accessing legal tools and application features.
- **Local AI Processing:** Uses Ollama to run language models locally, reducing dependency on paid external AI APIs.
- **Search and Retrieval:** Uses SQLite FTS5 for efficient full-text retrieval of relevant legal information.

## &#x20;Tech Stack

| Category          | Technologies                |
| ----------------- | --------------------------- |
| Frontend          | React, TypeScript, Vite     |
| Styling           | CSS, Tailwind CSS           |
| Backend           | Python, FastAPI             |
| Database          | SQLite, Supabase            |
| Search Engine     | SQLite FTS5                 |
| AI / LLM          | Ollama, Qwen 2.5 7B         |
| NLP               | Natural Language Processing |
| Authentication    | Supabase Auth               |
| API Communication | REST API                    |
| Version Control   | Git, GitHub                 |

## System Architecture

NyayaAI follows a frontend-backend architecture.

### 1. Frontend Layer

The frontend is built using React and TypeScript. It provides the user interface for authentication, dashboard navigation, legal chat, document management, and insights.

### 2. Backend Layer

The backend is developed using FastAPI. It handles incoming requests, legal question processing, retrieval operations, and communication with the locally hosted language model.

### 3. Retrieval Layer

SQLite FTS5 is used to search the legal knowledge base and retrieve relevant sections of legal judgments based on user queries.

### 4. AI Processing Layer

Ollama runs the Qwen 2.5 7B language model locally. The retrieved legal context is used to support AI-generated responses.

### 5. Authentication Layer

Supabase provides authentication and database integration for the application.

## How It Works

The legal question-answering workflow follows these steps:

1. The user submits a legal question through the React frontend.
2. The frontend sends the request to the FastAPI backend.
3. The backend searches the legal knowledge base using SQLite FTS5.
4. Relevant legal passages are retrieved.
5. The retrieved context is passed to the locally running Qwen 2.5 7B model through Ollama.
6. The model generates a context-aware response.
7. The response is returned to the frontend and displayed to the user.

## AI and Legal Knowledge Base

NyayaAI uses a Retrieval-Augmented Generation (RAG) approach for legal question answering.

The system combines:

- **Retrieval:** SQLite FTS5 searches relevant legal information.
- **Context Building:** Relevant retrieved passages are prepared as context.
- **Generation:** Qwen 2.5 7B generates a response using the supplied context.
- **Local Inference:** Ollama handles local model execution.

This approach helps ground generated responses in retrieved legal information rather than relying exclusively on the language model's pretrained knowledge.

## 📂 Project Structure

```text
NyayaAI/
│
├── backend/
│   ├── main.py
│   ├── data/
│   └── ...
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── ...
│
├── supabase/
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## &#x20;Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- Python 3.10+
- Git
- Ollama
- Supabase project credentials

### 1. Clone the Repository

```bash
git clone https://github.com/Diljot0069/NyayaAI.git
cd NyayaAI
```

### 2. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_PYTHON_API_URL=http://localhost:8000
```

Replace the placeholder values with your own Supabase project configuration.

### 3. Install Frontend Dependencies

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

### 4. Configure the Python Backend

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

The backend will be available at:

`http://127.0.0.1:8000`

FastAPI interactive API documentation:

`http://127.0.0.1:8000/docs`

### 5. Configure Ollama

Install Ollama and download the Qwen 2.5 7B model:

```bash
ollama pull qwen2.5:7b
```

Start Ollama:

```bash
ollama serve
```

Ollama normally exposes its local API at:

`http://127.0.0.1:11434`

Make sure the model is available before using AI-powered legal question answering.

## &#x20;API Endpoints

| Method | Endpoint         | Description                                                 |
| ------ | ---------------- | ----------------------------------------------------------- |
| GET    | `/health`        | Check backend health                                        |
| POST   | `/api/legal/ask` | Submit a legal question and receive an AI-assisted response |

Interactive API documentation is available through FastAPI Swagger UI at `/docs`.

## &#x20;Security

- Actual environment files containing credentials are excluded from Git tracking.
- `.env.example` contains placeholder configuration values.
- Supabase Row Level Security should be configured appropriately.
- Secret keys and service-role credentials must never be exposed in frontend code.
- Local AI inference reduces the need to send prompts to external paid AI APIs.

## &#x20;Current Limitations

- Legal document analysis is currently represented by demo functionality.
- AI-generated responses should be verified against authoritative legal sources.
- Local model inference requires sufficient system resources.
- The application is intended for legal information assistance, not as a replacement for qualified legal advice.

## &#x20;Future Enhancements

- Advanced legal document analysis and summarization.
- OCR-based extraction from scanned legal documents.
- Improved semantic search and vector-based retrieval.
- Multilingual legal assistance.
- Legal citation extraction and verification.
- Improved response explainability and source references.
- Production deployment with scalable AI inference.

## &#x20;Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

## &#x20;Disclaimer

NyayaAI is an educational and informational technology project. It does not provide professional legal advice. Users should consult qualified legal professionals for specific legal matters.

---

**Developed by Diljot Singh**

GitHub: [@Diljot0069](https://github.com/Diljot0069)

