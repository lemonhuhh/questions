import { useState, useEffect, useRef, useCallback } from "react";

// ─── Questions Data ───────────────────────────────────────────────────────────
const QUESTIONS = [
  "Would you choose me in every lifetime?",
  "Am I the person you want beside you forever?",
  "Would you hold my hand through every chapter of life?",
  "Can I be yours forever?",
  "Can I steal a lifetime of kisses from you?",
  "Would you want to wake up next to me every morning someday?",
  "Do you feel lucky to have me in your life?",
  "Would you choose me even on my worst days?",
  "Am I the first person you want to tell good news to?",
  "Would you kiss me right now if I were with you?",
  "Am I your favorite distraction?",
  "If I asked you to dance with me under the stars, would you say yes?",
  "If forever started today, would you spend it with me?",
];

const MAX_NOS = 3;

// ─── Utilities ────────────────────────────────────────────────────────────────
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max)); }

// ─── Floating Particle Component ─────────────────────────────────────────────
function Particle({ x, y, size, color, duration, delay, type = "circle" }) {
  const style = {
    position: "absolute",
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    height: size,
    background: color,
    borderRadius: type === "circle" ? "50%" : "0",
    opacity: 0,
    animation: `floatUp ${duration}s ${delay}s ease-out infinite`,
    pointerEvents: "none",
    filter: `blur(${size > 8 ? 1 : 0}px)`,
  };
  return <div style={style} />;
}

// ─── Heart SVG ────────────────────────────────────────────────────────────────
function Heart({ size = 24, color = "#ff4d6d", style = {}, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} className={className}>
      <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
    </svg>
  );
}

// ─── Floating Hearts Background ───────────────────────────────────────────────
function FloatingHearts({ count = 18 }) {
  const hearts = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand(0, 100),
      y: rand(10, 110),
      size: randInt(10, 32),
      duration: rand(6, 16),
      delay: rand(0, 8),
      opacity: rand(0.08, 0.35),
      color: ["#ff4d6d", "#ff758c", "#c77dff", "#ff6b9d", "#ffb3c6"][randInt(0, 5)],
    }))
  );

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {hearts.current.map((h) => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.x}%`,
            top: `${h.y}%`,
            opacity: 0,
            animation: `floatHeart ${h.duration}s ${h.delay}s ease-in-out infinite`,
          }}
        >
          <Heart size={h.size} color={h.color} />
        </div>
      ))}
    </div>
  );
}

// ─── Stars Background ─────────────────────────────────────────────────────────
function Stars({ count = 80 }) {
  const stars = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand(0, 100),
      y: rand(0, 100),
      size: rand(1, 3),
      duration: rand(2, 5),
      delay: rand(0, 4),
    }))
  );

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {stars.current.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            background: "#fff",
            borderRadius: "50%",
            opacity: 0,
            animation: `twinkle ${s.duration}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Burst Particles ──────────────────────────────────────────────────────────
function BurstEffect({ active, onDone }) {
  const particles = useRef(
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      angle: (i / 22) * 360,
      dist: rand(60, 130),
      size: rand(4, 10),
      color: ["#ff4d6d", "#ff758c", "#c77dff", "#ff6b9d", "#ffb3c6", "#fff", "#ffd6e0"][randInt(0, 7)],
    }))
  );

  useEffect(() => {
    if (active) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {particles.current.map((p) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * p.dist;
        const ty = Math.sin(rad) * p.dist;
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              width: p.size,
              height: p.size,
              background: p.color,
              borderRadius: "50%",
              animation: `burst 0.8s ease-out forwards`,
              "--tx": `${tx}px`,
              "--ty": `${ty}px`,
            }}
          />
        );
      })}
    </div>
  );
}

