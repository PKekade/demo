🚀 Project Overview

TalentLens AI is an Agentic AI Hiring Assistant designed for small teams and solopreneurs to automate the candidate evaluation process. The system allows users to upload job descriptions and candidate resumes (PDF/Text), automatically analyzes alignment, identifies knowledge gaps, flags inconsistencies, and generates targeted interview questions.

Key Benefits:

Saves hours of manual resume screening

Ensures consistent and transparent scoring

Detects keyword-stuffing or irrelevant formatting tricks

Provides actionable interview questions

🛠 Features

Job Description Input – Text input from hiring manager

Resume Upload – Supports PDF and Text files

Candidate Scoring – AI evaluates job alignment and provides a score (0–100)

Knowledge Gap Identification – Highlights missing or unclear skills

Interview Questions Generator – Produces targeted questions for deeper evaluation

JSON Output – Structured and parseable results for integration

🏗 Architecture

System Overview:

[Frontend (React/TSX)]
          |
          v
[FastAPI Backend] -- receives job/resume input -->
          |
          v
[Agentic Layer (Scrutinizer -> Critic -> Strategist)]
          |
          v
[LLM (Google GenAI SDK)]
          |
          v
[JSON Output]


Agent Workflow:

Scrutinizer: Parses resumes for skills, education, projects

Critic: Evaluates alignment with job description, flags inconsistencies

Strategist: Generates interview questions and justifies candidate scoring

Scoring Methodology:

Skills match: 50%

Relevant experience: 30%

Education/Certifications: 10%

Resume clarity: 10%

🗂 Project Structure
talentlens-ai/
│
├── components/            # Frontend UI components
├── services/              # API / LLM service layers
│   ├── apiService.ts
│   └── geminiService.ts
├── .env                   # Environment variables (API Key)
├── main.py                # FastAPI backend entry point
├── main.tsx               # Frontend root file
├── App.tsx                # Frontend main component
├── index.tsx              # Frontend entry point
├── index.html             # Frontend HTML template
├── metadata.json
├── package.json           # Node.js frontend dependencies
├── package-lock.json
├── requirements.txt       # Python dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite frontend config
├── README.md              # Project documentation
└── test_gemini.py         # Sample LLM test script

⚡ Quick Start (Local Implementation)
1. Backend Setup

Create .env in the project root:

API_KEY=your_actual_key_here


Activate Python virtual environment:

python -m venv .venv
source .venv/bin/activate   # Linux/Mac
.venv\Scripts\activate      # Windows


Install dependencies:

pip install -r requirements.txt


Run the FastAPI server:

python main.py


API docs: http://127.0.0.1:8000/docs

2. Frontend Setup

Install Node.js dependencies:

npm install


Start frontend:

npm run dev


Access frontend: http://localhost:5173

Fill Job Description and upload resumes. Results appear on the dashboard.

📄 Sample Test Case

Job Description: Python Developer – Backend APIs, Django, Cloud, SQL
Candidate Resumes:

resume_1.pdf – strong backend experience, minor cloud gaps

resume_2.txt – moderate backend experience, strong cloud skills

Sample JSON Output:

{
  "candidate_name": "John Doe",
  "score": 87,
  "reasoning": "Strong backend experience, minor gaps in cloud experience",
  "knowledge_gaps": ["AWS", "Docker"],
  "interview_questions": [
    "Explain your experience with AWS.",
    "Describe a backend API project you implemented."
  ]
}

📌 Assumptions & Notes

No database required; in-memory storage used

Frontend focuses on functionality, not UI perfection

LLM output is assumed reliable; JSON parsing ensures consistency

Scoring schema prevents keyword-stuffing manipulation

📸 Demo / Screenshots

(Optional) Include screenshots of:

Job description input

Resume upload

JSON analysis output
