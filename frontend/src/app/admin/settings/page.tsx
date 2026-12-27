"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { AdminNav, AdminNavFooter } from "@/components/AdminNav";

export default function SettingsPage() {
  const [systemPrompt, setSystemPrompt] = useState("");
  const [descriptionPrompt, setDescriptionPrompt] = useState("");
  const [descriptionPromptDefault, setDescriptionPromptDefault] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("google/gemini-3.8-flash");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    apiFetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setSystemPrompt(data.ai_system_prompt || "");
        setDescriptionPrompt(data.ai_description_prompt || "");
        setDescriptionPromptDefault(data.ai_description_prompt_default || "");
        setModel(data.ai_model || "google/gemini-3.8-flash");
        setApiKey("");
      });
  }, []);

  const save = async () => {
    setSaving(true);
    const body: Record<string, string> = {
      ai_system_prompt: systemPrompt,
      ai_description_prompt: descriptionPrompt,
      ai_model: model,
    };
    if (apiKey) {
      body.ai_api_key = apiKey;
    }
    const res = await apiFetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    setMessage(res.ok ? "Saved" : "Save failed");
    if (res.ok) setApiKey("");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", color: "var(--color)" }}>
      <aside
        style={{
          width: 260,
          borderRight: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "16px 16px 0" }}>
          <AdminNav current="settings" />
        </div>
        <div style={{ flex: 1, overflow: "auto" }} />
        <div style={{ padding: "10px 16px 16px" }}>
          <AdminNavFooter />
        </div>
      </aside>

      <main style={{ flex: 1, overflow: "auto" }}>
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            padding: "40px 20px",
          }}
        >
          <h1
            style={{
              color: "var(--accent)",
              fontSize: "1.2rem",
              margin: "0 0 32px",
            }}
          >
            settings
          </h1>

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.8rem",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              AI System Prompt
            </label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={6}
              style={{
                width: "100%",
                background: "var(--background)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "4px",
                padding: "10px",
                color: "var(--color)",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                lineHeight: "1.6",
                resize: "vertical",
                outline: "none",
              }}
            />
            <p
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: "0.75rem",
                marginTop: "6px",
              }}
            >
              This is prepended as a system message to every AI request from the
              editor.
            </p>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <label
                htmlFor="description-prompt"
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                SEO Description Prompt
              </label>
              {descriptionPrompt && (
                <button
                  type="button"
                  onClick={() => setDescriptionPrompt("")}
                  aria-label="Reset SEO description prompt to default"
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "0.75rem",
                    fontFamily: "inherit",
                    cursor: "pointer",
                    padding: 0,
                    textDecoration: "underline",
                  }}
                >
                  reset to default
                </button>
              )}
            </div>
            <textarea
              id="description-prompt"
              value={descriptionPrompt}
              onChange={(e) => setDescriptionPrompt(e.target.value)}
              placeholder={descriptionPromptDefault}
              rows={4}
              style={{
                width: "100%",
                background: "var(--background)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "4px",
                padding: "10px",
                color: "var(--color)",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                lineHeight: "1.6",
                resize: "vertical",
                outline: "none",
              }}
            />
            <p
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: "0.75rem",
                marginTop: "6px",
              }}
            >
              Used when generating meta descriptions. Leave empty to use the default.
            </p>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.8rem",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              style={{
                width: "100%",
                background: "var(--background)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "4px",
                padding: "8px 28px 8px 10px",
                color: "var(--color)",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                outline: "none",
                appearance: "auto" as const,
              }}
            >
              <option value="google/gemini-3.8-flash">Gemini 3.8 Flash (default)</option>
              <option value="google/gemini-3.5-flash">Gemini 3.5 Flash</option>
              <option value="google/gemini-3.5-flash-lite">Gemini 3.5 Flash-Lite (cheapest)</option>
            </select>
          </div>

          <div style={{ marginBottom: "32px" }}>
            <label
              style={{
                display: "block",
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.8rem",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              OpenRouter API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-or-••••••••"
              style={{
                width: "100%",
                background: "var(--background)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "4px",
                padding: "8px 10px",
                color: "var(--color)",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                outline: "none",
              }}
            />
            <p
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: "0.75rem",
                marginTop: "6px",
              }}
            >
              Leave empty to keep the current key. The key is stored on the server
              and never sent to the browser.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              onClick={save}
              disabled={saving}
              style={{
                background: "var(--accent)",
                border: "none",
                borderRadius: "4px",
                padding: "8px 20px",
                color: "#000",
                fontFamily: "inherit",
                fontWeight: "bold",
                cursor: saving ? "wait" : "pointer",
                fontSize: "0.85rem",
              }}
            >
              {saving ? "Saving..." : "Save"}
            </button>
            {message && (
              <span style={{ color: "var(--accent)", fontSize: "0.85rem" }}>
                {message}
              </span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
