import { useState, useEffect, useRef, useCallback } from "react";

const WINE = "#1a0810";
const WINE3 = "#3d1a28";
const ROSE = "#c9788a";
const BLUSH = "#f5c8d4";
const CREAM = "#fdf6f0";
const PETAL = "#e8c4cc";
const GOLD = "#d4a050";
const DEEP = "#5a2a38";
const PIN_CODE = "1128";

const FONT_SERIF = "'Playfair Display', Georgia, serif";
const FONT_SANS = "'Inter', system-ui, sans-serif";

const memories = [
  {
    emoji: "🌅",
    media: "/our-first-time-memories.jpg",
    type: "image",
    date: "The very beginning",
    text: "The moment I saw you, something in me shifted. I didn't know it then — but that was the best day of my life.",
  },
  {
    emoji: "🌙",
    media: "/late-night-memories.mp4",
    type: "video",
    date: "Late night conversations",
    text: "We talked about everything and nothing for hours. I never wanted those nights to end.",
  },
  {
    emoji: "✈️",
    media: "/first-adventure-memories.jpg",
    type: "image",
    date: "Our first adventure",
    text: "I knew then — wherever life takes me, I want you beside me. Always and every time.",
  },
  {
    emoji: "🍜",
    media: null,
    type: null,
    date: "Our first meal together",
    text: "You stole food off my plate and pretended you didn't. I fell a little more in love right then.",
  },
  {
    emoji: "🌧️",
    media: "/rainy-days-memories.jpg",
    type: "image",
    date: "Stuck inside together",
    text: "A rainy day became one of my favourite memories. You turn the ordinary into something I never want to forget.",
  },
  {
    emoji: "💫",
    media: "/today-memories.jpg",
    type: "image",
    date: "Right now, today",
    text: "I am the luckiest person alive. Today I get to celebrate the most beautiful soul I know. Happy birthday, my Gift.",
  },
];

const timelineEvents = [
  {
    icon: "✨",
    date: "The beginning",
    event: "We met",
    desc: "And nothing was ever the same again. Some people arrive and rearrange everything.",
  },
  {
    icon: "💬",
    date: "Early days",
    event: "Our first real talk",
    desc: "I realised you were different — someone I could talk to for hours and still not want to stop.",
  },
  {
    icon: "🫶",
    date: "Growing closer",
    event: "We became us",
    desc: "Between the laughs and the late nights, I stopped imagining a future without you.",
  },
  {
    icon: "🌪️",
    date: "The hard moments",
    event: "We stayed anyway",
    desc: "We argued. We grew. We came back. That is how I know this is real.",
  },
  {
    icon: "🌹",
    date: "Today",
    event: "Your birthday",
    desc: "And I am still falling. Still choosing you. Every single day.",
  },
];

const promises = [
  "To love you through the messy, imperfect, real moments",
  "To communicate better — not shut down, not shut you out",
  "To be prouder of you, louder and more often",
  "To never take your love for granted again",
  "To fight for us, not with you",
  "To grow every day into the partner you deserve",
];

const quizData = [
  {
    q: "What does Joshua say is your most powerful quality?",
    opts: [
      "Your beauty",
      "The way you love fiercely",
      "Your patience",
      "Your humor",
    ],
    correct: 1,
    res: "The way you love is unmatched. It's a gift in itself. 💕",
  },
  {
    q: "What does Joshua want to give you most in the world?",
    opts: [
      "A trip abroad",
      "Flowers every day",
      "Everything you've ever wanted",
      "More time together",
    ],
    correct: 2,
    res: "All of it. Every piece. You deserve it all, Gift. ✨",
  },
  {
    q: "What is his biggest promise?",
    opts: [
      "To be perfect",
      "To never mess up again",
      "To love you and keep growing",
      "To always agree with you",
    ],
    correct: 2,
    res: "Not perfection — growth. Love. And choosing you every day. 🌹",
  },
  {
    q: "How does he feel when he's hurt you?",
    opts: [
      "He brushes it off",
      "He hates himself for it",
      "He moves on quickly",
      "He forgets easily",
    ],
    correct: 1,
    res: "Every time. He carries it. Because you never deserved that pain. 💔",
  },
];

const wishes = [
  "That every morning this year brings something beautiful to smile about.",
  "That you always know how deeply, completely you are loved.",
  "That your dreams chase you back as hard as you chase them.",
  "That you never forget how rare and extraordinary you are.",
  "That this birthday marks the beginning of your best chapter yet.",
  "That every door you knock on this year opens wide for you.",
  "That you laugh until your stomach hurts at least once a week.",
  "That people treat you with the same tenderness you give them.",
  "That peace finds you easily this year.",
  "That you celebrate yourself as much as the world deserves to celebrate you.",
  "That you know — on your hardest days — you are never alone.",
  "That your heart stays soft even when the world isn't kind.",
];

const galleryItems = [
  {
    video: "/Snapchat-889307868.mp4",
    emoji: "💞",
    cap: "us being us — I'd rewatch this forever 🥰",
  },
  {
    video: "/VID-20251126-WA0031.mp4",
    emoji: "💋",
    cap: "this moment. this exact moment. I love us so much.",
  },
  {
    video: "/VID-20251209-WA0170.mp4",
    emoji: "🌹",
    cap: "you make everything look like a movie scene 🎬",
  },
  {
    video: "/VID-20251209-WA0175.mp4",
    emoji: "💜",
    cap: "I keep coming back to this one. you're everything. 🌹",
  },
  {
    video: "/VID-20260204-WA0142.mp4",
    emoji: "🤍",
    cap: "proof that the best things in my life have your name on them 💕",
  },
  {
    video: "/VID-20260202-WA0030.mp4",
    emoji: "💗",
    cap: "every random video of us is my favourite video of us ✨",
  },
];

const loveThings = [
  "The way you laugh with your whole body",
  "How you always know when something's wrong",
  "Your voice when you're half asleep",
  "The face you make when you're pretending not to smile",
  "How fiercely you love the people you love",
  "The way you smell — I could live in that smell",
  "Your hands. God, your hands.",
  "How you make every room warmer just by being in it",
  "The way you say my name",
  "Your brain — the way you think, the way you see things",
  "How soft you are when it's just us",
  "Every single version of you I've ever met",
];

