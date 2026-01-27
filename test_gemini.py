import os
from google import genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise RuntimeError("❌ GEMINI_API_KEY missing in environment")

# Initialize Gemini client
client = genai.Client(api_key=API_KEY)

# ------------------- List models -------------------
try:
    models = client.models.list()
    print("Available models:")
    for m in models:
        print(f"- Name: {m.name}")
        # Check if model name includes 'bison' or 'gemini' (usually text generation)
        if "bison" in m.name or "gemini" in m.name:
            print(f"  ✅ Likely supports text generation")
except Exception as e:
    print("Error listing models:", e)
