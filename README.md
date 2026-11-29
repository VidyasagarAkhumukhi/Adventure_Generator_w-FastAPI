# Interactive Choose-Your-Own-Adventure Generator

A full-stack web application that generates and plays branching **Choose-Your-Own-Adventure** stories from any theme prompt using **FastAPI**, **React**, **SQLite**, and **Google Gemini** (`gemini-3.5-flash-lite`).

## Features

- **AI-Generated Branching Stories:** Generates multi-path narratives with choices, dead ends, and winning endings using LangChain and Pydantic structured output parsing.
- **Asynchronous Job Queue:** Offloads LLM generation to background tasks and polls job status (`processing` → `completed`) without blocking the UI.
- **Persistent Story Trees:** Stores generated stories, node graphs, and job states in a relational SQLite database via SQLAlchemy.
- **Interactive Reader & Shareable Links:** Play through decision trees, restart runs, or share direct story URLs powered by React Router.
- **Editorial Paperback UI:** Custom literary-inspired interface with clickable prompt suggestions and responsive reading typography.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Python 3.12+, FastAPI, Uvicorn, SQLAlchemy, SQLite, Pydantic Settings, `uv` |
| **AI & Orchestration** | Google Gemini (`gemini-3.5-flash-lite`), LangChain (`langchain-google-genai`, `langchain-core`) |
| **Frontend** | React, Vite, React Router, Axios, CSS3 |

## Project Structure

```text
Adventure_Generator_w-FastAPI/
├── backend/
│   ├── core/
│   │   ├── config.py           # Environment & Pydantic application settings
│   │   ├── models.py           # Pydantic schemas for structured Gemini output
│   │   ├── prompts.py          # System prompts for story tree generation
│   │   └── story_generator.py  # LangChain + Gemini story builder & DB persistence
│   ├── models/
│   │   └── story.py            # SQLAlchemy models (Story, StoryNode, StoryJob)
│   ├── routers/                # FastAPI route handlers for stories and jobs
│   ├── main.py                 # FastAPI entrypoint and CORS middleware
│   ├── pyproject.toml          # Python dependencies managed by uv
│   └── .env                    # Backend secrets (git-ignored)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoadingStatus.jsx
│   │   │   ├── StoryGame.jsx
│   │   │   ├── StoryGenerator.jsx
│   │   │   ├── StoryLoader.jsx
│   │   │   └── ThemeInput.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── util.js
│   ├── vite.config.js          # Vite dev server and /api proxy configuration
│   ├── package.json
│   └── .env                    # Frontend environment flags (git-ignored)
└── README.md
```

## Prerequisites

- **Python 3.12+** and **[uv](https://docs.astral.sh/uv/)**
- **Node.js 18+** and **npm**
- A **Google Gemini API Key**

## Local Setup

### 1. Clone the Repository

```bash
git clone [https://github.com/VidyasagarAkhumukhi/Adventure_Generator_w-FastAPI.git](https://github.com/VidyasagarAkhumukhi/Adventure_Generator_w-FastAPI.git)
cd Adventure_Generator_w-FastAPI
```

### 2. Backend Setup (FastAPI)

Navigate to the `backend` directory, install dependencies, and configure your environment variables:

```bash
cd backend
uv sync
```

Create a `backend/.env` file:

```env
GOOGLE_API_KEY=your_gemini_api_key_here
DATABASE_URL=sqlite:///./database.db
API_PREFIX=/api
DEBUG=True
ALLOWED_ORIGINS=http://localhost:5173
```

Start the FastAPI server:

```bash
uv run main.py
```

The API runs on `http://localhost:8000` (interactive Swagger docs available at `http://localhost:8000/docs`).

### 3. Frontend Setup (React + Vite)

In a separate terminal, navigate to the `frontend` directory and install packages:

```bash
cd frontend
npm install
```

Create a `frontend/.env` file to enable the Vite development proxy to FastAPI:

```env
VITE_DEBUG=true
```

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser to generate and play stories.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/stories/create` | Starts a background job to generate a story for a given `theme` and returns a `job_id`. |
| `GET` | `/api/jobs/{job_id}` | Checks generation status (`processing`, `completed`, `failed`) and returns `story_id` on completion. |
| `GET` | `/api/stories/{story_id}/complete` | Retrieves the full story metadata and branching node tree for gameplay. |
