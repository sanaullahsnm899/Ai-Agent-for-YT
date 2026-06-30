import { useState } from "react";

const C = {
  bg: "#06090f",
  surface: "#0c1422",
  elevated: "#101d33",
  border: "#172540",
  cyan: "#00d4ff",
  fire: "#ff6520",
  gold: "#ffd600",
  text: "#dde8f4",
  muted: "#4a6080",
  dimText: "#7a90aa",
};

const KEYWORD_GROUPS = {
  "🔥 Free Fire Core": [
    "Free Fire", "Garena Free Fire", "Free Fire MAX",
    "Free Fire gameplay", "FF gaming", "Free Fire 2025",
  ],
  "🇵🇰 Pakistan Audience": [
    "Free Fire Pakistan", "FF Pakistan", "Free Fire Urdu",
    "Pakistani gamer", "Free Fire tips Urdu", "FF gameplay Pakistan",
  ],
  "🎯 Rank Push": [
    "Free Fire rank push", "BR rank Heroic", "Free Fire Grandmaster",
    "how to rank up Free Fire", "rank push tips", "FF rank grind",
  ],
  "💥 Skills & Tips": [
    "Free Fire headshot tips", "FF sensitivity settings",
    "best guns Free Fire", "Free Fire one tap", "FF clutch moments",
    "Free Fire pro tips",
  ],
  "📱 Shorts Tags": [
    "#FreeFire", "#FreeFireShorts", "#FFShorts", "#Gaming",
    "#GarenaFreeFire", "#FreeFirPakistan",
  ],
  "🔍 Long-tail SEO": [
    "how to get headshots in Free Fire", "best character Free Fire 2025",
    "Free Fire rank push guide beginners", "Free Fire tips for beginners Urdu",
  ],
};

const QUICK_WINS = [
  { emoji: "✍️", tip: "Rewrite ALL 72 video titles this week using the optimizer above" },
  { emoji: "🎙️", tip: "Add your voice (Urdu/Pashto) — personality = subscribers" },
  { emoji: "🎬", tip: "Post 1 Short daily — clip your best 30s from existing footage" },
  { emoji: "🖼️", tip: "Make a Canva thumbnail template: face + bold text + bright colors" },
  { emoji: "💬", tip: "Comment on 5 big FF Pakistan channels daily — genuine comments" },
  { emoji: "📌", tip: "Add keywords to ALL your video descriptions and tags" },
];

