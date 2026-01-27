import os
import json
import re
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai
import fitz  # PyMuPDF

# ------------------- Load Environment -------------------
load_dotenv()

API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise RuntimeError("❌ API_KEY missing in environment")

# ------------------- Gemini Client Setup -------------------
client = genai.Client(api_key=API_KEY)
MODEL_NAME = "models/gemini-flash-latest"

print(f"✅ Gemini model ready: {MODEL_NAME}")

# ------------------- FastAPI App Setup -------------------
app = FastAPI(title="TalentLens AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------- Helper Functions -------------------
def extract_json_from_text(raw_text: str):
    """Safely extract JSON from Gemini output."""
    try:
        return json.loads(raw_text)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", raw_text)
        if not match:
            raise ValueError("No JSON found in Gemini response")
        return json.loads(match.group())


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract text from PDF using PyMuPDF."""
    text = ""
    pdf = fitz.open(stream=file_bytes, filetype="pdf")
    for page in pdf:
        text += page.get_text()
    return text


# ------------------- API Route -------------------
@app.post("/evaluate")
async def evaluate_resume(
    jd_title: str = Form(...),
    jd_content: str = Form(...),
    resume: UploadFile = File(...)
):
    # ---------- Resume Processing ----------
    try:
        file_bytes = await resume.read()
        filename = resume.filename.lower()

        if filename.endswith(".pdf"):
            resume_text = extract_text_from_pdf(file_bytes)
        elif filename.endswith(".txt"):
            resume_text = file_bytes.decode("utf-8", errors="ignore")
        else:
            raise HTTPException(
                status_code=400,
                detail="Only PDF or TXT resume files are supported"
            )

        resume_text = resume_text.strip()

        if not resume_text:
            raise HTTPException(
                status_code=400,
                detail="Resume text could not be extracted"
            )

        # Token safety
        resume_text = resume_text[:2000]

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid resume file: {str(e)}"
        )

    # ---------- Gemini Prompt ----------
    prompt = f"""
You are an AI hiring panel evaluating a candidate.

ROLE:
{jd_title}

JOB DESCRIPTION:
{jd_content}

CANDIDATE RESUME:
{resume_text}

Return ONLY valid JSON in this exact structure:

{{
  "candidateName": "string",
  "overallScore": number,
  "alignmentReasoning": "string",

  "agentReasoningLog": {{
    "scrutinizerNotes": "string",
    "criticNotes": "string",
    "strategistNotes": "string"
  }},

  "keyStrengths": ["string"],

  "gapsAndInconsistencies": [
    {{
      "point": "string",
      "impact": "string"
    }}
  ],

  "candidateInterviewQuestions": {{
    "technical": [
      {{
        "question": "string",
        "whyAsked": "string"
      }}
    ],
    "behavioral": [
      {{
        "question": "string",
        "whyAsked": "string"
      }}
    ],
    "systemDesign": [
      {{
        "question": "string",
        "whyAsked": "string"
      }}
    ]
  }},

  "scoringBreakdown": {{
    "technicalSkills": number,
    "experienceDepth": number,
    "culturalFitPotential": number
  }}
}}
"""

    # ---------- Gemini Call ----------
    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )

        raw_text = response.text.strip()
        print("🧠 RAW GEMINI RESPONSE:\n", raw_text)

        return extract_json_from_text(raw_text)

    except Exception as e:
        print("🔥 AI ERROR:", repr(e))
        raise HTTPException(
            status_code=500,
            detail=f"AI processing failed: {str(e)}"
        )


# ------------------- Run Server -------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
 