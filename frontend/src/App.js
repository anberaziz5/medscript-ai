import { useState } from "react";
import axios from "axios";

const API_URL = "https://medscript-ai-production.up.railway.app";

const COLORS = {
  DRUG: "#ff6b6b",
  DISEASE: "#4ecdc4",
  SYMPTOM: "#45b7d1",
  DOSE: "#96ceb4",
  ROUTE: "#ffeaa7",
};

const SAMPLES = [
  "Patient has fever and cough. Prescribe Paracetamol 500mg oral twice daily.",
  "Marz diabetes hai. Metformin 500mg subah shaam dein.",
  "Warfarin 5mg aur Aspirin 100mg daily for cardiac patient.",
];

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.post(`${API_URL}/analyze`, { text });
      setResult(res.data);
    } catch (err) {
      setError("API error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ color: "#2d3436" }}>MedScript AI</h1>
      <p style={{ color: "#636e72" }}>Clinical NER for Urdu/English medical text</p>

      <div style={{ marginBottom: 16 }}>
        {SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => setText(s)}
            style={{ marginRight: 8, marginBottom: 8, padding: "6px 12px",
              background: "#dfe6e9", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Sample {i + 1}
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter medical text here..."
        style={{ width: "100%", height: 120, padding: 12, fontSize: 15,
          border: "1px solid #b2bec3", borderRadius: 6, resize: "vertical", boxSizing: "border-box" }}
      />

      <button
        onClick={analyze}
        disabled={loading}
        style={{ marginTop: 10, padding: "10px 24px", background: "#0984e3",
          color: "white", border: "none", borderRadius: 6, fontSize: 15, cursor: "pointer" }}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 24 }}>
          <h3>Entities Found ({result.total_entities})</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
            {result.entities.map((e, i) => (
              <span key={i} style={{
                background: COLORS[e.entity_group] || "#dfe6e9",
                padding: "4px 10px", borderRadius: 12, fontSize: 14 }}>
                <strong>{e.word}</strong> <span style={{ opacity: 0.7 }}>{e.entity_group}</span>
              </span>
            ))}
          </div>

          {result.drugs_found.length > 0 && (
            <div style={{ background: "#fff3cd", padding: 16, borderRadius: 8, border: "1px solid #ffc107" }}>
              <h4 style={{ margin: "0 0 8px" }}>Drugs Detected</h4>
              <p>{result.drugs_found.join(", ")}</p>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: 40, padding: 16, background: "#f8f9fa", borderRadius: 8 }}>
        <h4 style={{ margin: "0 0 8px" }}>Entity Legend</h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.entries(COLORS).map(([label, color]) => (
            <span key={label} style={{ background: color, padding: "3px 10px", borderRadius: 10, fontSize: 13 }}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}