// ─── Rain Effect ──────────────────────────────────────────────────────────────
function Rain() {
  const drops = useRef(
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: rand(0, 100),
      duration: rand(0.7, 1.5),
      delay: rand(0, 2),
      height: rand(15, 35),
      opacity: rand(0.2, 0.5),
    }))
  );

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {drops.current.map((d) => (
        <div
          key={d.id}
          style={{
            position: "absolute",
            left: `${d.x}%`,
            top: "-40px",
            width: 1.5,
            height: d.height,
            background: `rgba(147, 197, 253, ${d.opacity})`,
            animation: `rainDrop ${d.duration}s ${d.delay}s linear infinite`,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}

// ─── Confetti ─────────────────────────────────────────────────────────────────
function Confetti({ active }) {
  const pieces = useRef(
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: rand(0, 100),
      size: rand(6, 14),
      color: ["#ff4d6d", "#ff758c", "#c77dff", "#ffd6e0", "#fff", "#ffb3c6", "#e7c6ff"][randInt(0, 7)],
      duration: rand(2, 4),
      delay: rand(0, 1.5),
      rotate: rand(0, 360),
    }))
  );

  if (!active) return null;

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 200, overflow: "hidden" }}>
      {pieces.current.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: "-20px",
            width: p.size,
            height: p.size * 0.4,
            background: p.color,
            borderRadius: 2,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confettiFall ${p.duration}s ${p.delay}s ease-in forwards`,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ current, total }) {
  const pct = ((current) / total) * 100;
  return (
    <div style={{ width: "100%", maxWidth: 400, margin: "0 auto 8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13, color: "rgba(255,182,193,0.8)" }}>
        <span>Question {current} of {total}</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 8, height: 6, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: "linear-gradient(90deg, #ff4d6d, #c77dff)",
            borderRadius: 8,
            transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
            boxShadow: "0 0 8px #ff4d6d88",
          }}
        />
      </div>
    </div>
  );
}

// ─── Glass Card ───────────────────────────────────────────────────────────────
function GlassCard({ children, style = {} }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.06)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: "1px solid rgba(255,255,255,0.15)",
      borderRadius: 28,
      boxShadow: "0 8px 60px rgba(255,77,109,0.15), inset 0 1px 0 rgba(255,255,255,0.12)",
      padding: "36px 32px",
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── Popup Modal ──────────────────────────────────────────────────────────────
function NoPopup({ onSure, onWait }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 500,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
      animation: "fadeIn 0.25s ease",
    }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(20,5,30,0.97) 0%, rgba(30,10,50,0.97) 100%)",
        border: "1px solid rgba(255,77,109,0.4)",
        borderRadius: 24,
        padding: "40px 36px",
        maxWidth: 340,
        width: "90%",
        textAlign: "center",
        boxShadow: "0 0 60px rgba(255,77,109,0.3)",
        animation: "popIn 0.3s cubic-bezier(.34,1.56,.64,1)",
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🥺</div>
        <h3 style={{ color: "#fff", fontSize: 22, fontWeight: 700, margin: "0 0 10px" }}>
          Are you really sure?
        </h3>
        <p style={{ color: "rgba(255,182,193,0.8)", fontSize: 15, margin: "0 0 28px", lineHeight: 1.6 }}>
          My heart is waiting for your answer...
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onWait} style={{
            padding: "12px 22px",
            borderRadius: 50,
            border: "1.5px solid rgba(199,125,255,0.5)",
            background: "rgba(199,125,255,0.15)",
            color: "#e7c6ff",
            fontSize: 15,
            cursor: "pointer",
            fontWeight: 600,
            transition: "all 0.2s",
          }}>❤️ Wait</button>
          <button onClick={onSure} style={{
            padding: "12px 22px",
            borderRadius: 50,
            border: "1.5px solid rgba(255,77,109,0.5)",
            background: "rgba(255,77,109,0.15)",
            color: "#ff4d6d",
            fontSize: 15,
            cursor: "pointer",
            fontWeight: 600,
            transition: "all 0.2s",
          }}>💔 Yes, I'm sure</button>
        </div>
      </div>
    </div>
  );
}

// ─── Love Letter ──────────────────────────────────────────────────────────────
function LoveLetter({ onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(12px)",
      animation: "fadeIn 0.3s ease",
    }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(20,5,35,0.98) 0%, rgba(35,5,55,0.98) 100%)",
        border: "1px solid rgba(255,77,109,0.35)",
        borderRadius: 28,
        padding: "48px 40px",
        maxWidth: 500,
        width: "92%",
        textAlign: "center",
        boxShadow: "0 0 80px rgba(199,125,255,0.25), 0 0 40px rgba(255,77,109,0.15)",
        animation: "unfoldLetter 0.6s cubic-bezier(.34,1.3,.64,1)",
        maxHeight: "85vh",
        overflowY: "auto",
      }}>
        <div style={{ fontSize: 42, marginBottom: 16 }}>💌</div>
        <h2 style={{ color: "#fff", fontSize: 24, fontWeight: 800, marginBottom: 20, background: "linear-gradient(90deg,#ff758c,#c77dff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          My Love Letter to You
        </h2>
        <div style={{ color: "rgba(255,210,220,0.85)", fontSize: 15.5, lineHeight: 1.85, textAlign: "left" }}>
          <p>My dearest,</p>
          <p>Every time I think of you, my heart does something it never did before — it feels at home.</p>
          <p>You are the reason I believe in magic. The way you laugh, the way you care, the way you exist in this world — it all feels like it was made just for me to find.</p>
          <p>I don't need a thousand lifetimes. I just need this one — with you, always with you.</p>
          <p>Thank you for saying yes. Thank you for choosing this. Thank you for being mine. ❤️</p>
          <p style={{ marginTop: 24, fontStyle: "italic", color: "#ffb3c6" }}>Forever yours,<br/>The one who loves you most 🌹</p>
        </div>
        <button onClick={onClose} style={{
          marginTop: 32,
          padding: "12px 30px",
          borderRadius: 50,
          border: "none",
          background: "linear-gradient(90deg, #ff4d6d, #c77dff)",
          color: "#fff",
          fontSize: 15,
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: "0 0 20px rgba(255,77,109,0.4)",
        }}>
          Close ❤️
        </button>
      </div>
    </div>
  );
}

// ─── CSS Keyframes injector ────────────────────────────────────────────────────
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&family=Inter:wght@400;500;600;700&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { overflow-x: hidden; }

      @keyframes floatHeart {
        0%   { opacity: 0; transform: translateY(0) scale(0.8) rotate(-10deg); }
        20%  { opacity: 1; }
        80%  { opacity: 0.6; }
        100% { opacity: 0; transform: translateY(-120px) scale(1.1) rotate(10deg); }
      }
      @keyframes twinkle {
        0%, 100% { opacity: 0; transform: scale(0.5); }
        50%      { opacity: 0.9; transform: scale(1.2); }
      }
      @keyframes floatUp {
        0%   { opacity: 0; transform: translateY(0); }
        30%  { opacity: 0.8; }
        100% { opacity: 0; transform: translateY(-80px); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to   { opacity: 1; }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to   { opacity: 0; }
      }
      @keyframes popIn {
        from { opacity: 0; transform: scale(0.7); }
        to   { opacity: 1; transform: scale(1); }
      }
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(40px) scale(0.97); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        15%      { transform: translateX(-10px); }
        30%      { transform: translateX(10px); }
        45%      { transform: translateX(-8px); }
        60%      { transform: translateX(8px); }
        75%      { transform: translateX(-4px); }
        90%      { transform: translateX(4px); }
      }
      @keyframes burst {
        from { opacity: 1; transform: translate(0, 0) scale(1); }
        to   { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0.2); }
      }
      @keyframes rainDrop {
        from { transform: translateY(-40px); opacity: 1; }
        to   { transform: translateY(110vh); opacity: 0.2; }
      }
      @keyframes confettiFall {
        0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
        80%  { opacity: 0.8; }
        100% { transform: translateY(105vh) rotate(540deg); opacity: 0; }
      }
      @keyframes unfoldLetter {
        from { opacity: 0; transform: scaleY(0.3) translateY(30px); }
        to   { opacity: 1; transform: scaleY(1) translateY(0); }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(255,77,109,0.4), 0 0 40px rgba(199,125,255,0.2); }
        50%      { box-shadow: 0 0 40px rgba(255,77,109,0.7), 0 0 80px rgba(199,125,255,0.4); }
      }
      @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        14%      { transform: scale(1.15); }
        28%      { transform: scale(1); }
        42%      { transform: scale(1.08); }
        56%      { transform: scale(1); }
      }
      @keyframes gradientShift {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes notifSlide {
        from { opacity: 0; transform: translateY(-20px) scale(0.95); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes firework {
        0%   { opacity: 1; transform: translate(0, 0) scale(1); }
        100% { opacity: 0; transform: translate(var(--fx), var(--fy)) scale(0); }
      }
      @keyframes rosePetal {
        0%   { opacity: 0; transform: translateY(-20px) rotate(0deg); }
        10%  { opacity: 0.8; }
        90%  { opacity: 0.5; }
        100% { opacity: 0; transform: translateY(110vh) rotate(360deg) translateX(40px); }
      }

      .btn-yes {
        background: linear-gradient(135deg, #ff4d6d, #ff758c);
        border: none;
        border-radius: 50px;
        color: #fff;
        font-size: 18px;
        font-weight: 700;
        padding: 16px 40px;
        cursor: pointer;
        letter-spacing: 0.5px;
        transition: transform 0.15s, box-shadow 0.15s;
        box-shadow: 0 4px 24px rgba(255,77,109,0.45);
        font-family: 'Inter', sans-serif;
      }
      .btn-yes:hover {
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 8px 36px rgba(255,77,109,0.6);
      }
      .btn-yes:active { transform: scale(0.97); }

      .btn-no {
        background: rgba(255,255,255,0.07);
        border: 1.5px solid rgba(255,255,255,0.2);
        border-radius: 50px;
        color: rgba(255,182,193,0.8);
        font-size: 18px;
        font-weight: 600;
        padding: 16px 40px;
        cursor: pointer;
        transition: transform 0.15s, border-color 0.15s, color 0.15s;
        font-family: 'Inter', sans-serif;
      }
      .btn-no:hover {
        border-color: rgba(255,77,109,0.5);
        color: #ff4d6d;
        transform: translateY(-2px);
      }
      .btn-no.shaking { animation: shake 0.5s ease; }
      .btn-no.red-flash { border-color: #ff4d6d; color: #ff4d6d; background: rgba(255,77,109,0.1); }

      .start-btn {
        background: linear-gradient(135deg, #ff4d6d 0%, #c77dff 100%);
        background-size: 200% 200%;
        animation: gradientShift 3s ease infinite, pulseGlow 2s ease-in-out infinite;
        border: none;
        border-radius: 50px;
        color: #fff;
        font-size: 20px;
        font-weight: 700;
        padding: 20px 56px;
        cursor: pointer;
        letter-spacing: 1px;
        font-family: 'Inter', sans-serif;
        transition: transform 0.2s;
      }
      .start-btn:hover { transform: scale(1.07); }
      .start-btn:active { transform: scale(0.97); }

      .question-card {
        animation: slideUp 0.5s cubic-bezier(.34,1.2,.64,1);
      }
      .screen-shake { animation: shake 0.5s ease; }
    `}</style>
  );
}

