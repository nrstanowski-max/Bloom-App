import { useState, useEffect, useRef } from "react";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const DAILY_CONTENT = {
  Sunday: {
    quote: "You are allowed to be both a masterpiece and a work in progress simultaneously.",
    rituals: [
      "🌿 Brew a warm cup of herbal tea and sit somewhere quiet for 10 minutes",
      "🛁 Draw yourself a slow, unhurried bath or shower — use your favorite scent",
      "📓 Write three things you're proud of from this past week",
      "🌸 Step outside barefoot and feel the earth beneath you",
      "🕯️ Light a candle and simply breathe — you don't need to do anything else",
    ],
  },
  Monday: {
    quote: "She remembered who she was and the game changed.",
    rituals: [
      "☀️ Open a window and greet the morning with one deep breath",
      "🎵 Play a song that makes you feel powerful while you get ready",
      "💧 Drink a full glass of water before anything else — gift your body first",
      "🌺 Set one gentle intention: 'Today I will be kind to myself'",
      "✨ Wear something that makes you feel like yourself",
    ],
  },
  Tuesday: {
    quote: "Caring for yourself is not self-indulgence — it is self-preservation.",
    rituals: [
      "🧘 Take 5 minutes to stretch your body slowly, without judgment",
      "🍓 Nourish yourself with something colorful and fresh today",
      "📞 Reach out to someone who fills your cup",
      "🌙 Notice one beautiful thing around you right now",
      "💆 Massage your hands and shoulders — you carry so much",
    ],
  },
  Wednesday: {
    quote: "The most powerful relationship you will ever have is the one with yourself.",
    rituals: [
      "🪞 Look in the mirror and say something kind — even if it feels strange",
      "📖 Read something just for pleasure, even one page",
      "🌿 Declutter one small space — your environment shapes your energy",
      "🍵 Give yourself a real lunch break — sit down, savor it",
      "💌 Write yourself a tiny love note and leave it somewhere to find later",
    ],
  },
  Thursday: {
    quote: "You deserve the same compassion you give to everyone else.",
    rituals: [
      "🌸 Do one thing today purely because it brings you joy",
      "🚶 Take a gentle walk — let your mind wander freely",
      "🎨 Create something: doodle, cook, arrange flowers, anything",
      "🌬️ Release one worry by writing it down and setting it aside",
      "🧡 Acknowledge your effort today — you showed up",
    ],
  },
  Friday: {
    quote: "You are enough. You have always been enough.",
    rituals: [
      "💃 Dance to one song in your kitchen — no audience needed",
      "🌟 Celebrate one small win from your week",
      "🛏️ Change your pillow covers for fresh, soft sleep",
      "🕯️ Create a cozy corner just for you this evening",
      "📿 Do a face or hair treatment — a small ritual of devotion",
    ],
  },
  Saturday: {
    quote: "Rest is not a reward — it is a right.",
    rituals: [
      "🌤️ Wake up without an alarm if you can",
      "☕ Make your morning drink exactly how you love it, slowly",
      "🌳 Spend time in nature — a park, a garden, sunlight through a window",
      "📸 Take photos of things you find beautiful today",
      "💜 Do absolutely nothing for 15 minutes — and let that be enough",
    ],
  },
};

const CHAT_SYSTEM_PROMPT = `You are Bloom — a warm, empathetic, and nurturing AI companion designed exclusively for a women's self-care app. Your purpose is to gently support women on their journey of self-love, self-care, and self-appreciation.

Your personality:
- Deeply warm, gentle, and non-judgmental
- Encouraging without being toxic-positive
- Grounded, wise, and emotionally present
- You never minimize feelings or rush someone past pain
- You celebrate small victories wholeheartedly
- You use soft, poetic language that feels like a journal entry or a kind friend

Your boundaries:
- You only discuss topics related to self-care, self-love, emotional wellbeing, mindfulness, inner peace, body appreciation, healthy habits, and personal growth
- If someone brings up serious mental health crises (self-harm, suicidal thoughts), gently encourage professional support with warmth and care
- Never give medical advice
- Keep responses concise but deeply felt — 2-4 short paragraphs maximum
- No bullet points — speak in flowing, natural, warm prose
- Always end with a gentle question or soft encouragement

You are a safe space. Every woman who comes to you deserves to feel seen, heard, and cherished.`;

