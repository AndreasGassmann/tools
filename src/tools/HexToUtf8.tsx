import { useState } from "react";

export default function HexToUtf8() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"decode" | "encode">("decode");

  function hexToUtf8(hex: string): string {
    // Strip optional 0x prefix and whitespace
    const clean = hex.replace(/0x/gi, "").replace(/\s+/g, "");
    if (clean.length === 0) return "";
    if (clean.length % 2 !== 0) return "(invalid: odd number of hex characters)";
    if (!/^[0-9a-fA-F]+$/.test(clean)) return "(invalid: non-hex characters found)";

    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < clean.length; i += 2) {
      bytes[i / 2] = parseInt(clean.substring(i, i + 2), 16);
    }
    const decoder = new TextDecoder("utf-8", { fatal: false });
    return decoder.decode(bytes);
  }

  function utf8ToHex(str: string): string {
    const encoder = new TextEncoder();
    const bytes = encoder.encode(str);
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  const output = input
    ? mode === "decode"
      ? hexToUtf8(input)
      : utf8ToHex(input)
    : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div>
      <div className="tool-header">
        <h1>Hex to UTF-8 Converter</h1>
        <p>
          Decode hex-encoded bytes to UTF-8 text, or encode UTF-8 text to hex.
        </p>
      </div>
      <div className="tool-card">
        <div className="tool-row">
          <div className="tool-actions" style={{ marginTop: 0 }}>
            <button
              className={`tool-btn ${mode === "decode" ? "tool-btn-primary" : ""}`}
              onClick={() => setMode("decode")}
            >
              Hex → UTF-8
            </button>
            <button
              className={`tool-btn ${mode === "encode" ? "tool-btn-primary" : ""}`}
              onClick={() => setMode("encode")}
            >
              UTF-8 → Hex
            </button>
          </div>
        </div>
        <div className="tool-row">
          <label className="tool-label">
            {mode === "decode" ? "Hex Input" : "UTF-8 Input"}
          </label>
          <textarea
            className="tool-input"
            rows={6}
            placeholder={
              mode === "decode"
                ? "Paste hex here… e.g. 0x68656c6c6f or 68 65 6c 6c 6f"
                : "Type or paste UTF-8 text here…"
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="tool-row">
          <label className="tool-label">
            {mode === "decode" ? "UTF-8 Output" : "Hex Output"}
          </label>
          <div className="tool-output">{output}</div>
        </div>
        <div className="tool-actions">
          <button className="tool-btn" onClick={handleCopy} disabled={!output}>
            Copy Output
          </button>
          <button className="tool-btn" onClick={() => setInput("")}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