// ─── Fireworks ────────────────────────────────────────────────────────────────
function Fireworks() {
  const sparks = useRef(
    Array.from({ length: 40 }, (_, i) => {
      const angle = (i / 40) * 360;
      const dist = rand(60, 150);
      const rad = (angle * Math.PI) / 180;
      return {
        id: i,
        x: rand(10, 90),
        y: rand(10, 60),
        fx: Math.cos(rad) * dist,
        fy: Math.sin(rad) * dist,
        color: ["#ff4d6d", "#c77dff", "#ffb3c6", "#fff", "#ffd6e0"][randInt(0, 5)],
        size: rand(4, 8),
        duration: rand(0.8, 1.4),
        delay: rand(0, 2),
      };
    })
  );
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 150, overflow: "hidden" }}>
      {sparks.current.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            background: s.color,
            borderRadius: "50%",
            "--fx": `${s.fx}px`,
            "--fy": `${s.fy}px`,
            animation: `firework ${s.duration}s ${s.delay}s ease-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Rose Petals ──────────────────────────────────────────────────────────────
function RosePetals() {
  const petals = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: rand(0, 100),
      duration: rand(4, 9),
      delay: rand(0, 4),
      size: rand(10, 22),
      rotate: rand(0, 360),
    }))
  );
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 10, overflow: "hidden" }}>
      {petals.current.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: "-30px",
            width: p.size,
            height: p.size * 0.6,
            background: "linear-gradient(135deg, #ff758c, #ffb3c6)",
            borderRadius: "50% 0 50% 0",
            transform: `rotate(${p.rotate}deg)`,
            opacity: 0,
            animation: `rosePetal ${p.duration}s ${p.delay}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────

function LandingPage({ onStart }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const handleStart = () => {
    setLeaving(true);
    setTimeout(onStart, 700);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      zIndex: 2,
      opacity: leaving ? 0 : visible ? 1 : 0,
      transform: leaving ? "scale(1.06)" : "scale(1)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{ textAlign: "center", padding: "24px 20px" }}>
        <div style={{
          fontSize: 72,
          marginBottom: 16,
          animation: "heartbeat 1.5s ease-in-out infinite",
          display: "inline-block",
        }}>❤️</div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(38px, 7vw, 68px)",
          fontWeight: 800,
          color: "#fff",
          marginBottom: 12,
          background: "linear-gradient(90deg, #ff758c, #fff, #c77dff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.15,
        }}>
          Ready?
        </h1>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          color: "rgba(255,210,220,0.85)",
          fontSize: "clamp(16px, 3vw, 20px)",
          maxWidth: 420,
          margin: "0 auto 44px",
          lineHeight: 1.7,
          fontWeight: 400,
        }}>
          Click <em>Start</em> if you're ready to answer some questions<br />
          from your boyfriend 💕
        </p>

        <button className="start-btn" onClick={handleStart}>
          ✨ Start
        </button>

        <p style={{
          marginTop: 28,
          color: "rgba(255,182,193,0.4)",
          fontSize: 13,
          fontFamily: "'Inter', sans-serif",
          letterSpacing: 0.5,
        }}>
          Made with love, just for you 🌹
        </p>
      </div>
    </div>
  );
}

