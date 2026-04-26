import { useState, useRef } from "react";

const TOPICS = [
  "All Topics",
  "Technology",
  "Politics",
  "Economy",
  "Health",
  "Science",
  "Climate",
  "Business",
  "Security",
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Source+Sans+3:wght@300;400;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0a0c0f; }

  .app {
    min-height: 100vh;
    background: #0a0c0f;
    color: #e8e2d9;
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 300;
  }

  .masthead {
    border-bottom: 1px solid #2a2d32;
    padding: 28px 48px 20px;
    display: flex;
    align-items: baseline;
    gap: 20px;
    background: #0d0f13;
  }

  .masthead-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.1rem;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: #f0ebe2;
    line-height: 1;
  }

  .masthead-rule { flex: 1; height: 1px; background: #2a2d32; }

  .masthead-sub {
    font-size: 0.72rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #5a5e65;
    font-weight: 600;
  }

  .controls {
    padding: 24px 48px;
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    align-items: flex-end;
    background: #0d0f13;
    border-bottom: 1px solid #1e2126;
  }

  .field-group { display: flex; flex-direction: column; gap: 6px; }

  .field-label {
    font-size: 0.65rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #5a5e65;
    font-weight: 600;
  }

  .field-input {
    background: #13161b;
    border: 1px solid #2a2d32;
    color: #e8e2d9;
    padding: 9px 14px;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    outline: none;
    transition: border-color 0.2s;
    min-width: 160px;
  }

  .field-input:focus { border-color: #c8a96e; }

  .field-select {
    background: #13161b;
    border: 1px solid #2a2d32;
    color: #e8e2d9;
    padding: 9px 14px;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    outline: none;
    cursor: pointer;
    min-width: 160px;
    transition: border-color 0.2s;
  }

  .field-select:focus { border-color: #c8a96e; }

  .run-btn {
    background: #c8a96e;
    color: #0a0c0f;
    border: none;
    padding: 10px 28px;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    white-space: nowrap;
  }

  .run-btn:hover { background: #d9bc88; }
  .run-btn:active { transform: scale(0.98); }
  .run-btn:disabled { background: #3a3d42; color: #5a5e65; cursor: not-allowed; }

  .main { max-width: 1280px; margin: 0 auto; padding: 40px 48px; }

  .loading-block { text-align: center; padding: 80px 0; }

  .loading-spinner {
    width: 36px; height: 36px;
    border: 2px solid #2a2d32;
    border-top-color: #c8a96e;
    border-radius: 50%;
    animation: spin 0.9s linear infinite;
    margin: 0 auto 20px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .loading-text {
    font-size: 0.75rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #5a5e65;
    font-weight: 600;
  }

  .loading-steps { margin-top: 16px; font-size: 0.85rem; color: #4a4e55; line-height: 1.9; }
  .loading-steps span.active { color: #c8a96e; }

  .section-rule { display: flex; align-items: center; gap: 16px; margin-bottom: 28px; }

  .section-label {
    font-size: 0.65rem;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: #c8a96e;
    font-weight: 600;
    white-space: nowrap;
  }

  .section-line { flex: 1; height: 1px; background: #1e2126; }

  .sitrep-box {
    background: #0d0f13;
    border: 1px solid #2a2d32;
    border-left: 3px solid #c8a96e;
    padding: 28px 32px;
    margin-bottom: 48px;
    line-height: 1.75;
    font-size: 1rem;
    color: #c8c2b8;
    white-space: pre-wrap;
  }

  .sitrep-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.55rem;
    font-weight: 700;
    color: #f0ebe2;
    margin-bottom: 16px;
  }

  .headlines-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1px;
    background: #1e2126;
    margin-bottom: 48px;
  }

  .headline-card {
    background: #0d0f13;
    padding: 20px 22px;
    transition: background 0.2s;
    cursor: default;
  }

  .headline-card:hover { background: #111418; }

  .headline-source {
    font-size: 0.62rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #c8a96e;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .headline-text {
    font-family: 'Playfair Display', serif;
    font-size: 1.05rem;
    font-weight: 700;
    color: #e8e2d9;
    line-height: 1.4;
    margin-bottom: 8px;
  }

  .headline-date { font-size: 0.72rem; color: #4a4e55; font-weight: 300; }

  .stories-list { display: flex; flex-direction: column; gap: 1px; background: #1e2126; }

  .story-card {
    background: #0d0f13;
    padding: 24px 28px;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 24px;
  }

  .story-category {
    font-size: 0.62rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #c8a96e;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .story-headline {
    font-family: 'Playfair Display', serif;
    font-size: 1.15rem;
    font-weight: 700;
    color: #f0ebe2;
    line-height: 1.35;
    margin-bottom: 10px;
  }

  .story-sources { font-size: 0.72rem; color: #4a4e55; font-weight: 300; line-height: 1.6; }

  .story-summary {
    font-size: 0.92rem;
    color: #a8a29a;
    line-height: 1.75;
    font-weight: 300;
    border-left: 1px solid #2a2d32;
    padding-left: 24px;
  }

  .empty-state { text-align: center; padding: 100px 0; color: #3a3d42; }
  .empty-icon { font-size: 3rem; margin-bottom: 20px; opacity: 0.4; }
  .empty-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #3a3d42; margin-bottom: 8px; }
  .empty-sub { font-size: 0.8rem; color: #2a2d32; letter-spacing: 1px; }

  .error-box {
    background: #1a0d0d;
    border: 1px solid #5a2020;
    border-left: 3px solid #c84e4e;
    padding: 20px 24px;
    color: #c88080;
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 32px;
  }

  .meta-bar {
    display: flex;
    gap: 24px;
    margin-bottom: 40px;
    padding-bottom: 20px;
    border-bottom: 1px solid #1e2126;
    flex-wrap: wrap;
  }

  .meta-item { display: flex; flex-direction: column; gap: 4px; }

  .meta-key {
    font-size: 0.62rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #4a4e55;
    font-weight: 600;
  }

  .meta-value { font-size: 0.88rem; color: #8a8480; font-weight: 300; }

  .stream-label {
    font-size: 0.6rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #3a3d42;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .stream-block {
    background: #0d0f13;
    border: 1px solid #1e2126;
    padding: 20px 24px;
    margin-bottom: 32px;
    font-size: 0.85rem;
    color: #5a5e65;
    line-height: 1.7;
    max-height: 160px;
    overflow-y: auto;
    white-space: pre-wrap;
  }

  @media (max-width: 768px) {
    .controls, .main, .masthead { padding: 16px 20px; }
    .story-card { grid-template-columns: 1fr; }
    .story-summary { border-left: none; padding-left: 0; border-top: 1px solid #2a2d32; padding-top: 16px; }
  }
`;

function today() {
  return new Date().toISOString().split("T")[0];
}

function sevenDaysAgo() {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return d.toISOString().split("T")[0];
}

async function callGroq(systemPrompt, userPrompt) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("Missing VITE_GROQ_API_KEY in .env file.");
  }

  const response = await fetch("/api-groq/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Groq API request failed");
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function parseJSON(raw) {
  try {
    const clean = raw.replace(/```json|```/g, "").trim();
    const start =
      clean.indexOf("{") !== -1 ? clean.indexOf("{") : clean.indexOf("[");
    const end = Math.max(clean.lastIndexOf("}"), clean.lastIndexOf("]"));
    if (start === -1 || end === -1) throw new Error("No JSON found");
    return JSON.parse(clean.slice(start, end + 1));
  } catch (e) {
    console.error("JSON Parse Error:", e);
    return null;
  }
}

export default function NewsAggregator() {
  const [startDate, setStartDate] = useState(sevenDaysAgo());
  const [endDate, setEndDate] = useState(today());
  const [topic, setTopic] = useState("All Topics");
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [streamLog, setStreamLog] = useState("");
  const logRef = useRef("");

  const appendLog = (msg) => {
    logRef.current += msg + "\n";
    setStreamLog(logRef.current);
  };

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setLoadStep(0);
    logRef.current = "";
    setStreamLog("");

    try {
      const topicStr = topic === "All Topics" ? "global news" : topic;

      // ── Step 1: Headline Collection ──────────────────────────────────
      setLoadStep(1);
      appendLog(`[1/3] Gathering headlines for "${topicStr}"...`);

      const headlineRaw = await callGroq(
        `You are a news research assistant. Based on your internal knowledge for the period ${startDate} to ${endDate}, provide real news headlines. Return ONLY a JSON object.`,
        `Provide 10-15 top news headlines about "${topicStr}" between ${startDate} and ${endDate}. 
         Format: { "headlines": [ { "title": "...", "source": "...", "date": "...", "category": "..." } ] }`,
      );

      appendLog(`[1/3] Headlines processed.`);
      const headlines = parseJSON(headlineRaw)?.headlines || [];

      // ── Step 2: Story Summaries ──────────────────────────────────────
      setLoadStep(2);
      appendLog(`[2/3] Analyzing major stories...`);

      const storyRaw = await callGroq(
        `You are a senior news analyst. Return ONLY a JSON object.`,
        `Identify 5 major news stories about "${topicStr}" between ${startDate} and ${endDate}. 
         Format: { "stories": [ { "headline": "...", "category": "...", "sources": ["Source A", "Source B"], "summary": "..." } ] }`,
      );

      appendLog(`[2/3] Stories analyzed.`);
      const stories = parseJSON(storyRaw)?.stories || [];

      // ── Step 3: Situation Report ─────────────────────────────────────
      setLoadStep(3);
      appendLog(`[3/3] Drafting Situation Report (SITREP)...`);

      const sitrep = await callGroq(
        `You are a senior intelligence analyst. Write a formal, analytical situation report.`,
        `Write a 3-paragraph Situation Report for "${topicStr}" from ${startDate} to ${endDate}. Focus on trends, impacts, and future outlook.`,
      );

      appendLog(`[3/3] SITREP finalized.`);

      setResult({
        topic: topicStr,
        startDate,
        endDate,
        headlines,
        stories,
        sitrep,
        generatedAt: new Date().toLocaleString(),
      });
    } catch (err) {
      setError(err.message);
      appendLog(`ERROR: ${err.message}`);
    } finally {
      setLoading(false);
      setLoadStep(0);
    }
  };

  const steps = [
    "Gathering news headlines...",
    "Analyzing major stories...",
    "Drafting SITREP...",
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="masthead">
          <div className="masthead-title">SITREP</div>
          <div className="masthead-rule" />
          <div className="masthead-sub">
            AI News Intelligence System (Powered by Groq)
          </div>
        </div>

        <div className="controls">
          <div className="field-group">
            <div className="field-label">From Date</div>
            <input
              type="date"
              className="field-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              max={endDate}
            />
          </div>
          <div className="field-group">
            <div className="field-label">To Date</div>
            <input
              type="date"
              className="field-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
            />
          </div>
          <div className="field-group">
            <div className="field-label">Topic Filter</div>
            <select
              className="field-select"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <button className="run-btn" onClick={handleRun} disabled={loading}>
            {loading ? "Analysing..." : "Generate Report"}
          </button>
        </div>

        <div className="main">
          {error && (
            <div className="error-box">
              <strong>Error:</strong> {error}
            </div>
          )}

          {loading && (
            <div className="loading-block">
              <div className="loading-spinner" />
              <div className="loading-text">Gathering Intel</div>
              <div className="loading-steps">
                {steps.map((s, i) => (
                  <div key={i}>
                    <span className={loadStep === i + 1 ? "active" : ""}>
                      {loadStep > i + 1 ? "✓" : loadStep === i + 1 ? "▶" : "○"}{" "}
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {streamLog && (
            <div>
              <div className="stream-label">Activity Log</div>
              <div className="stream-block">{streamLog}</div>
            </div>
          )}

          {result && !loading && (
            <>
              <div className="meta-bar">
                <div className="meta-item">
                  <div className="meta-key">Topic</div>
                  <div className="meta-value">{result.topic}</div>
                </div>
                <div className="meta-item">
                  <div className="meta-key">Period</div>
                  <div className="meta-value">
                    {result.startDate} → {result.endDate}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-key">Headlines</div>
                  <div className="meta-value">{result.headlines.length}</div>
                </div>
                <div className="meta-item">
                  <div className="meta-key">Stories</div>
                  <div className="meta-value">{result.stories.length}</div>
                </div>
                <div className="meta-item">
                  <div className="meta-key">Generated</div>
                  <div className="meta-value">{result.generatedAt}</div>
                </div>
              </div>

              <div className="section-rule">
                <div className="section-label">Situation Report</div>
                <div className="section-line" />
              </div>
              <div className="sitrep-box">
                <div className="sitrep-title">
                  {result.topic.toUpperCase()} — {result.startDate} to{" "}
                  {result.endDate}
                </div>
                {result.sitrep}
              </div>

              {result.headlines.length > 0 && (
                <>
                  <div className="section-rule">
                    <div className="section-label">Top Headlines</div>
                    <div className="section-line" />
                  </div>
                  <div className="headlines-grid">
                    {result.headlines.map((h, i) => (
                      <div className="headline-card" key={i}>
                        <div className="headline-source">
                          {h.source || "News"}
                        </div>
                        <div className="headline-text">{h.title}</div>
                        <div className="headline-date">
                          {h.date || result.endDate} ·{" "}
                          {h.category || result.topic}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {result.stories.length > 0 && (
                <>
                  <div className="section-rule">
                    <div className="section-label">Story Summaries</div>
                    <div className="section-line" />
                  </div>
                  <div className="stories-list">
                    {result.stories.map((s, i) => (
                      <div className="story-card" key={i}>
                        <div>
                          <div className="story-category">
                            {s.category || result.topic}
                          </div>
                          <div className="story-headline">{s.headline}</div>
                          <div className="story-sources">
                            {Array.isArray(s.sources)
                              ? s.sources.join(" · ")
                              : s.sources}
                          </div>
                        </div>
                        <div className="story-summary">{s.summary}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}

          {!result && !loading && !error && (
            <div className="empty-state">
              <div className="empty-icon">◎</div>
              <div className="empty-title">Ready for Briefing</div>
              <div className="empty-sub">
                Configure the parameters and generate your SITREP.
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
