import { useEffect, useState } from "react";

const Loader = ({ onComplete }) => {
  const [phase, setPhase] = useState("spinning");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"),   2800);
    const t2 = setTimeout(() => setPhase("reveal"), 4000);
    const t3 = setTimeout(() => {
      setPhase("done");
      if (onComplete) onComplete();
    }, 5400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  if (phase === "done") return null;

  const letters = ["A", "A", "D", "V", "E", "E"];

  // Symmetric delay: outermost letters (i=0,5) move first, innermost (i=2,3) last
  const getDelay = (i) => (2.5 - Math.abs(i - 2.5)) * 0.08;

  return (
    <div style={styles.overlay}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&display=swap');
        @keyframes rotateHand {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      {/* Watch dial */}
      <div style={{
        ...styles.watchContainer,
        opacity: phase === "spinning" ? 1 : 0,
        transition: "opacity 0.7s ease",
      }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ overflow: "visible" }}>

          {/* Outer ring */}
          <circle cx="80" cy="80" r="75" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>

          {/* 60 minute + hour markers */}
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i * 6 - 90) * (Math.PI / 180);
            const isMajor = i % 5 === 0;
            const r1 = 70;
            const r2 = isMajor ? 61 : 66;
            const x1 = 80 + r1 * Math.cos(angle);
            const y1 = 80 + r1 * Math.sin(angle);
            const x2 = 80 + r2 * Math.cos(angle);
            const y2 = 80 + r2 * Math.sin(angle);
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="white"
                strokeWidth={isMajor ? 2 : 1}
                strokeOpacity={isMajor ? 0.9 : 0.4}
                strokeLinecap="round"
              />
            );
          })}

          {/* Rotating hand — pivot at (80,80) */}
          <g style={{ transformOrigin: "80px 80px", animation: "rotateHand 2.4s linear infinite" }}>
            {/*
              Thinner 5-point pentagon hand:
                tip:            (80, 28)
                right flare:    (87, 76)
                right chamfer:  (84, 84)
                left chamfer:   (76, 84)
                left flare:     (73, 76)
              Base width: 84-76 = 8px  |  flare width: 87-73 = 14px
            */}
            <path
              d="M 80,28 L 87,76 L 84,84 L 76,84 L 73,76 Z"
              fill="white"
            />
          </g>

          {/* Center pivot — solid white, no teal hole */}
          <circle cx="80" cy="80" r="4" fill="white"/>
        </svg>
      </div>

      {/* AADVEE text */}
      <div style={{
        ...styles.textContainer,
        opacity: phase === "text" || phase === "reveal" ? 1 : 0,
        transition: "opacity 0.8s ease",
      }}>
        {letters.map((letter, i) => {
          const offset = (i - 2.5) * 60;
          const delay  = getDelay(i);
          return (
            <span
              key={i}
              style={{
                ...styles.letter,
                transform: phase === "reveal"
                  ? `translateX(${offset}px) scale(1.1)`
                  : "translateX(0) scale(1)",
                opacity: phase === "reveal" ? 0 : 1,
                transition: `transform 1s cubic-bezier(0.76, 0, 0.24, 1) ${delay}s, opacity 0.9s ease ${delay + 0.25}s`,
              }}
            >
              {letter}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "#008080",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  watchContainer: {
    marginBottom: "52px",
  },
  textContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  letter: {
    fontFamily: "'Cinzel', 'Georgia', serif",
    fontSize: "clamp(28px, 5vw, 44px)",
    fontWeight: "400",
    color: "white",
    letterSpacing: "0.45em",
    display: "inline-block",
    willChange: "transform, opacity",
  },
};

export default Loader;