// ─── Question Page ────────────────────────────────────────────────────────────
function QuestionPage({ question, index, total, onYes, onNo }) {
  const [showPopup, setShowPopup] = useState(false);
  const [noShaking, setNoShaking] = useState(false);
  const [noRed, setNoRed] = useState(false);
  const [shakeScreen, setShakeScreen] = useState(false);
  const [burst, setBurst] = useState(false);
  const [key, setKey] = useState(0);
  const [bgFlash, setBgFlash] = useState(false);

  // Re-animate on question change
  useEffect(() => { setKey((k) => k + 1); setBurst(false); }, [question]);

  const handleYes = () => {
    setBurst(true);
  };

  const handleBurstDone = useCallback(() => {
    setBurst(false);
    onYes();
  }, [onYes]);

  const handleNo = () => {
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    setNoShaking(true);
    setNoRed(true);
    setShakeScreen(true);
    setBgFlash(true);
    setTimeout(() => { setNoShaking(false); setNoRed(false); setShakeScreen(false); setBgFlash(false); }, 600);
    setTimeout(() => setShowPopup(true), 200);
  };

  const handleSure = () => { setShowPopup(false); onNo(); };
  const handleWait = () => setShowPopup(false);

  const isLast = index === total;
  const isSecondToLast = index === total - 1;

  return (
    <>
      <BurstEffect active={burst} onDone={handleBurstDone} />
      {showPopup && <NoPopup onSure={handleSure} onWait={handleWait} />}
      {bgFlash && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(255,0,50,0.12)",
          zIndex: 80, pointerEvents: "none", animation: "fadeOut 0.6s ease forwards",
        }} />
      )}

      <div
        className={shakeScreen ? "screen-shake" : ""}
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          padding: "20px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 520 }} key={key} className="question-card">
          <ProgressBar current={index} total={total} />

          {isSecondToLast && (
            <div style={{
              marginBottom: 20,
              padding: "14px 20px",
              borderRadius: 16,
              background: "linear-gradient(90deg, rgba(255,77,109,0.12), rgba(199,125,255,0.12))",
              border: "1px solid rgba(199,125,255,0.25)",
              textAlign: "center",
              fontSize: 14,
              color: "#e7c6ff",
              animation: "notifSlide 0.5s ease",
              fontFamily: "'Inter', sans-serif",
            }}>
              ✨ You're almost there... Just one more question! ❤️
            </div>
          )}

          <GlassCard>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 20, animation: "heartbeat 1.5s ease-in-out infinite" }}>
                💫
              </div>

              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(20px, 4.5vw, 28px)",
                color: "#fff",
                lineHeight: 1.5,
                marginBottom: 36,
                fontWeight: 700,
                textShadow: "0 0 30px rgba(255,77,109,0.3)",
              }}>
                {question}
              </p>

              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <button className="btn-yes" onClick={handleYes}>
                  ❤️ Yes
                </button>
                <button
                  className={`btn-no${noShaking ? " shaking" : ""}${noRed ? " red-flash" : ""}`}
                  onClick={handleNo}
                >
                  💔 No
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}

