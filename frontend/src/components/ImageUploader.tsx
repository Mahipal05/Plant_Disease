import React, { useState } from "react";

interface Props { onFile: (f: File) => void; }

export default function ImageUploader({ onFile }: Props) {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div style={{ padding: "20px", border: "2px dashed #4caf50", borderRadius: "12px", margin: "20px 0" }}>
      <input type="file" accept="image/*" onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) {
          setPreview(URL.createObjectURL(file));
          onFile(file);
        }
      }} />
      {preview && <img src={preview} alt="Preview" style={{ width: "100%", marginTop: "15px", borderRadius: "8px" }} />}
    </div>
  );
}