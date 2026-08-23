# Enterprise AI Research Assistant — System Design & Architecture

## 1. Executive Summary

The **Enterprise AI Research Assistant** is a full-stack, enterprise-grade application designed to help researchers, PhD students, and corporate R&D teams manage, analyze, and synthesize large libraries of research papers. 

Instead of building a complex system all at once, the architecture is designed to evolve iteratively across 10 distinct versions. It begins as a simple metadata manager and progressively transforms into an advanced Retrieval-Augmented Generation (RAG) and Multi-Agent AI system.

## 2. Core Use Cases

- **Library Management:** Upload, organize, and search a large repository of PDF research papers.
- **Knowledge Extraction:** Automatically parse and extract plain text from complex academic PDFs.
- **Semantic Search:** Find information based on meaning and context rather than exact keyword matches using vector embeddings.
- **AI-Powered Synthesis (RAG):** Ask questions across the entire research library and receive answers with precise citations back to the source PDFs.
- **Automated Literature Reviews:** Utilize autonomous AI agents to compare methodologies and summarize findings across multiple papers.

## 3. Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** FastAPI, Python 3.10+, Pydantic v2
- **Database:** PostgreSQL 16 with `pgvector` extension
- **ORM & Migrations:** SQLAlchemy 2.0, Alembic
- **Infrastructure:** Docker & Docker Compose
- **AI / ML (Future):** Sentence-Transformers (Embeddings), LangChain/LangGraph (Orchestration), OpenAI/Anthropic (LLMs)

---

## 4. Architectural Evolution Roadmap

The system is built in stages to ensure a solid foundation before introducing complex AI/ML capabilities.

### Version 1: The Foundation (Backend Only)
- **Architecture:** Standalone FastAPI application.
- **Storage:** In-memory Python dictionary (ephemeral).
- **Features:** REST API for CRUD operations on paper metadata (`title`, `author`, `year`, `abstract`).
- **Goal:** Establish the API contract and Pydantic schemas.

### Version 2: UI & Integration
- **Architecture:** React SPA talking to FastAPI via Axios.
- **Storage:** Still in-memory dictionary.
- **Features:** Modern, dark-mode dashboard, document grid, and metadata upload forms.
- **Goal:** Provide a seamless user experience and establish the frontend-backend communication loop.

### Version 3: Persistence & Future-Proofing (Current)
- **Architecture:** Addition of PostgreSQL and SQLAlchemy.
- **Storage:** PostgreSQL `papers` table.
- **Features:** Persistent data, Alembic migrations, database session dependency injection.
- **Key Move:** Pre-installing the `pgvector` extension to prepare for future AI features without needing a separate vector database like Pinecone.

### Version 4: PDF File Storage
- **Architecture:** Local filesystem or Object Storage (e.g., AWS S3).
- **Storage:** Addition of `file_path` column to the `papers` table.
- **Features:** Acceptance of `multipart/form-data` uploads. Saving physical PDFs to disk.

### Version 5: Text Extraction
- **Architecture:** Background processing layer.
- **Storage:** Extracted plain text stored in PostgreSQL.
- **Features:** Integration with PDF parsing libraries (e.g., `PyMuPDF`) to strip out images and formatting, leaving clean text for analysis.

### Version 6: Document Chunking
- **Architecture:** Text processing pipeline.
- **Storage:** New `document_chunks` table linking back to the `papers` table.
- **Features:** Splitting long papers into overlapping segments (e.g., 512 tokens with 50-token overlap) to ensure context fits within LLM limits.

### Version 7: Vector Embeddings
- **Architecture:** Embedding generation pipeline.
- **Storage:** Addition of an `embedding` column of type `vector` to the `document_chunks` table.
- **Features:** Passing text chunks through an embedding model (e.g., `all-MiniLM-L6-v2` or OpenAI `text-embedding-3-small`) to generate dense vector representations.

### Version 8: Semantic Search
- **Architecture:** Vector similarity search.
- **Storage:** Creation of an HNSW (Hierarchical Navigable Small World) index in PostgreSQL.
- **Features:** Allowing users to search by meaning. The system embeds the search query and uses pgvector's cosine distance (`<=>`) to find the nearest neighbor chunks.

### Version 9: Retrieval-Augmented Generation (RAG)
- **Architecture:** LLM Orchestration.
- **Storage:** New tables for `research_sessions`, `messages`, and `citations`.
- **Features:** 
  1. User asks a question.
  2. System performs semantic search to find top 5 relevant chunks.
  3. System feeds the question and chunks to an LLM (e.g., GPT-4).
  4. LLM answers the question, citing the exact source chunks.

### Version 10: Multi-Agent Research Orchestration
- **Architecture:** Agentic workflows (LangGraph).
- **Features:** Deploying specialized AI agents (e.g., a "Searcher", a "Summarizer", a "Critic"). Agents collaborate autonomously to execute complex tasks like "Compare the attention mechanisms across these 5 specific papers and generate a literature review."

---

## 5. Database Schema Evolution

The database grows iteratively to support the expanding feature set.

### Phase 1: Metadata (V3-V5)
```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE papers (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(500) NOT NULL,
    author      VARCHAR(300) NOT NULL,
    year        INTEGER NOT NULL,
    abstract    TEXT,
    file_path   VARCHAR(500),         -- Added in V4
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Phase 2: Knowledge Representation (V6-V8)
```sql
CREATE TABLE document_chunks (
    id          SERIAL PRIMARY KEY,
    paper_id    INTEGER NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content     TEXT NOT NULL,
    page_number INTEGER,
    embedding   vector(384),          -- Added in V7
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Added in V8 for fast similarity search
CREATE INDEX ON document_chunks USING hnsw (embedding vector_cosine_ops);
```

### Phase 3: Conversational Memory (V9-V10)
```sql
CREATE TABLE research_sessions (
    id         SERIAL PRIMARY KEY,
    title      VARCHAR(300),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE messages (
    id         SERIAL PRIMARY KEY,
    session_id INTEGER REFERENCES research_sessions(id) ON DELETE CASCADE,
    role       VARCHAR(20) NOT NULL,  -- 'user' or 'assistant'
    content    TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE citations (
    id         SERIAL PRIMARY KEY,
    message_id INTEGER REFERENCES messages(id) ON DELETE CASCADE,
    chunk_id   INTEGER REFERENCES document_chunks(id),
    relevance  FLOAT
);
```

---

## 6. Design Philosophy

1. **Simplicity First:** Avoid over-engineering early. Start with standard relational data before adding vectors.
2. **PostgreSQL as the Single Source of Truth:** By using `pgvector`, we keep relational data (users, metadata, sessions) and vector data (embeddings) in the same database. This preserves ACID guarantees and simplifies deployment.
3. **Traceability:** In the RAG implementation, every answer must be strictly grounded in the database context, providing exact citations (Paper, Page, Chunk) to combat LLM hallucinations.
4. **Modularity:** The frontend and backend are completely decoupled, connected only by well-defined OpenAPI contracts.