// ─── Sad Ending ───────────────────────────────────────────────────────────────
function SadEnding({ onRestart }) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      zIndex: 2,
      padding: "24px",
      animation: "fadeIn 1s ease",
    }}>
      <Rain />
      <div style={{ textAlign: "center", maxWidth: 480, width: "100%" }}>
        <div style={{ fontSize: 64, marginBottom: 20, filter: "grayscale(0.3)" }}>💔</div>
        <GlassCard style={{ border: "1px solid rgba(100,100,130,0.25)", background: "rgba(10,5,20,0.5)" }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(22px, 5vw, 32px)",
            color: "#c8b8d8",
            marginBottom: 16,
            fontWeight: 800,
          }}>
            It's okay...
          </h2>
          <p style={{
            color: "rgba(200,184,216,0.75)",
            fontSize: 16,
            lineHeight: 1.8,
            marginBottom: 32,
            fontFamily: "'Inter', sans-serif",
          }}>
            "Even if some answers hurt,<br />
            I'll always care about you. ❤️"
          </p>
          <button
            className="start-btn"
            onClick={onRestart}
            style={{ background: "linear-gradient(135deg, #6b6b8c, #9d8fbd)" }}
          >
            🔄 Try Again
          </button>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Happy Ending ─────────────────────────────────────────────────────────────