const moods = [
  {
    emoji: "🥺",
    label: "soft & emotional",
    msg: "Baby. You're going to make me cry. I love you so much it hurts sometimes. The good kind. 🌹",
  },
  {
    emoji: "😭",
    label: "full sobbing mode",
    msg: "Okay I'm not sorry. You deserve to feel this. Every tear is proof of how real this is. 💕",
  },
  {
    emoji: "😊",
    label: "happy & warm",
    msg: "That smile. That's everything. You being happy is literally my favourite thing in the world. ✨",
  },
  {
    emoji: "🥰",
    label: "in love & floating",
    msg: "Same. I'm floating too. You do that to me and you don't even try. 🌸",
  },
  {
    emoji: "😤",
    label: "pretending not to cry",
    msg: "I SEE YOU. Stop being tough. You're allowed to feel loved. Let it in. 💞",
  },
  {
    emoji: "🤭",
    label: "shy & blushing",
    msg: "Stop being cute. Actually no — never stop. You're adorable and I'm obsessed. 😭🌹",
  },
];

const secretPhotos = [
  { label: "photo 1 — replace with your favourite of us", slot: "📸" },
  { label: "photo 2 — the one that makes you smile every time", slot: "🖼️" },
  { label: "photo 3 — just for us, no one else", slot: "💌" },
];

// ─── PETAL ANIMATION ──────────────────────────────────────────────────────────
function PetalCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const petals = Array.from({ length: 22 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 3 + Math.random() * 5,
      speed: 0.3 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.5,
      opacity: 0.2 + Math.random() * 0.35,
      wobble: Math.random() * 0.02,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#e8c4cc";
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size, p.size * 1.7, p.angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        p.y += p.speed;
        p.x += p.drift;
        p.angle += p.wobble;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.45,
      }}
    />
  );
}

// ─── COUNTDOWN ────────────────────────────────────────────────────────────────
function useCountdown() {
  const [time, setTime] = useState({});
  useEffect(() => {
    const calc = () => {
      const target = new Date("2026-06-28T00:00:00");
      const diff = target - new Date();
      if (diff <= 0)
        return setTime({ days: 0, hrs: 0, mins: 0, secs: 0, done: true });
      setTime({
        days: Math.floor(diff / 86400000),
        hrs: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const swipeBtnStyle = {
  width: 48,
  height: 48,
  borderRadius: "50%",
  border: `0.5px solid ${PETAL}`,
  background: CREAM,
  fontSize: 18,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const pinKeyStyle = {
  background: "rgba(245,200,212,0.07)",
  border: `0.5px solid rgba(201,120,138,0.25)`,
  borderRadius: 12,
  padding: "16px",
  fontSize: 22,
  color: BLUSH,
  cursor: "pointer",
  fontFamily: FONT_SERIF,
  transition: "background 0.2s",
};

function SectionLabel({ children }) {
  return (
    <p
      style={{
        fontFamily: FONT_SANS,
        fontSize: 10,
        letterSpacing: "0.18em",
        color: ROSE,
        marginBottom: 10,
        textTransform: "uppercase",
      }}>
      {children}
    </p>
  );
}

function NextBtn({ onClick, label = "Continue →" }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: ROSE,
        border: "none",
        borderRadius: 30,
        padding: "14px 36px",
        fontFamily: FONT_SANS,
        fontSize: 14,
        color: "#fff",
        cursor: "pointer",
        letterSpacing: "0.04em",
        transition: "opacity 0.2s",
        fontWeight: 500,
      }}
      onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
      onMouseLeave={(e) => (e.target.style.opacity = "1")}>
      {label}
    </button>
  );
}

function ProgressDots({ total, current }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 5,
        justifyContent: "center",
        padding: "12px 0 8px",
        flexWrap: "wrap",
        maxWidth: 300,
        margin: "0 auto",
      }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === current ? 20 : 6,
            height: 6,
            borderRadius: 3,
            background:
              i < current
                ? ROSE
                : i === current
                  ? BLUSH
                  : "rgba(201,120,138,0.2)",
            transition: "all 0.35s",
          }}
        />
      ))}
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────

function PageHero({ onNext }) {
  const time = useCountdown();
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}>
      <div
        style={{
          fontSize: 56,
          marginBottom: 16,
          animation: "pulse 2s infinite",
        }}>
        🌸
      </div>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 11,
          letterSpacing: "0.2em",
          color: ROSE,
          marginBottom: 12,
          textTransform: "uppercase",
        }}>
        a love letter in a website
      </p>
      <h1
        style={{
          fontFamily: FONT_SERIF,
          fontSize: "clamp(38px,10vw,64px)",
          color: BLUSH,
          lineHeight: 1.15,
          marginBottom: 8,
          fontWeight: 400,
        }}>
        Happy Birthday,
        <br />
        <em style={{ color: ROSE }}>Gift</em> ✨
      </h1>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 14,
          color: "rgba(245,200,212,0.55)",
          marginBottom: 36,
          letterSpacing: "0.06em",
        }}>
        from Joshua, with everything I have
      </p>
      <div
        style={{
          display: "flex",
          gap: 10,
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 40,
        }}>
        {time.done ? (
          <div style={{ fontFamily: FONT_SERIF, fontSize: 28, color: BLUSH }}>
            🎉 It's your day! 🎉
          </div>
        ) : (
          [
            ["days", time.days],
            ["hours", time.hrs],
            ["mins", time.mins],
            ["secs", time.secs],
          ].map(([label, val]) => (
            <div
              key={label}
              style={{
                background: "rgba(245,200,212,0.07)",
                border: `0.5px solid rgba(201,120,138,0.3)`,
                borderRadius: 14,
                padding: "12px 16px",
                minWidth: 64,
                textAlign: "center",
              }}>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 28,
                  color: BLUSH,
                  fontWeight: 400,
                }}>
                {String(val ?? "--").padStart(2, "0")}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 9,
                  color: ROSE,
                  letterSpacing: "0.12em",
                  marginTop: 2,
                }}>
                {label.toUpperCase()}
              </div>
            </div>
          ))
        )}
      </div>
      <NextBtn onClick={onNext} label="Open your gift →" />
    </div>
  );
}