export default function GamerSHub() {
  const [tab, setTab] = useState(0);
  const [title, setTitle] = useState("");
  const [titleResult, setTitleResult] = useState("");
  const [titleLoading, setTitleLoading] = useState(false);
  const [topic, setTopic] = useState("");
  const [planResult, setPlanResult] = useState("");
  const [planLoading, setPlanLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const SYSTEM = `You are a YouTube growth expert for gaming channels, specializing in Free Fire content for Pakistani/South Asian audiences. Channel: "GAMER S" @GAMER-S-899 — a Free Fire gaming channel with 14 subscribers targeting Pakistani gamers aged 13–25. Help grow this channel with SEO-optimized, click-worthy content. Use English but naturally reference Pakistani gaming culture. Be direct, specific, and actionable.`;

  async function callAI(prompt, setResult, setLoading) {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("http://localhost:3001/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const rawText = await res.text();
      if (!rawText || rawText.trim() === "") throw new Error("Empty response — try again in a moment");
      let data;
      try { data = JSON.parse(rawText); }
      catch { throw new Error("Parse error: " + rawText.slice(0, 100)); }
      if (data.error) throw new Error(data.error.message);
      const text = data.content
        ?.filter(b => b.type === "text")
        .map(b => b.text)
        .join("\n") || "No response received.";
      setResult(text);
    } catch (e) {
      setResult("❌ Error: " + e.message + "\n\nRefresh the artifact panel and try again.");
    }
    setLoading(false);
  }

  const optimizeTitles = () => {
    if (!title.trim()) return;
    callAI(
      `Convert this weak YouTube title into 3 powerful SEO-optimized alternatives for a Free Fire Pakistan channel.

Original title: "${title}"

For each option provide:
• Title (max 60 characters, 1-2 emojis, clickable + searchable)
• Why it works (one line)

Then list 8 SEO tags for this video.

Format with clear "Option 1:", "Option 2:", "Option 3:" headers and "Tags:" at the end.`,
      setTitleResult,
      setTitleLoading
    );
  };

  const generatePlan = () => {
    callAI(
      `Create a 7-day YouTube content plan for GAMER S Free Fire Pakistan channel.${topic ? `\n\nFocus theme: ${topic}` : ""}

For each day:
📅 Day X — [VIDEO TITLE] ([Video or Short])
🎣 Hook: [first 5-second idea to stop scrolling]
⏱ Effort: [Easy / Medium / Hard]
🏷 Tags: [3 key tags]

Mix regular videos (3-4) and Shorts (3-4). Make every title clickable and SEO-ready. End with 3 channel growth tips specific to this week's content.`,
      setPlanResult,
      setPlanLoading
    );
  };

  const copyKw = (kw) => {
    navigator.clipboard.writeText(kw).then(() => {
      setCopied(kw);
      setTimeout(() => setCopied(""), 1400);
    });
  };

  const tabs = ["🎯 Title Optimizer", "📅 7-Day Plan", "🔑 Keywords", "⚡ Quick Wins"];

  const inputStyle = {
    width: "100%",
    background: C.elevated,
    border: `1px solid ${C.border}`,
    borderRadius: "10px",
    padding: "12px 14px",
    color: C.text,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  const resultBoxStyle = {
    marginTop: "16px",
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "18px",
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif", color: C.text, paddingBottom: "40px" }}>

      {/* Header */}
      <div style={{
        background: "linear-gradient(160deg, #0c1830 0%, #060c18 100%)",
        borderBottom: `1px solid ${C.border}`,
        padding: "22px 16px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* scan lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,212,255,0.018) 3px, rgba(0,212,255,0.018) 4px)",
          pointerEvents: "none",
        }} />

        <div style={{
          fontSize: "30px", fontWeight: "900", letterSpacing: "8px",
          color: C.cyan,
          textShadow: `0 0 18px ${C.cyan}bb, 0 0 50px ${C.cyan}44`,
        }}>GAMER S</div>

        <div style={{ fontSize: "11px", color: C.muted, letterSpacing: "3px", marginTop: "4px" }}>
          GROWTH COMMAND CENTER
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "16px" }}>
          {[["14", "SUBS NOW", C.dimText], ["72", "VIDEOS", C.dimText], ["1,000", "SUB TARGET", C.fire], ["$1K", "INCOME GOAL", C.gold]].map(([n, l, col]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: "800", color: col, textShadow: col !== C.dimText ? `0 0 12px ${col}88` : "none" }}>{n}</div>
              <div style={{ fontSize: "9px", color: C.muted, letterSpacing: "1px", marginTop: "2px" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", background: C.surface, borderBottom: `1px solid ${C.border}`, overflowX: "auto" }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{
            flexShrink: 0,
            flex: 1,
            minWidth: "80px",
            padding: "13px 6px",
            border: "none",
            cursor: "pointer",
            background: "transparent",
            color: tab === i ? C.cyan : C.muted,
            fontWeight: tab === i ? "700" : "500",
            fontSize: "11px",
            borderBottom: `2px solid ${tab === i ? C.cyan : "transparent"}`,
            transition: "all 0.2s",
            letterSpacing: "0.3px",
            whiteSpace: "nowrap",
          }}>{t}</button>
        ))}
      </div>

      {/* Panel */}
      <div style={{ padding: "20px 16px", maxWidth: "640px", margin: "0 auto" }}>

        {/* Tab 0: Title Optimizer */}
        {tab === 0 && (
          <div>
            <p style={{ color: C.dimText, fontSize: "13px", marginBottom: "16px", lineHeight: "1.6" }}>
              Paste any of your 72 video titles below → get 3 viral, SEO-ready alternatives instantly.
            </p>
            <textarea
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder={`Paste your title here…\ne.g. "Free Fire Game | playing Free Fire Game"`}
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
              onFocus={e => e.target.style.borderColor = C.cyan}
              onBlur={e => e.target.style.borderColor = C.border}
            />
            <button onClick={optimizeTitles} disabled={titleLoading || !title.trim()} style={{
              width: "100%", padding: "14px", marginTop: "10px",
              background: !title.trim() || titleLoading
                ? C.elevated
                : `linear-gradient(135deg, #005f80, ${C.cyan})`,
              border: "none", borderRadius: "10px",
              color: !title.trim() || titleLoading ? C.muted : "#000",
              fontWeight: "800", fontSize: "14px",
              cursor: !title.trim() || titleLoading ? "not-allowed" : "pointer",
              letterSpacing: "1px", transition: "all 0.2s",
              opacity: titleLoading ? 0.7 : 1,
            }}>
              {titleLoading ? "⚡ AI is generating..." : "⚡ OPTIMIZE MY TITLE"}
            </button>

            {titleResult && (
              <div style={resultBoxStyle}>
                <div style={{ fontSize: "10px", color: C.cyan, letterSpacing: "2px", marginBottom: "12px", fontWeight: "700" }}>
                  AI TITLE SUGGESTIONS
                </div>
                <div style={{ fontSize: "13px", color: C.text, lineHeight: "1.75" }}
  dangerouslySetInnerHTML={{
    __html: titleResult
      .replace(/## (.*)/g, '<strong style="color:#00d4ff">$1</strong><br/>')
      .replace(/• /g, '&nbsp;&nbsp;• ')
      .replace(/\n/g, '<br/>')
  }}
/>
              </div>
            )}
          </div>
        )}

        {/* Tab 1: Content Plan */}
        {tab === 1 && (
          <div>
            <p style={{ color: C.dimText, fontSize: "13px", marginBottom: "16px", lineHeight: "1.6" }}>
              Get a full 7-day upload schedule with hooks, effort levels, and tags — all tailored for Free Fire Pakistan.
            </p>
            <input
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="Optional focus (e.g. Rank Push, Headshot Tips, Funny Moments)"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = C.fire}
              onBlur={e => e.target.style.borderColor = C.border}
            />
            <button onClick={generatePlan} disabled={planLoading} style={{
              width: "100%", padding: "14px", marginTop: "10px",
              background: planLoading
                ? C.elevated
                : `linear-gradient(135deg, #8a2800, ${C.fire})`,
              border: "none", borderRadius: "10px",
              color: planLoading ? C.muted : "#fff",
              fontWeight: "800", fontSize: "14px",
              cursor: planLoading ? "not-allowed" : "pointer",
              letterSpacing: "1px", opacity: planLoading ? 0.7 : 1,
            }}>
              {planLoading ? "🔥 Planning your week..." : "🔥 GENERATE 7-DAY PLAN"}
            </button>

            {planResult && (
              <div style={resultBoxStyle}>
                <div style={{ fontSize: "10px", color: C.fire, letterSpacing: "2px", marginBottom: "12px", fontWeight: "700" }}>
                  YOUR WEEKLY ROADMAP
                </div>
                <pre style={{
                  whiteSpace: "pre-wrap", fontSize: "13px", color: C.text,
                  fontFamily: "inherit", lineHeight: "1.8", margin: 0,
                }}>
                  {planResult}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Keywords */}
        {tab === 2 && (
          <div>
            <p style={{ color: C.dimText, fontSize: "13px", marginBottom: "18px", lineHeight: "1.6" }}>
              Tap any keyword to copy it. Add these to your video titles, descriptions and tags.
            </p>
            {Object.entries(KEYWORD_GROUPS).map(([group, kws]) => (
              <div key={group} style={{ marginBottom: "22px" }}>
                <div style={{
                  fontSize: "11px", fontWeight: "700", color: C.cyan,
                  letterSpacing: "1.5px", marginBottom: "10px",
                }}>{group}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {kws.map(kw => (
                    <button key={kw} onClick={() => copyKw(kw)} style={{
                      padding: "7px 13px",
                      background: copied === kw ? C.cyan + "22" : C.elevated,
                      border: `1px solid ${copied === kw ? C.cyan : C.border}`,
                      borderRadius: "20px",
                      color: copied === kw ? C.cyan : C.text,
                      fontSize: "12px", cursor: "pointer",
                      transition: "all 0.15s", fontFamily: "inherit",
                      fontWeight: copied === kw ? "700" : "400",
                    }}>
                      {copied === kw ? "✓ Copied!" : kw}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div style={{
              padding: "14px 16px", background: C.surface,
              borderRadius: "10px", border: `1px solid ${C.border}`,
            }}>
              <div style={{ fontSize: "11px", color: C.gold, fontWeight: "700", marginBottom: "8px" }}>💡 TAG STRATEGY</div>
              <p style={{ fontSize: "12px", color: C.dimText, margin: 0, lineHeight: "1.7" }}>
                Use <strong style={{ color: C.text }}>8–12 tags</strong> per video. First 3 tags matter most.
                Mix <span style={{ color: C.cyan }}>broad</span> (Free Fire) +{" "}
                <span style={{ color: C.fire }}>specific</span> (Free Fire rank push Pakistan) +{" "}
                <span style={{ color: C.gold }}>long-tail</span> (how to rank up fast in Free Fire).
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Quick Wins */}
        {tab === 3 && (
          <div>
            <p style={{ color: C.dimText, fontSize: "13px", marginBottom: "18px", lineHeight: "1.6" }}>
              6 things you can do <strong style={{ color: C.gold }}>this week</strong> to start growing — no budget needed.
            </p>
            {QUICK_WINS.map((w, i) => (
              <div key={i} style={{
                display: "flex", gap: "14px", alignItems: "flex-start",
                padding: "14px 16px", marginBottom: "10px",
                background: C.surface, borderRadius: "12px",
                border: `1px solid ${C.border}`,
              }}>
                <div style={{ fontSize: "22px", flexShrink: 0 }}>{w.emoji}</div>
                <div style={{ fontSize: "13px", color: C.text, lineHeight: "1.6" }}>{w.tip}</div>
              </div>
            ))}

            <div style={{
              marginTop: "6px", padding: "16px",
              background: "linear-gradient(135deg, #0d1a10, #091408)",
              border: `1px solid #1a3a20`, borderRadius: "12px",
            }}>
              <div style={{ fontSize: "11px", color: "#00ff88", fontWeight: "700", letterSpacing: "1.5px", marginBottom: "10px" }}>
                📈 REALISTIC MILESTONES
              </div>
              {[
                ["100 subs", "2–4 weeks", "Fix titles + post Shorts daily"],
                ["1,000 subs (YPP)", "4–8 months", "Voice + strategy + consistency"],
                ["First $1", "8–12 months", "After YPP, ~$1–4 per 1000 views"],
                ["$100/month", "12–18 months", "~25,000 views/month needed"],
                ["$1,000/month", "2–4 years", "~250K+ views/month needed"],
              ].map(([m, t, n]) => (
                <div key={m} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "8px 0", borderBottom: `1px solid #1a3020`,
                }}>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{m}</div>
                    <div style={{ fontSize: "11px", color: C.muted }}>{n}</div>
                  </div>
                  <div style={{ fontSize: "12px", color: "#00ff88", fontWeight: "700", textAlign: "right", minWidth: "80px" }}>{t}</div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: "12px", padding: "14px 16px",
              background: "linear-gradient(135deg, #1a0d00, #120800)",
              border: `1px solid #3a2000`, borderRadius: "12px",
            }}>
              <div style={{ fontSize: "11px", color: C.fire, fontWeight: "700", letterSpacing: "1.5px", marginBottom: "8px" }}>
                💰 EARN FASTER WITH FIVERR (RIGHT NOW)
              </div>
              <p style={{ fontSize: "12px", color: C.dimText, margin: 0, lineHeight: "1.7" }}>
                Since you already know design — <strong style={{ color: C.text }}>sell YouTube thumbnails on Fiverr</strong> for $5–15 each. Other YouTubers always need them. This can earn you money <em>while</em> your channel grows!
              </p>
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", padding: "4px 16px", marginTop: "4px" }}>
        <div style={{ fontSize: "10px", color: C.muted, letterSpacing: "1px" }}>
          GAMER S GROWTH HQ • FREE FIRE PAKISTAN 🇵🇰
        </div>
      </div>
    </div>
  );
}
