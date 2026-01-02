from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer, util

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = SentenceTransformer("all-MiniLM-L6-v2")

document = """
Artificial intelligence (AI) is intelligence demonstrated by machines, in contrast to
the natural intelligence displayed by humans and animals. Leading AI textbooks define
the field as the study of intelligent agents...

Machine learning is a subset of artificial intelligence that focuses on the use of data
and algorithms to imitate the way that humans learn, gradually improving its accuracy.
Machine learning is an important component of the growing field of data science.
"""

class QueryRequest(BaseModel):
    query: str

def chunk_text(text, size):
    return [text[i:i+size] for i in range(0, len(text), size)]

@app.post("/retrieve")
def retrieve(req: QueryRequest):
    sizes = {"Small": 100, "Medium": 200, "Large": 400}
    output = {}

    for label, size in sizes.items():
        chunks = chunk_text(document, size)
        embeddings = model.encode(chunks, convert_to_tensor=True)
        q_emb = model.encode(req.query, convert_to_tensor=True)

        scores = util.cos_sim(q_emb, embeddings)[0]
        top = sorted(
            zip(chunks, scores.tolist()),
            key=lambda x: x[1],
            reverse=True
        )[:3]

        output[label] = {
            "num_chunks": len(chunks),
            "top_results": [
                {"chunk": c, "score": round(s, 3)} for c, s in top
            ]
        }

    return output