function HappyEnding() {
  const [showLetter, setShowLetter] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => { setTimeout(() => setShowConfetti(false), 5000); }, []);

  return (
    <>
      <Fireworks />
      <RosePetals />
      <Confetti active={showConfetti} />
      {showLetter && <LoveLetter onClose={() => setShowLetter(false)} />}

      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 2,
        padding: "24px",
        animation: "fadeIn 1s ease",
      }}>
        <div style={{ textAlign: "center", maxWidth: 540, width: "100%" }}>
          <div style={{ fontSize: 64, marginBottom: 8, animation: "heartbeat 1.2s ease-in-out infinite" }}>❤️</div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(26px, 6vw, 44px)",
            fontWeight: 800,
            background: "linear-gradient(90deg, #ff758c, #fff, #c77dff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
            lineHeight: 1.2,
          }}>
            You Said Yes to Everything
          </h1>

          <div style={{ fontSize: 28, marginBottom: 28, letterSpacing: 4 }}>❤️ ❤️ ❤️</div>

          <GlassCard style={{ boxShadow: "0 8px 80px rgba(255,77,109,0.25), inset 0 1px 0 rgba(255,255,255,0.15)" }}>
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(17px, 3.5vw, 22px)",
              color: "#fff",
              lineHeight: 1.7,
              marginBottom: 12,
              fontStyle: "italic",
            }}>
              "You just made my heart the happiest<br />it's ever been."
            </p>
            <p style={{
              color: "rgba(255,210,220,0.75)",
              fontSize: 15,
              lineHeight: 1.7,
              marginBottom: 32,
              fontFamily: "'Inter', sans-serif",
            }}>
              Thank you for choosing me today, tomorrow,<br />and in every lifetime. 🌹
            </p>

            <button
              className="start-btn"
              onClick={() => setShowLetter(true)}
              style={{ fontSize: 16, padding: "16px 40px" }}
            >
              💌 Open My Love Letter
            </button>
          </GlassCard>
        </div>
      </div>
    </>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState("landing"); // landing | questions | sad | happy
  const [qIndex, setQIndex] = useState(0);
  const [noCount, setNoCount] = useState(0);

  const handleStart = () => { setPhase("questions"); setQIndex(0); setNoCount(0); };

  const handleYes = useCallback(() => {
    if (qIndex + 1 >= QUESTIONS.length) {
      setPhase("happy");
    } else {
      setQIndex((i) => i + 1);
    }
  }, [qIndex]);

  const handleNo = useCallback(() => {
    const newNo = noCount + 1;
    setNoCount(newNo);
    if (newNo >= MAX_NOS) {
      setPhase("sad");
    } else if (qIndex + 1 >= QUESTIONS.length) {
      setPhase("happy");
    } else {
      setQIndex((i) => i + 1);
    }
  }, [noCount, qIndex]);

  const handleRestart = () => { setPhase("landing"); setQIndex(0); setNoCount(0); };

  const bg = phase === "sad"
    ? "radial-gradient(ellipse at 50% 0%, #1a0a2e 0%, #0a0514 50%, #0d0815 100%)"
    : "radial-gradient(ellipse at 30% 20%, #2d0a3e 0%, #0f0520 40%, #140a1e 100%)";

  return (
    <>
      <GlobalStyles />
      <div style={{
        minHeight: "100vh",
        background: bg,
        position: "relative",
        fontFamily: "'Inter', sans-serif",
        overflowX: "hidden",
        transition: "background 1.5s ease",
      }}>
        <Stars />
        <FloatingHearts count={phase === "sad" ? 0 : 16} />

        {phase === "landing" && <LandingPage onStart={handleStart} />}

        {phase === "questions" && (
          <QuestionPage
            key={qIndex}
            question={QUESTIONS[qIndex]}
            index={qIndex + 1}
            total={QUESTIONS.length}
            onYes={handleYes}
            onNo={handleNo}
          />
        )}

        {phase === "sad" && <SadEnding onRestart={handleRestart} />}
        {phase === "happy" && <HappyEnding />}
      </div>
    </>
  );
}