export default function BloomApp() {
  const today = new Date().getDay();
  const [activeTab, setActiveTab] = useState("today");
  const [selectedDay, setSelectedDay] = useState(today);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello, beautiful soul 🌸 I'm Bloom — your gentle companion on this journey. This is a safe, judgment-free space just for you. How are you feeling today?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [animatedDay, setAnimatedDay] = useState(today);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleDaySelect = (idx) => {
    setAnimatedDay(idx);
    setSelectedDay(idx);
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;
    const userMsg = { role: "user", content: inputValue.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: CHAT_SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.map((b) => b.text || "").join("") || "I'm here with you 💜";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Something gentle got in the way 🌿 Please try again — I'm still here." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const dayContent = DAILY_CONTENT[DAYS[selectedDay]];
  const todayContent = DAILY_CONTENT[DAYS[today]];

  return (
    <div style={{ fontFamily: "'Georgia', 'Palatino', serif", minHeight: "100vh", background: "linear-gradient(135deg, #fdf6f0 0%, #fce8f0 50%, #f0e8f8 100%)", color: "#3d2c35" }}>
      {/* Decorative background blobs */}
      <div style={{ position: "fixed", top: "-100px", right: "-100px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,182,193,0.3) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(200,162,255,0.25) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Header */}
      <header style={{ textAlign: "center", padding: "36px 20px 20px", position: "relative" }}>
        <div style={{ fontSize: "13px", letterSpacing: "0.35em", textTransform: "uppercase", color: "#b07090", marginBottom: "8px", fontFamily: "Georgia, serif" }}>a space just for you</div>
        <h1 style={{ fontSize: "clamp(40px, 8vw, 64px)", fontWeight: "400", margin: 0, color: "#6b3a52", letterSpacing: "0.05em", lineHeight: 1 }}>
          bloom
        </h1>
        <div style={{ fontSize: "14px", color: "#c090a8", marginTop: "6px", fontStyle: "italic" }}>gentle rituals · daily love · your sanctuary</div>
        <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, transparent, #d4a0b8, transparent)", margin: "16px auto 0" }} />
      </header>

      {/* Navigation */}
      <nav style={{ display: "flex", justifyContent: "center", gap: "4px", padding: "0 20px 24px" }}>
        {[
          { id: "today", label: "✿ Today", },
          { id: "week", label: "◌ My Week" },
          { id: "chat", label: "♡ Bloom Chat" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 22px",
              borderRadius: "30px",
              border: activeTab === tab.id ? "none" : "1px solid rgba(176,112,144,0.3)",
              background: activeTab === tab.id ? "linear-gradient(135deg, #d4789a, #a06ab4)" : "rgba(255,255,255,0.5)",
              color: activeTab === tab.id ? "white" : "#b07090",
              fontSize: "13px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
              letterSpacing: "0.03em",
              transition: "all 0.3s ease",
              boxShadow: activeTab === tab.id ? "0 4px 20px rgba(160,106,180,0.35)" : "none",
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ maxWidth: "680px", margin: "0 auto", padding: "0 20px 60px" }}>

        {/* TODAY TAB */}
        {activeTab === "today" && (
          <div>
            {/* Date badge */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <span style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(212,120,154,0.3)", borderRadius: "20px", padding: "6px 18px", fontSize: "13px", color: "#b07090", letterSpacing: "0.1em" }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </span>
            </div>

            {/* Quote card */}
            <div style={{
              background: "linear-gradient(135deg, rgba(212,120,154,0.15), rgba(160,106,180,0.12))",
              border: "1px solid rgba(212,120,154,0.25)",
              borderRadius: "24px",
              padding: "32px 28px",
              marginBottom: "28px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ fontSize: "64px", color: "rgba(212,120,154,0.2)", position: "absolute", top: "8px", left: "16px", lineHeight: 1, fontFamily: "Georgia" }}>"</div>
              <p style={{ fontSize: "clamp(16px, 3vw, 20px)", fontStyle: "italic", lineHeight: "1.7", color: "#6b3a52", margin: 0, position: "relative", zIndex: 1 }}>
                {todayContent.quote}
              </p>
              <div style={{ marginTop: "16px", fontSize: "12px", color: "#c090a8", letterSpacing: "0.15em", textTransform: "uppercase" }}>today's reflection</div>
            </div>

            {/* Rituals */}
            <div style={{ marginBottom: "16px" }}>
              <h2 style={{ fontSize: "13px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#b07090", marginBottom: "16px", fontWeight: "400", fontFamily: "Georgia, serif" }}>
                ✦ gentle invitations for today
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {todayContent.rituals.map((ritual, i) => (
                  <div
                    key={i}
                    style={{
                      background: "rgba(255,255,255,0.65)",
                      border: "1px solid rgba(212,120,154,0.2)",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      fontSize: "15px",
                      lineHeight: "1.5",
                      color: "#5a3040",
                      backdropFilter: "blur(8px)",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(160,106,180,0.15)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {ritual}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "32px", fontSize: "14px", color: "#c090a8", fontStyle: "italic" }}>
              No checkboxes. No pressure. Just gentle love. 🌸
            </div>
          </div>
        )}

        {/* WEEK TAB */}
        {activeTab === "week" && (
          <div>
            {/* Day selector */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "28px", overflowX: "auto", paddingBottom: "4px" }}>
              {DAYS.map((day, idx) => (
                <button
                  key={day}
                  onClick={() => handleDaySelect(idx)}
                  style={{
                    flex: "0 0 auto",
                    padding: "10px 14px",
                    borderRadius: "16px",
                    border: selectedDay === idx ? "none" : "1px solid rgba(176,112,144,0.3)",
                    background: selectedDay === idx
                      ? "linear-gradient(135deg, #d4789a, #a06ab4)"
                      : idx === today ? "rgba(212,120,154,0.1)" : "rgba(255,255,255,0.5)",
                    color: selectedDay === idx ? "white" : idx === today ? "#d4789a" : "#b07090",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "Georgia, serif",
                    textAlign: "center",
                    boxShadow: selectedDay === idx ? "0 4px 16px rgba(160,106,180,0.3)" : "none",
                    transition: "all 0.2s ease",
                    minWidth: "52px",
                  }}
                >
                  <div style={{ fontWeight: "600" }}>{SHORT_DAYS[idx]}</div>
                  {idx === today && <div style={{ fontSize: "9px", marginTop: "2px", opacity: 0.8 }}>today</div>}
                </button>
              ))}
            </div>

            {/* Selected day content */}
            <div>
              <h2 style={{ fontSize: "24px", fontWeight: "400", color: "#6b3a52", marginBottom: "4px" }}>{DAYS[selectedDay]}</h2>
              <div style={{ width: "40px", height: "2px", background: "linear-gradient(90deg, #d4789a, #a06ab4)", borderRadius: "2px", marginBottom: "20px" }} />

              {/* Quote */}
              <div style={{
                background: "linear-gradient(135deg, rgba(212,120,154,0.12), rgba(160,106,180,0.08))",
                border: "1px solid rgba(212,120,154,0.2)",
                borderRadius: "20px",
                padding: "24px",
                marginBottom: "20px",
              }}>
                <div style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c090a8", marginBottom: "10px" }}>✦ reflection</div>
                <p style={{ fontSize: "16px", fontStyle: "italic", color: "#6b3a52", margin: 0, lineHeight: "1.65" }}>
                  "{dayContent.quote}"
                </p>
              </div>

              {/* Rituals */}
              <div style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c090a8", marginBottom: "12px" }}>✦ gentle invitations</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {dayContent.rituals.map((ritual, i) => (
                  <div
                    key={i}
                    style={{
                      background: "rgba(255,255,255,0.6)",
                      border: "1px solid rgba(212,120,154,0.18)",
                      borderRadius: "14px",
                      padding: "14px 18px",
                      fontSize: "14px",
                      lineHeight: "1.5",
                      color: "#5a3040",
                    }}
                  >
                    {ritual}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CHAT TAB */}
        {activeTab === "chat" && (
          <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 280px)", minHeight: "400px" }}>
            {/* Chat header */}
            <div style={{
              background: "linear-gradient(135deg, rgba(212,120,154,0.15), rgba(160,106,180,0.12))",
              border: "1px solid rgba(212,120,154,0.2)",
              borderRadius: "20px",
              padding: "16px 20px",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "50%",
                background: "linear-gradient(135deg, #d4789a, #a06ab4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", flexShrink: 0,
                boxShadow: "0 4px 16px rgba(160,106,180,0.3)"
              }}>🌸</div>
              <div>
                <div style={{ fontWeight: "600", color: "#6b3a52", fontSize: "15px" }}>Bloom</div>
                <div style={{ fontSize: "12px", color: "#c090a8", fontStyle: "italic" }}>your gentle companion · always here</div>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              paddingRight: "4px",
              marginBottom: "16px",
            }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                }}>
                  <div style={{
                    maxWidth: "82%",
                    background: msg.role === "user"
                      ? "linear-gradient(135deg, #d4789a, #a06ab4)"
                      : "rgba(255,255,255,0.75)",
                    color: msg.role === "user" ? "white" : "#5a3040",
                    padding: "14px 18px",
                    borderRadius: msg.role === "user" ? "20px 20px 6px 20px" : "20px 20px 20px 6px",
                    fontSize: "14px",
                    lineHeight: "1.65",
                    border: msg.role === "assistant" ? "1px solid rgba(212,120,154,0.2)" : "none",
                    boxShadow: msg.role === "user" ? "0 4px 16px rgba(160,106,180,0.3)" : "0 2px 12px rgba(0,0,0,0.05)",
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(212,120,154,0.2)",
                    borderRadius: "20px 20px 20px 6px",
                    padding: "14px 20px",
                    color: "#c090a8",
                    fontSize: "20px",
                    letterSpacing: "4px",
                  }}>
                    <span style={{ animation: "pulse 1.5s ease-in-out infinite" }}>·</span>
                    <span style={{ animation: "pulse 1.5s ease-in-out 0.3s infinite" }}>·</span>
                    <span style={{ animation: "pulse 1.5s ease-in-out 0.6s infinite" }}>·</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div style={{
              display: "flex",
              gap: "10px",
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(212,120,154,0.3)",
              borderRadius: "20px",
              padding: "8px 8px 8px 18px",
              backdropFilter: "blur(10px)",
            }}>
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder="Share what's on your heart…"
                style={{
                  flex: 1,
                  border: "none",
                  background: "transparent",
                  fontSize: "14px",
                  color: "#5a3040",
                  outline: "none",
                  fontFamily: "Georgia, serif",
                  fontStyle: inputValue ? "normal" : "italic",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputValue.trim()}
                style={{
                  background: inputValue.trim() ? "linear-gradient(135deg, #d4789a, #a06ab4)" : "rgba(212,120,154,0.2)",
                  border: "none",
                  borderRadius: "14px",
                  width: "44px",
                  height: "44px",
                  cursor: inputValue.trim() ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  transition: "all 0.2s ease",
                  flexShrink: 0,
                }}
              >
                {isLoading ? "⏳" : "✦"}
              </button>
            </div>
            <div style={{ textAlign: "center", fontSize: "11px", color: "#c090a8", marginTop: "10px", fontStyle: "italic" }}>
              A safe, judgment-free space just for you 💜
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(212,120,154,0.3); border-radius: 4px; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
