import React, { useState, useEffect } from "react";
import ImageUploader from "./components/ImageUploader";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  // Cooldown timer logic
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const analyze = async () => {
    if (!file) return;
    setLoading(true); 
    setError(null);
    setResult(null);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("http://localhost:4000/analyze-multipart", { 
        method: "POST", 
        body: fd 
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 429) setCooldown(60); // Start 60s timer
        throw new Error(data.details || "API Error");
      }
      
      setResult(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", textAlign: "center", padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#2e7d32" }}> Plant Disease </h1>
      
      <ImageUploader onFile={setFile} />

      <button 
        onClick={analyze} 
        disabled={loading || !file || cooldown > 0} 
        style={{ 
          width: "100%", 
          padding: "12px", 
          background: cooldown > 0 ? "#ccc" : "#4caf50", 
          color: "#fff", 
          border: "none", 
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {loading ? "Analyzing..." : cooldown > 0 ? `Wait ${cooldown}s` : "Diagnose Plant"}
      </button>

      {error && <p style={{ color: "red", marginTop: "10px", fontWeight: "bold" }}>⚠️ {error}</p>}

      {result && (
        <div style={{ textAlign: "left", background: "#f9f9f9", border: "1px solid #ddd", padding: "15px", marginTop: "20px", borderRadius: "8px" }}>
          <h3 style={{ color: "#2e7d32", marginTop: 0 }}>Diagnosis:</h3>
          <p><b>Disease:</b> {result.disease}</p>
          <p><b>Issue:</b> {result.problem}</p>
          <p><b>Action Plan:</b> {result.solution}</p>
        </div>
      )}
    </div>
  );
}