function PageMoments({ onNext }) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const [offset, setOffset] = useState(0);

  const go = useCallback((direction) => {
    setDir(direction);
    setTimeout(() => {
      setIdx((i) => (i + 1) % memories.length);
      setDir(null);
      setOffset(0);
    }, 320);
  }, []);

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    setDragging(true);
  };
  const onTouchMove = (e) => {
    if (dragging) setOffset(e.touches[0].clientX - startX.current);
  };
  const onTouchEnd = () => {
    if (Math.abs(offset) > 60) go(offset < 0 ? "left" : "right");
    else setOffset(0);
    setDragging(false);
  };

  const card = memories[idx];
  const nextCard = memories[(idx + 1) % memories.length];
  const cardTransform =
    dir === "left"
      ? "translateX(-110%) rotate(-12deg)"
      : dir === "right"
        ? "translateX(110%) rotate(12deg)"
        : dragging
          ? `translateX(${offset}px) rotate(${offset * 0.04}deg)`
          : "translateX(0) rotate(0)";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>our moments together</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 32,
          color: BLUSH,
          marginBottom: 6,
          fontWeight: 400,
          textAlign: "center",
        }}>
        Swipe through us
      </h2>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 12,
          color: "rgba(201,120,138,0.6)",
          marginBottom: 32,
          letterSpacing: "0.06em",
        }}>
        swipe left or right to explore
      </p>
      <div
        style={{
          position: "relative",
          width: 280,
          height: 360,
          marginBottom: 20,
        }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "scale(0.93) translateY(10px)",
            borderRadius: 20,
            background: CREAM,
            border: `0.5px solid ${PETAL}`,
            opacity: 0.5,
            zIndex: 0,
          }}>
          <div
            style={{
              height: 220,
              background: "linear-gradient(135deg,#d4a0ac,#b07880)",
              borderRadius: "20px 20px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
            }}>
            {nextCard.emoji}
          </div>
        </div>
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            cursor: "grab",
            transition: dir
              ? "transform 0.32s cubic-bezier(0.4,0,0.2,1), opacity 0.32s"
              : dragging
                ? "none"
                : "transform 0.25s",
            transform: cardTransform,
            opacity: dir ? 0 : 1,
            borderRadius: 20,
            background: CREAM,
            border: `0.5px solid ${PETAL}`,
            overflow: "hidden",
          }}>
          <div
            style={{
              height: 220,
              background: "linear-gradient(135deg,#e8c4cc,#d4a0ac)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 64,
              overflow: "hidden",
              borderRadius: "20px 20px 0 0",
            }}>
            {card.type === "image" ? (
              <img
                src={card.media}
                alt={card.date}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : card.type === "video" ? (
              <video
                src={card.media}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span>{card.emoji}</span>
            )}
          </div>
          <div style={{ padding: "18px 20px" }}>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 10,
                color: ROSE,
                letterSpacing: "0.1em",
                marginBottom: 6,
                textTransform: "uppercase",
              }}>
              {card.date}
            </p>
            <p
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 15,
                color: DEEP,
                lineHeight: 1.6,
                fontStyle: "italic",
              }}>
              {card.text}
            </p>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 8 }}>
        <button onClick={() => go("left")} style={swipeBtnStyle}>
          ✕
        </button>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {memories.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === idx ? 18 : 6,
                height: 6,
                borderRadius: 3,
                background: i === idx ? ROSE : "rgba(201,120,138,0.25)",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
        <button
          onClick={() => go("right")}
          style={{ ...swipeBtnStyle, color: ROSE, borderColor: ROSE }}>
          ♡
        </button>
      </div>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 11,
          color: "rgba(201,120,138,0.45)",
          marginBottom: 32,
        }}>
        {idx + 1} of {memories.length}
      </p>
      <NextBtn onClick={onNext} />
    </div>
  );
}

