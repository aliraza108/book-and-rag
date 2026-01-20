import os
import os
import glob
from flask import Flask, request, jsonify
from dotenv import load_dotenv
import google.generativeai as genai
from flask_cors import CORS

load_dotenv()

# Configure the Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# --- In-memory data ---
documents = {}

# --- File Loading and Processing ---
def load_documents():
    """Loads all markdown files from the frontend/docs directory."""
    # Use a relative path to be portable
    docs_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'docs', '**', '*.md')
    doc_files = glob.glob(docs_path, recursive=True)
    for file_path in doc_files:
        with open(file_path, "r", encoding="utf-8") as f:
            documents[file_path] = f.read()
    print("Documents loaded.")

def find_most_relevant_document(query):
    """Finds the most relevant document based on simple keyword matching."""
    query_words = set(query.lower().split())
    best_doc = None
    max_matches = 0
    for doc_path, content in documents.items():
        content_words = set(content.lower().split())
        matches = len(query_words.intersection(content_words))
        if matches > max_matches:
            max_matches = matches
            best_doc = content
    return best_doc

# --- API Route ---
@app.route("/api/chat", methods=["POST"])
def chat():
    """Handles chat requests."""
    app.logger.info(f"Received request: {request.json}")
    if not request.is_json:
        return jsonify({"error": "Request must be JSON"}), 400

    data = request.get_json()
    user_question = data.get("question")

    if not user_question:
        return jsonify({"error": "Missing 'question' in request body"}), 400

    # RAG: Find the most relevant document
    relevant_document = find_most_relevant_document(user_question)

    # Build the prompt
    prompt = f"""
    Answer the question as detailed as possible from the provided context.
    If the answer is not in the provided context, just say, "answer is not available in the context".
    Do not provide a wrong answer.

    Context:
    {relevant_document}

    Question:
    {user_question}

    Answer:
    """

    # Call the Gemini API
    try:
        model = genai.GenerativeModel('gemini-pro-latest')
        response = model.generate_content(prompt)
        app.logger.info(f"Gemini response: {response.text}")

        return jsonify({"response": response.text})

    except Exception as e:
        app.logger.error(f"Error calling Gemini API: {e}")
        return jsonify({"error": str(e)}), 500

# --- Initialization ---
with app.app_context():
    load_documents()

if __name__ == "__main__":
    app.run(debug=True, port=5001)