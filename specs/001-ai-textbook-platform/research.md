# Research & Decisions for AI Textbook Platform

This document records the technical decisions made during the planning phase.

## 1. Backend Language and Framework

*   **Decision**: Python 3.11 with FastAPI.
*   **Rationale**: Python is the de-facto standard for AI/ML development, with extensive libraries and community support. FastAPI is a modern, high-performance web framework for building APIs with Python, offering automatic interactive documentation, which aligns with our "Documentation-First" principle.
*   **Alternatives Considered**: Node.js with Express was considered, but Python's ecosystem for AI and data science is more mature.

## 2. Frontend Framework

*   **Decision**: Docusaurus with React.
*   **Rationale**: Docusaurus is a static site generator optimized for building documentation websites, which is the core of this project. It is built on React, allowing for rich, interactive components. This choice directly supports the project's goal of being a content-heavy platform.
*   **Alternatives Considered**: A standard React/Vite setup was considered, but Docusaurus provides a better out-of-the-box experience for documentation-centric projects.

## 3. Database Selection

*   **Decision**: PostgreSQL for relational data and Qdrant for vector search.
*   **Rationale**:
    *   **PostgreSQL**: A powerful, open-source object-relational database system with a strong reputation for reliability and a rich feature set. It will store user data, personalization profiles, etc.
    *   **Qdrant**: A high-performance vector similarity search engine. It is essential for the Retrieval-Augmented Generation (RAG) functionality of the chatbot, enabling efficient search over the textbook's content embeddings.
*   **Alternatives Considered**: MySQL was an alternative for relational data, but PostgreSQL is often favored for complex queries. For vector search, other databases like Pinecone or Weaviate were considered, but Qdrant offers a robust open-source solution that can be self-hosted if needed.
