import React, { useState } from "react";
import axios from "axios";
import "./ChunkExercise.css";

const ChunkExercise = ({ goHome }) => {
  const [query, setQuery] = useState("What is machine learning?");
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRetrieve = async () => {
    setLoading(true);
    setMessage("Retrieving and analyzing chunk results...");
    setResults(null);

    try {
      const res = await axios.post("http://127.0.0.1:8000/retrieve", {
        query,
      });

      // const API = import.meta.env.VITE_API_BASE_URL;

      // axios.post(`${API}/retrieve`, { query });

      setResults(res.data);
      setMessage("Retrieval completed successfully.");
    } catch (err) {
      setMessage("Backend connection failed. Please check FastAPI server.");
    }
    setLoading(false);
  };

  // 🔹 Advanced analysis
  const getBestChunk = () => {
    if (!results) return null;

    let best = { size: "", avg: 0 };

    Object.entries(results).forEach(([size, data]) => {
      const avg =
        data.top_results.reduce((a, b) => a + b.score, 0) /
        data.top_results.length;

      if (avg > best.avg) best = { size, avg };
    });

    return best;
  };

  const best = getBestChunk();

  const confidenceLevel = (score) => {
    if (score > 0.7) return "High";
    if (score > 0.5) return "Medium";
    return "Low";
  };

  return (
    <div className="section">
      <h2>Chunk Size Retrieval Experiment</h2>

      <p style={{ cursor: "pointer", color: "blue", fontSize: "18px", fontWeight: "500" }} onClick={goHome}>
        ← Back to Home
      </p>

      <input
        className="query-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        className="run-btn"
        onClick={handleRetrieve}
        disabled={loading}
      >
        {loading ? "Running..." : "Run Retrieval"}
      </button>

      <p>{message}</p>

      {results && (
        <div className="result-grid">
          {Object.entries(results).map(([size, data]) => {
            const avg =
              data.top_results.reduce((a, b) => a + b.score, 0) /
              data.top_results.length;

            return (
              <div key={size} className="result-card">
                <h3>{size} Chunks</h3>
                <p>Number of chunks: {data.num_chunks}</p>
                <p>
                  <strong>Average similarity:</strong> {avg.toFixed(3)}
                </p>

                {data.top_results.map((r, i) => (
                  <div key={i} className="chunk-box">
                    <strong>Score:</strong> {r.score.toFixed(3)}
                    <pre>{r.chunk}</pre>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {best && (
        <div className="best-box">
          <h3>Best Chunk Size Recommendation</h3>
          <p>
            <strong>{best.size}</strong> chunk size achieved the highest
            average similarity score ({best.avg.toFixed(3)}), indicating the
            best balance between semantic focus and contextual completeness.
          </p>
          <span className="confidence">
            Confidence: {confidenceLevel(best.avg)}
          </span>
        </div>
      )}
    </div>
  );
};

export default ChunkExercise;