function PageTimeline({ onNext }) {
  const [visible, setVisible] = useState([]);
  useEffect(() => {
    timelineEvents.forEach((_, i) =>
      setTimeout(() => setVisible((v) => [...v, i]), 300 + i * 200),
    );
  }, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>how we became us</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 32,
          color: BLUSH,
          marginBottom: 40,
          fontWeight: 400,
          textAlign: "center",
        }}>
        Our Story
      </h2>
      <div style={{ width: "100%", maxWidth: 420 }}>
        {timelineEvents.map((ev, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 16,
              marginBottom: 28,
              opacity: visible.includes(i) ? 1 : 0,
              transform: visible.includes(i)
                ? "translateX(0)"
                : "translateX(-24px)",
              transition: "all 0.55s ease",
            }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flexShrink: 0,
              }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(201,120,138,0.15)",
                  border: `1px solid rgba(201,120,138,0.4)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                }}>
                {ev.icon}
              </div>
              {i < timelineEvents.length - 1 && (
                <div
                  style={{
                    width: 1,
                    flex: 1,
                    minHeight: 32,
                    background: "rgba(201,120,138,0.2)",
                    marginTop: 4,
                  }}
                />
              )}
            </div>
            <div style={{ paddingTop: 6 }}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 10,
                  color: ROSE,
                  letterSpacing: "0.1em",
                  marginBottom: 3,
                  textTransform: "uppercase",
                }}>
                {ev.date}
              </p>
              <p
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 17,
                  color: BLUSH,
                  marginBottom: 4,
                }}>
                {ev.event}
              </p>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 13,
                  color: "rgba(245,200,212,0.6)",
                  lineHeight: 1.6,
                }}>
                {ev.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
      <NextBtn onClick={onNext} />
    </div>
  );
}

function PageLetter({ onNext }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    setTimeout(() => setRevealed(true), 200);
  }, []);
  const paras = [
    "Before you, I didn't know what it felt like to wake up and have a reason to smile that had nothing to do with myself. You changed that. Quietly — the way morning light fills a room — you filled mine.",
    "You are the most beautiful thing that has ever happened to me. Not just in the way you look, but in the way you exist. The way you laugh. The way you care. The way you love, even when love isn't easy.",
    "I want to give you the world. Not because I have to — because you deserve it. Every single piece of it. And every day I am learning, growing, becoming the man you need me to be.",
    "On this day, your birthday, I want you to know: you are seen. You are valued. You are deeply, completely loved.",
  ];
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "60px 28px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>a letter from Joshua</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: "clamp(28px,7vw,42px)",
          color: BLUSH,
          marginBottom: 28,
          fontWeight: 400,
          lineHeight: 1.3,
        }}>
        My Gift,
        <br />
        you are everything.
      </h2>
      {paras.map((p, i) => (
        <p
          key={i}
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 15,
            color: "rgba(245,200,212,0.8)",
            lineHeight: 1.9,
            marginBottom: 18,
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0)" : "translateY(12px)",
            transition: `all 0.6s ease ${0.2 + i * 0.15}s`,
            fontStyle: "italic",
          }}>
          {p}
        </p>
      ))}
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 20,
          color: ROSE,
          marginTop: 16,
          fontStyle: "italic",
        }}>
        — Joshua 🌹
      </p>
      <div style={{ marginTop: 36, width: "100%" }}>
        <NextBtn onClick={onNext} />
      </div>
    </div>
  );
}

function PageApology({ onNext }) {
  const [checked, setChecked] = useState([]);
  const toggleCheck = (i) =>
    setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
      }}>
      <div
        style={{
          fontSize: 48,
          marginBottom: 20,
          animation: "heartbeat 1.6s infinite",
        }}>
        💔
      </div>
      <SectionLabel>from the deepest part of me</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: "clamp(24px,6vw,36px)",
          color: BLUSH,
          marginBottom: 24,
          fontWeight: 400,
          lineHeight: 1.35,
        }}>
        I know I haven't always
        <br />
        been enough.
      </h2>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 14,
          color: "rgba(245,200,212,0.7)",
          lineHeight: 1.9,
          marginBottom: 14,
          maxWidth: 400,
          textAlign: "left",
        }}>
        I've made mistakes. I've said things I didn't mean, done things I
        regret, and there have been moments where I let you down when you
        deserved to be held up. I carry those moments.
      </p>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 14,
          color: "rgba(245,200,212,0.7)",
          lineHeight: 1.9,
          marginBottom: 14,
          maxWidth: 400,
          textAlign: "left",
        }}>
        Every time I hurt you — every single time — I hated myself for it.
        Because you have never deserved pain from someone who loves you. And I
        love you. Deeply. Even when I showed it poorly.
      </p>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 15,
          color: BLUSH,
          lineHeight: 1.9,
          marginBottom: 28,
          maxWidth: 400,
          textAlign: "left",
        }}>
        I am not perfect. But I am yours. And I promise I am working on being
        the person worthy of the love you give me.
      </p>
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "rgba(245,200,212,0.05)",
          border: `0.5px solid rgba(201,120,138,0.25)`,
          borderRadius: 18,
          padding: "20px 20px 24px",
          marginBottom: 32,
          textAlign: "left",
        }}>
        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: 10,
            color: ROSE,
            letterSpacing: "0.14em",
            marginBottom: 16,
            textTransform: "uppercase",
          }}>
          tap each promise — hold me to these
        </p>
        {promises.map((p, i) => (
          <div
            key={i}
            onClick={() => toggleCheck(i)}
            style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              marginBottom: 12,
              cursor: "pointer",
            }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                border: `1.5px solid ${checked.includes(i) ? ROSE : "rgba(201,120,138,0.3)"}`,
                background: checked.includes(i)
                  ? "rgba(201,120,138,0.2)"
                  : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "all 0.25s",
                marginTop: 1,
              }}>
              {checked.includes(i) && (
                <span style={{ color: ROSE, fontSize: 12 }}>✓</span>
              )}
            </div>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 13,
                color: checked.includes(i) ? BLUSH : "rgba(245,200,212,0.65)",
                lineHeight: 1.55,
                transition: "color 0.25s",
              }}>
              {p}
            </p>
          </div>
        ))}
        {checked.length === promises.length && (
          <p
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 13,
              color: ROSE,
              fontStyle: "italic",
              textAlign: "center",
              marginTop: 8,
            }}>
            You've accepted every promise. I will not let you down. 🌹
          </p>
        )}
      </div>
      <NextBtn onClick={onNext} />
    </div>
  );
}

function PageCake({ onNext }) {
  const [lit, setLit] = useState([true, true, true, true, true]);
  const [confetti, setConfetti] = useState([]);
  const allOut = lit.every((l) => !l);

  const blowOut = (i) => {
    if (!lit[i]) return;
    const next = [...lit];
    next[i] = false;
    setLit(next);
    if (next.every((l) => !l)) {
      const pieces = Array.from({ length: 30 }, (_, k) => ({
        id: k,
        x: 30 + Math.random() * 40,
        color: [BLUSH, ROSE, GOLD, PETAL, "#ffffff"][k % 5],
        delay: Math.random() * 0.3,
        dur: 0.8 + Math.random() * 0.5,
      }));
      setConfetti(pieces);
      setTimeout(() => setConfetti([]), 2500);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
      }}>
      <SectionLabel>make a wish</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 32,
          color: BLUSH,
          marginBottom: 6,
          fontWeight: 400,
        }}>
        Your birthday cake 🎂
      </h2>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 12,
          color: "rgba(201,120,138,0.6)",
          marginBottom: 28,
        }}>
        tap each flame to blow it out
      </p>
      <div style={{ position: "relative" }}>
        {confetti.map((c) => (
          <div
            key={c.id}
            style={{
              position: "absolute",
              left: `${c.x}%`,
              top: "20%",
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: c.color,
              animation: `confFall ${c.dur}s ${c.delay}s ease-in forwards`,
              zIndex: 10,
            }}
          />
        ))}
        <svg
          width="260"
          height="240"
          viewBox="0 0 260 240"
          aria-label="Birthday cake">
          {[60, 88, 116, 144, 172].map((x, i) => (
            <g key={i}>
              <rect x={x} y={50} width={11} height={42} rx={3} fill={BLUSH} />
              {lit[i] && (
                <ellipse
                  cx={x + 5.5}
                  cy={46}
                  rx={5.5}
                  ry={8}
                  fill="#f0a030"
                  style={{ cursor: "pointer" }}
                  onClick={() => blowOut(i)}
                />
              )}
              {!lit[i] && (
                <line
                  x1={x + 5.5}
                  y1={50}
                  x2={x + 5.5}
                  y2={44}
                  stroke="#888"
                  strokeWidth={1.5}
                />
              )}
            </g>
          ))}
          <rect x={44} y={92} width={172} height={48} rx={8} fill={BLUSH} />
          <ellipse cx={130} cy={92} rx={86} ry={12} fill="#fde0e8" />
          <circle cx={84} cy={116} r={6} fill={ROSE} />
          <circle cx={130} cy={112} r={6} fill={ROSE} />
          <circle cx={176} cy={116} r={6} fill={ROSE} />
          <rect x={22} y={136} width={216} height={52} rx={8} fill={PETAL} />
          <ellipse cx={130} cy={136} rx={108} ry={14} fill="#f5d4da" />
          <circle cx={62} cy={162} r={5} fill="#b07080" />
          <circle cx={102} cy={158} r={5} fill="#b07080" />
          <circle cx={158} cy={158} r={5} fill="#b07080" />
          <circle cx={198} cy={162} r={5} fill="#b07080" />
          <rect x={8} y={184} width={244} height={44} rx={8} fill="#d4a0ac" />
          <ellipse cx={130} cy={184} rx={122} ry={15} fill="#e8bcc6" />
          <text
            x={130}
            y={214}
            textAnchor="middle"
            fontSize={12}
            fill={DEEP}
            fontFamily="Playfair Display, serif"
            fontStyle="italic">
            Happy Birthday, Gift
          </text>
          <text
            x={130}
            y={228}
            textAnchor="middle"
            fontSize={10}
            fill="#8a6070"
            fontFamily="sans-serif">
            with all of Joshua's love
          </text>
        </svg>
      </div>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 14,
          color: BLUSH,
          fontStyle: "italic",
          marginTop: 16,
          minHeight: 22,
        }}>
        {allOut
          ? "🎉 Your wish is on its way, Gift!"
          : `${lit.filter(Boolean).length} candle${lit.filter(Boolean).length > 1 ? "s" : ""} left to blow out...`}
      </p>
      {!allOut && (
        <button
          onClick={() =>
            lit.forEach((l, i) => l && setTimeout(() => blowOut(i), i * 120))
          }
          style={{
            marginTop: 10,
            background: "transparent",
            border: `0.5px solid rgba(201,120,138,0.35)`,
            color: ROSE,
            padding: "8px 20px",
            borderRadius: 20,
            fontFamily: FONT_SANS,
            fontSize: 12,
            cursor: "pointer",
          }}>
          blow them all out ✨
        </button>
      )}
      <div style={{ marginTop: 28 }}>
        <NextBtn onClick={onNext} />
      </div>
    </div>
  );
}

function PageQuiz({ onNext }) {
  const [qi, setQi] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pick = (i) => {
    if (answered !== null) return;
    setAnswered(i);
    if (i === quizData[qi].correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (qi + 1 >= quizData.length) {
      setDone(true);
      return;
    }
    setQi((q) => q + 1);
    setAnswered(null);
  };

  if (done)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>🏆</div>
        <SectionLabel>quiz complete!</SectionLabel>
        <h2
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 32,
            color: BLUSH,
            marginBottom: 12,
            fontWeight: 400,
          }}>
          You got {score} of {quizData.length}
        </h2>
        <p
          style={{
            fontFamily: FONT_SERIF,
            fontStyle: "italic",
            fontSize: 15,
            color: "rgba(245,200,212,0.7)",
            marginBottom: 36,
            maxWidth: 340,
          }}>
          {score === quizData.length
            ? "You know us perfectly. That tells me everything. 🌹"
            : score >= 2
              ? "You know me well — and I love you for it. 💕"
              : "Let's learn more about us together. I'm not going anywhere. ✨"}
        </p>
        <NextBtn onClick={onNext} />
      </div>
    );

  const q = quizData[qi];
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>how well do you know us?</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 28,
          color: BLUSH,
          marginBottom: 32,
          fontWeight: 400,
          textAlign: "center",
        }}>
        A little quiz 💭
      </h2>
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "rgba(245,200,212,0.05)",
          border: `0.5px solid rgba(201,120,138,0.25)`,
          borderRadius: 20,
          padding: 24,
        }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
          {quizData.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: i <= qi ? ROSE : "rgba(201,120,138,0.2)",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
        <p
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 17,
            color: BLUSH,
            lineHeight: 1.55,
            marginBottom: 22,
            fontStyle: "italic",
            textAlign: "center",
          }}>
          {q.q}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.opts.map((opt, i) => {
            let bg = "rgba(245,200,212,0.05)",
              border = "rgba(201,120,138,0.2)",
              color = "rgba(245,200,212,0.75)";
            if (answered !== null) {
              if (i === q.correct) {
                bg = "rgba(100,180,100,0.12)";
                border = "#6db66d";
                color = "#9fe09f";
              } else if (i === answered && i !== q.correct) {
                bg = "rgba(220,80,80,0.1)";
                border = "#cc6666";
                color = "#f5a0a0";
              }
            }
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                style={{
                  background: bg,
                  border: `0.5px solid ${border}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  fontFamily: FONT_SANS,
                  fontSize: 14,
                  color,
                  cursor: answered === null ? "pointer" : "default",
                  textAlign: "left",
                  transition: "all 0.25s",
                }}>
                {opt}
              </button>
            );
          })}
        </div>
        {answered !== null && (
          <div>
            <p
              style={{
                fontFamily: FONT_SERIF,
                fontStyle: "italic",
                fontSize: 13,
                color: ROSE,
                textAlign: "center",
                marginTop: 14,
                lineHeight: 1.6,
              }}>
              {q.res}
            </p>
            <button
              onClick={next}
              style={{
                display: "block",
                margin: "16px auto 0",
                background: "transparent",
                border: `0.5px solid rgba(201,120,138,0.4)`,
                color: ROSE,
                padding: "10px 28px",
                borderRadius: 20,
                fontFamily: FONT_SANS,
                fontSize: 13,
                cursor: "pointer",
              }}>
              {qi + 1 < quizData.length ? "Next question →" : "See my score →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function PageGallery({ onNext }) {
  const [flipped, setFlipped] = useState([]);
  const toggle = (i) =>
    setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>our gallery</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 32,
          color: BLUSH,
          marginBottom: 6,
          fontWeight: 400,
          textAlign: "center",
        }}>
        Tap to flip 📸
      </h2>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 12,
          color: "rgba(201,120,138,0.55)",
          marginBottom: 28,
        }}>
        each photo has a hidden note
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 14,
          maxWidth: 380,
          width: "100%",
          marginBottom: 32,
        }}>
        {galleryItems.map((item, i) => {
          const isFlipped = flipped.includes(i);
          const rots = [-2, 1.5, -1, 2, -1.5, 1];
          return (
            <div
              key={i}
              onClick={() => toggle(i)}
              style={{ cursor: "pointer", perspective: 600 }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingBottom: "130%",
                  transformStyle: "preserve-3d",
                  transition: "transform 0.5s",
                  transform: isFlipped
                    ? "rotateY(180deg)"
                    : `rotateY(0) rotate(${rots[i]}deg)`,
                }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    background: "white",
                    borderRadius: 6,
                    padding: "8px 8px 28px",
                    display: "flex",
                    flexDirection: "column",
                  }}>
                  <div
                    style={{
                      flex: 1,
                      background: "#1a0810",
                      borderRadius: 4,
                      overflow: "hidden",
                    }}>
                    <video
                      src={item.video}
                      muted
                      loop
                      playsInline
                      autoPlay
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontFamily: FONT_SERIF,
                      fontSize: 10,
                      color: DEEP,
                      textAlign: "center",
                      marginTop: 6,
                      fontSize: 20,
                      lineHeight: 1,
                    }}>
                    {item.emoji}
                  </p>
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    background: WINE3,
                    borderRadius: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 12,
                  }}>
                  <p
                    style={{
                      fontFamily: FONT_SERIF,
                      fontSize: 12,
                      color: BLUSH,
                      textAlign: "center",
                      fontStyle: "italic",
                      lineHeight: 1.7,
                    }}>
                    {item.cap}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <NextBtn onClick={onNext} />
    </div>
  );
}

function PageWishes({ onNext }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setShown((s) => (s < wishes.length ? s + 1 : s)),
      250,
    );
    return () => clearInterval(id);
  }, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>12 wishes for you</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 32,
          color: BLUSH,
          marginBottom: 32,
          fontWeight: 400,
          textAlign: "center",
        }}>
        What I wish for you 🌠
      </h2>
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginBottom: 32,
        }}>
        {wishes.map((w, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              opacity: i < shown ? 1 : 0,
              transform: i < shown ? "translateX(0)" : "translateX(-16px)",
              transition: "all 0.4s ease",
              background: "rgba(245,200,212,0.04)",
              border: `0.5px solid rgba(201,120,138,0.15)`,
              borderRadius: 12,
              padding: "12px 16px",
            }}>
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 18,
                color: "rgba(201,120,138,0.35)",
                flexShrink: 0,
                lineHeight: 1,
              }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 13,
                color: "rgba(245,200,212,0.75)",
                lineHeight: 1.65,
              }}>
              {w}
            </p>
          </div>
        ))}
      </div>
      <NextBtn onClick={onNext} label="One more thing... →" />
    </div>
  );
}

// ─── NEW PAGE: SCRATCH REVEAL ─────────────────────────────────────────────────
function PageScratch({ onNext }) {
  const [revealed, setRevealed] = useState([]);
  const toggle = (i) => setRevealed((r) => (r.includes(i) ? r : [...r, i]));
  const allDone = revealed.length === loveThings.length;
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>things I love about you</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 30,
          color: BLUSH,
          marginBottom: 6,
          fontWeight: 400,
          textAlign: "center",
        }}>
        Hold to reveal 🌸
      </h2>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 12,
          color: "rgba(201,120,138,0.55)",
          marginBottom: 28,
          textAlign: "center",
        }}>
        press & hold each card
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 10,
          maxWidth: 400,
          width: "100%",
          marginBottom: 32,
        }}>
        {loveThings.map((thing, i) => {
          const done = revealed.includes(i);
          return (
            <div
              key={i}
              onMouseDown={() => {
                const t = setTimeout(() => toggle(i), 400);
                return () => clearTimeout(t);
              }}
              onTouchStart={() => {
                const t = setTimeout(() => toggle(i), 400);
                return () => clearTimeout(t);
              }}
              onClick={() => toggle(i)}
              style={{
                cursor: "pointer",
                borderRadius: 14,
                overflow: "hidden",
                position: "relative",
                minHeight: 80,
                background: done
                  ? "rgba(245,200,212,0.08)"
                  : "rgba(201,120,138,0.18)",
                border: `0.5px solid rgba(201,120,138,0.3)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 12px",
                transition: "background 0.4s",
              }}>
              {!done && <span style={{ fontSize: 22 }}>🌸</span>}
              {done && (
                <p
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 12,
                    color: BLUSH,
                    textAlign: "center",
                    fontStyle: "italic",
                    lineHeight: 1.5,
                  }}>
                  {thing}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {allDone && (
        <p
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 14,
            color: ROSE,
            fontStyle: "italic",
            marginBottom: 20,
            textAlign: "center",
          }}>
          Every single one. And the list never ends. 🌹
        </p>
      )}
      <NextBtn onClick={onNext} />
    </div>
  );
}

// ─── NEW PAGE: MOOD PICK ──────────────────────────────────────────────────────
function PageMoodPick({ onNext }) {
  const [picked, setPicked] = useState(null);
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
      <SectionLabel>right now</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 30,
          color: BLUSH,
          marginBottom: 6,
          fontWeight: 400,
          textAlign: "center",
        }}>
        How are you feeling? 💭
      </h2>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 12,
          color: "rgba(201,120,138,0.55)",
          marginBottom: 28,
          textAlign: "center",
        }}>
        tap the one that fits
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 10,
          maxWidth: 380,
          width: "100%",
          marginBottom: 24,
        }}>
        {moods.map((m, i) => (
          <button
            key={i}
            onClick={() => setPicked(i)}
            style={{
              background:
                picked === i
                  ? "rgba(201,120,138,0.2)"
                  : "rgba(245,200,212,0.05)",
              border: `0.5px solid ${picked === i ? ROSE : "rgba(201,120,138,0.2)"}`,
              borderRadius: 16,
              padding: "16px 12px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              transition: "all 0.25s",
            }}>
            <span style={{ fontSize: 28 }}>{m.emoji}</span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 11,
                color: picked === i ? BLUSH : "rgba(245,200,212,0.6)",
                textAlign: "center",
                lineHeight: 1.4,
              }}>
              {m.label}
            </span>
          </button>
        ))}
      </div>
      {picked !== null && (
        <div
          style={{
            maxWidth: 380,
            width: "100%",
            background: "rgba(245,200,212,0.07)",
            border: `0.5px solid rgba(201,120,138,0.3)`,
            borderRadius: 16,
            padding: "18px 20px",
            marginBottom: 28,
            animation: "slideIn 0.4s ease",
          }}>
          <p
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 15,
              color: BLUSH,
              fontStyle: "italic",
              lineHeight: 1.8,
              textAlign: "center",
            }}>
            {moods[picked].msg}
          </p>
        </div>
      )}
      <NextBtn onClick={onNext} label="One last thing... →" />
    </div>
  );
}

// ─── ALONE MODAL ─────────────────────────────────────────────────────────────
function AloneModal({ onConfirm }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10,2,8,0.88)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backdropFilter: "blur(6px)",
      }}>
      <div
        style={{
          background: WINE3,
          border: `0.5px solid rgba(201,120,138,0.4)`,
          borderRadius: 24,
          padding: "36px 28px",
          maxWidth: 360,
          width: "100%",
          textAlign: "center",
        }}>
        <div style={{ fontSize: 44, marginBottom: 16 }}>🔒</div>
        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: 10,
            color: ROSE,
            letterSpacing: "0.18em",
            marginBottom: 12,
            textTransform: "uppercase",
          }}>
          before you enter
        </p>
        <h2
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 24,
            color: BLUSH,
            marginBottom: 16,
            fontWeight: 400,
            lineHeight: 1.4,
          }}>
          Are you alone right now?
        </h2>
        <p
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 14,
            color: "rgba(245,200,212,0.65)",
            fontStyle: "italic",
            lineHeight: 1.8,
            marginBottom: 28,
          }}>
          What's behind this door is only for you. Not for anyone watching over
          your shoulder. Not for anyone to peek at. This is between you and me —
          open it when it's just you. 🌹
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            onClick={onConfirm}
            style={{
              background: ROSE,
              border: "none",
              borderRadius: 30,
              padding: "14px 28px",
              fontFamily: FONT_SANS,
              fontSize: 14,
              color: "#fff",
              cursor: "pointer",
              fontWeight: 500,
            }}>
            yes, I'm alone — let me in 🔓
          </button>
          <button
            onClick={onConfirm}
            style={{
              background: "transparent",
              border: `0.5px solid rgba(201,120,138,0.3)`,
              borderRadius: 30,
              padding: "12px 28px",
              fontFamily: FONT_SANS,
              fontSize: 12,
              color: "rgba(201,120,138,0.6)",
              cursor: "pointer",
            }}>
            open anyway
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SECRET PAGE ─────────────────────────────────────────────────────────────
function PageSecret({ onNext }) {
  const [showModal, setShowModal] = useState(true);
  const [pin, setPin] = useState("");
  const [shake, setShake] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [msg, setMsg] = useState("hint: the day everything changed ♡");
  const [photoIdx, setPhotoIdx] = useState(0);

  const enter = (d) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === PIN_CODE) {
          setUnlocked(true);
        } else {
          setShake(true);
          setMsg("not quite, try again my love ♡");
          setTimeout(() => {
            setShake(false);
            setPin("");
          }, 600);
        }
      }, 200);
    }
  };

  const del = () => setPin((p) => p.slice(0, -1));

  if (showModal) return <AloneModal onConfirm={() => setShowModal(false)} />;

  if (unlocked)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "60px 24px 48px",
          position: "relative",
          zIndex: 1,
        }}>
        <div
          style={{
            fontSize: 48,
            marginBottom: 16,
            animation: "pulse 2s infinite",
          }}>
          🌹
        </div>
        <SectionLabel>just for us</SectionLabel>
        <h2
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 28,
            color: BLUSH,
            marginBottom: 8,
            fontWeight: 400,
            textAlign: "center",
          }}>
          You found it, my love.
        </h2>
        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: 12,
            color: "rgba(201,120,138,0.45)",
            marginBottom: 32,
            textAlign: "center",
          }}>
          No one else gets here. This is only ours.
        </p>

        {/* unhinged notes */}
        {[
          {
            title: "the first time I kissed you",
            text: "I remember every single second of it. The way you looked at me right before — like you were waiting, like you already knew. My heart was going insane. And when it actually happened I forgot how to function like a normal human being for the rest of that day. That kiss lives in me permanently. I think about it more than I should admit. And right now I am thinking about kissing you again!! I just want to kisss you for a longg timee!!",
          },
          {
            title: "what I think about when I can't sleep",
            text: "You!!! I think about us, how i want to kiss you, feel your butt, suck your boobs, put my dick in your mouth, Feel myself going into you....",
          },
          {
            title: "what I want to do to you on your birthday",
            text: "Hold you. For an unreasonable amount of time. Kiss your forehead, your cheeks, the corner of your mouth. Tell you over and over that you are the most beautiful human I have ever seen up close. Touch your face like I'm memorising it. Because I am. I always am.",
          },
          {
            title: "the truth I never say out loud enough",
            text: "You are so deeply attractive to me it is actually unhinged. Not just physically — though God, physically — but the way your brain works, the way you move, the way you exist in a room. I am attracted to your laugh. To your hands. To the specific way you roll your eyes at me. I am down bad and I have zero shame about it.",
          },
          {
            title: "what I never want you to forget",
            text: "That you are wanted. Completely, specifically, obsessively wanted — by me. Not despite your flaws. Not in spite of your complicated parts. Because of all of it. Every single version of you that exists is a version I am hopelessly in love with. You could never be too much for me. You are exactly enough. You are more than enough. You are everything.",
          },
        ].map((note, i) => (
          <div
            key={i}
            style={{
              width: "100%",
              maxWidth: 440,
              background: "rgba(245,200,212,0.05)",
              border: `0.5px solid rgba(201,120,138,0.22)`,
              borderRadius: 16,
              padding: "20px 22px",
              marginBottom: 14,
              textAlign: "left",
            }}>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 9,
                color: ROSE,
                letterSpacing: "0.14em",
                marginBottom: 10,
                textTransform: "uppercase",
              }}>
              {note.title}
            </p>
            <p
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 14,
                color: "rgba(245,200,212,0.85)",
                lineHeight: 1.9,
                fontStyle: "italic",
              }}>
              "{note.text}"
            </p>
          </div>
        ))}

        {/* photo carousel */}
        <div
          style={{
            width: "100%",
            maxWidth: 440,
            marginTop: 8,
            marginBottom: 14,
          }}>
          <p
            style={{
              fontFamily: FONT_SANS,
              fontSize: 9,
              color: ROSE,
              letterSpacing: "0.14em",
              marginBottom: 12,
              textTransform: "uppercase",
              textAlign: "left",
            }}>
            Your babyy 🥹😝
          </p>
          <div
            style={{
              position: "relative",
              borderRadius: 16,
              overflow: "hidden",
              background: "rgba(245,200,212,0.04)",
              border: `0.5px solid rgba(201,120,138,0.25)`,
              padding: "32px 20px",
              textAlign: "center",
              minHeight: 160,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>
              {secretPhotos[photoIdx].slot}
            </div>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 12,
                color: "rgba(201,120,138,0.5)",
                lineHeight: 1.6,
              }}>
              {secretPhotos[photoIdx].label}
            </p>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 10,
                color: "rgba(201,120,138,0.3)",
                marginTop: 8,
              }}>
              Replace with &lt;img src="..." /&gt; before sharing
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: 12,
            }}>
            {secretPhotos.map((_, i) => (
              <button
                key={i}
                onClick={() => setPhotoIdx(i)}
                style={{
                  width: i === photoIdx ? 20 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === photoIdx ? ROSE : "rgba(201,120,138,0.25)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 10,
            }}>
            <button
              onClick={() =>
                setPhotoIdx(
                  (i) => (i - 1 + secretPhotos.length) % secretPhotos.length,
                )
              }
              style={{
                background: "transparent",
                border: `0.5px solid rgba(201,120,138,0.3)`,
                color: ROSE,
                borderRadius: 20,
                padding: "8px 18px",
                fontFamily: FONT_SANS,
                fontSize: 12,
                cursor: "pointer",
              }}>
              ← prev
            </button>
            <button
              onClick={() => setPhotoIdx((i) => (i + 1) % secretPhotos.length)}
              style={{
                background: "transparent",
                border: `0.5px solid rgba(201,120,138,0.3)`,
                color: ROSE,
                borderRadius: 20,
                padding: "8px 18px",
                fontFamily: FONT_SANS,
                fontSize: 12,
                cursor: "pointer",
              }}>
              next →
            </button>
          </div>
        </div>

        {onNext && (
          <div style={{ marginTop: 24 }}>
            <NextBtn onClick={onNext} />
          </div>
        )}
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
      }}>
      <div style={{ fontSize: 52, marginBottom: 20 }}>🔒</div>
      <SectionLabel>secret page</SectionLabel>
      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 30,
          color: BLUSH,
          marginBottom: 8,
          fontWeight: 400,
        }}>
        just for us
      </h2>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 13,
          color: "rgba(201,120,138,0.6)",
          marginBottom: 28,
          fontStyle: "italic",
          lineHeight: 1.7,
          maxWidth: 300,
        }}>
        This page is protected by a code only you know, my love.
      </p>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 28,
          animation: shake ? "shake 0.5s" : "none",
        }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              border: `1.5px solid ${ROSE}`,
              background: i < pin.length ? ROSE : "transparent",
              transition: "background 0.2s",
            }}
          />
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 10,
          maxWidth: 240,
          width: "100%",
          marginBottom: 16,
        }}>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <button key={d} onClick={() => enter(d)} style={pinKeyStyle}>
            {d}
          </button>
        ))}
        <button
          onClick={del}
          style={{
            ...pinKeyStyle,
            color: "rgba(201,120,138,0.5)",
            fontSize: 16,
          }}>
          ⌫
        </button>
        <button onClick={() => enter("0")} style={pinKeyStyle}>
          0
        </button>
        <button
          onClick={() => setPin("")}
          style={{
            ...pinKeyStyle,
            color: "rgba(201,120,138,0.4)",
            fontSize: 12,
          }}>
          ✕
        </button>
      </div>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 13,
          color: "rgba(201,120,138,0.55)",
          fontStyle: "italic",
          minHeight: 22,
        }}>
        {msg}
      </p>
    </div>
  );
}

// ─── FINAL PAGE ───────────────────────────────────────────────────────────────
function PageFinal({ onRestart }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}>
      <div
        style={{
          fontSize: 64,
          marginBottom: 24,
          animation: "pulse 2s infinite",
        }}>
        🌹
      </div>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 11,
          color: ROSE,
          letterSpacing: "0.2em",
          marginBottom: 16,
          textTransform: "uppercase",
        }}>
        June 28th, 2026
      </p>
      <h1
        style={{
          fontFamily: FONT_SERIF,
          fontSize: "clamp(32px,8vw,52px)",
          color: BLUSH,
          marginBottom: 16,
          fontWeight: 400,
          lineHeight: 1.25,
        }}>
        Happy Birthday,
        <br />
        my Gift.
      </h1>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 16,
          color: "rgba(245,200,212,0.65)",
          maxWidth: 340,
          lineHeight: 1.8,
          marginBottom: 8,
        }}>
        The day the world got a little more beautiful.
      </p>
      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: 13,
          color: "rgba(201,120,138,0.5)",
          marginTop: 24,
          letterSpacing: "0.06em",
        }}>
        made with every ounce of love I have
      </p>
      <p
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 20,
          color: ROSE,
          marginTop: 12,
          marginBottom: 40,
        }}>
        — Joshua, always 🌹
      </p>
      <button
        onClick={onRestart}
        style={{
          background: "transparent",
          border: `0.5px solid rgba(201,120,138,0.35)`,
          borderRadius: 30,
          padding: "12px 28px",
          fontFamily: FONT_SANS,
          fontSize: 13,
          color: "rgba(201,120,138,0.6)",
          cursor: "pointer",
          letterSpacing: "0.04em",
        }}>
        ↩ start over from the beginning
      </button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const pages = [
  PageHero,
  PageMoments,
  PageTimeline,
  PageLetter,
  PageApology,
  PageCake,
  PageQuiz,
  PageGallery,
  PageWishes,
  PageScratch,
  PageMoodPick,
  PageSecret,
  PageFinal,
];

export default function App() {
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);
  const [entering, setEntering] = useState(false);

  const next = useCallback(() => {
    if (page >= pages.length - 1) return;
    setEntering(true);
    setTimeout(() => {
      setPage((p) => p + 1);
      setEntering(false);
      window.scrollTo(0, 0);
      if (containerRef.current) containerRef.current.scrollTop = 0;
    }, 280);
  }, [page]);

  const restart = useCallback(() => {
    setEntering(true);
    setTimeout(() => {
      setPage(0);
      setEntering(false);
      window.scrollTo(0, 0);
      if (containerRef.current) containerRef.current.scrollTop = 0;
    }, 280);
  }, []);

  const Page = pages[page];
  const isFinal = page === pages.length - 1;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap');
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        @keyframes heartbeat { 0%,100%{transform:scale(1)} 14%{transform:scale(1.18)} 28%{transform:scale(1)} 42%{transform:scale(1.12)} 70%{transform:scale(1)} }
        @keyframes confFall { to{transform:translateY(200px) rotate(360deg);opacity:0} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
        @keyframes slideIn { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        html, body { background: ${WINE}; overscroll-behavior: none; }
        button { -webkit-tap-highlight-color: transparent; }
      `}</style>
      <div
        ref={containerRef}
        style={{
          background: WINE,
          minHeight: "100vh",
          overflowX: "hidden",
          overflowY: "auto",
          position: "relative",
        }}>
        <PetalCanvas />
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            background: "rgba(26,8,16,0.92)",
            padding: "8px 20px 4px",
            backdropFilter: "blur(8px)",
          }}>
          <ProgressDots total={pages.length} current={page} />
        </div>
        <div
          style={{
            animation: entering ? "none" : "slideIn 0.4s ease",
            opacity: entering ? 0 : 1,
            transition: entering ? "opacity 0.25s" : "none",
          }}>
          <Page
            onNext={!isFinal ? next : undefined}
            onRestart={isFinal ? restart : undefined}
          />
        </div>
        {!isFinal && (
          <div
            style={{
              textAlign: "center",
              paddingBottom: 24,
              position: "relative",
              zIndex: 1,
            }}>
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: 10,
                color: "rgba(201,120,138,0.3)",
                letterSpacing: "0.08em",
              }}>
              {page + 1} / {pages.length}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
