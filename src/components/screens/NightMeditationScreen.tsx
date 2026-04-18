import { useState, useEffect, useRef, useCallback } from "react";
import { Moon, Play, Pause, Volume2, VolumeX, RotateCcw, ChevronRight } from "lucide-react";
import { MobileLayout } from "../MobileLayout";

// ─── Types ──────────────────────────────────────────────────────────────────

type AudioOption = {
  id: string;
  label: string;
  sublabel: string;
  emoji: string;
  color: string; // glow color for the orb
};

type TimerOption = {
  value: number; // minutes
  label: string;
};

type SessionPhase = "idle" | "playing" | "paused" | "ending" | "done";

// ─── Constants ───────────────────────────────────────────────────────────────

const AUDIO_OPTIONS: AudioOption[] = [
  {
    id: "guided",
    label: "Guided Meditation",
    sublabel: "Calm spoken guidance",
    emoji: "🧘",
    color: "#b45309",
  },
  {
    id: "shloka",
    label: "Shloka Chanting",
    sublabel: "Sacred Bhagavad Gita verses",
    emoji: "🪷",
    color: "#7c3aed",
  },
  {
    id: "river",
    label: "River Sounds",
    sublabel: "Flowing water ambience",
    emoji: "🌊",
    color: "#0369a1",
  },
  {
    id: "bells",
    label: "Temple Bells",
    sublabel: "Serene bell tones",
    emoji: "🔔",
    color: "#b45309",
  },
  {
    id: "ambient",
    label: "Soft Ambient",
    sublabel: "Gentle background music",
    emoji: "✨",
    color: "#6d28d9",
  },
];

const TIMER_OPTIONS: TimerOption[] = [
  { value: 5, label: "5 min" },
  { value: 10, label: "10 min" },
  { value: 15, label: "15 min" },
  { value: 30, label: "30 min" },
];

// ─── Helper: format mm:ss ─────────────────────────────────────────────────────

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ─── Component ───────────────────────────────────────────────────────────────

interface NightMeditationScreenProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onNavigate?: (screen: string) => void;
  userProfile?: any;
  isGuestMode?: boolean;
}

export function NightMeditationScreen({
  activeTab = 'night',
  onTabChange,
  onNavigate,
  userProfile,
  isGuestMode,
}: NightMeditationScreenProps) {
  const [selectedAudio, setSelectedAudio] = useState<AudioOption>(AUDIO_OPTIONS[0]);
  const [selectedTimer, setSelectedTimer] = useState<TimerOption>(TIMER_OPTIONS[1]);
  const [phase, setPhase] = useState<SessionPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [orbPulse, setOrbPulse] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number>(0);

  // ── Breathing orb pulse cycle ──────────────────────────────────────────────
  useEffect(() => {
    if (phase !== "playing") return;
    const cycle = () => {
      setOrbPulse(true);
      setTimeout(() => setOrbPulse(false), 4000);
    };
    cycle();
    const id = setInterval(cycle, 8000);
    return () => clearInterval(id);
  }, [phase]);

  // ── Countdown timer ────────────────────────────────────────────────────────
  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startCountdown = useCallback(
    (totalSeconds: number) => {
      clearTimer();
      endTimeRef.current = Date.now() + totalSeconds * 1000;

      intervalRef.current = setInterval(() => {
        const remaining = Math.max(
          0,
          Math.ceil((endTimeRef.current - Date.now()) / 1000)
        );
        setSecondsLeft(remaining);

        if (remaining === 0) {
          clearTimer();
          setPhase("ending");
          setTimeout(() => setPhase("done"), 3000);
        }
      }, 500);
    },
    [clearTimer]
  );

  useEffect(() => () => clearTimer(), [clearTimer]);

  // ── Session controls ────────────────────────────────────────────────────────
  const handleStart = () => {
    const total = selectedTimer.value * 60;
    setSecondsLeft(total);
    setPhase("playing");
    startCountdown(total);
  };

  const handlePause = () => {
    clearTimer();
    setPhase("paused");
  };

  const handleResume = () => {
    setPhase("playing");
    startCountdown(secondsLeft);
  };

  const handleStop = () => {
    clearTimer();
    setSecondsLeft(0);
    setPhase("idle");
    setOrbPulse(false);
  };

  const progress =
    phase === "idle" || phase === "done"
      ? 0
      : 1 - secondsLeft / (selectedTimer.value * 60);

  // ── Orb glow color from selected audio ─────────────────────────────────────
  const glowColor = selectedAudio.color;

  // ── Circumference for progress ring ────────────────────────────────────────
  const radius = 88;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - progress);

  const isActive = phase === "playing" || phase === "paused";

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <MobileLayout
      title="Night Meditation"
      activeTab={activeTab}
      onTabChange={onTabChange}
      onNotifications={() => onNavigate?.('notifications')}
      onProfile={() => onNavigate?.('profile')}
      onLogoClick={() => onNavigate?.('home')}
      userProfile={userProfile}
      isGuestMode={isGuestMode}
    >
      <div
        style={{
          background: "linear-gradient(160deg, #050a1a 0%, #0c1235 35%, #1a0a2e 70%, #0a0f20 100%)",
          minHeight: "calc(100vh - 120px)",
          paddingBottom: "2rem",
          fontFamily: "'Inter', sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
      {/* ── Ambient background stars ─────────────────────────── */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
      >
        {[...Array(28)].map((_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 37 + 11) % 97}%`,
              top: `${(i * 53 + 7) % 90}%`,
              width: `${i % 3 === 0 ? 2 : 1.5}px`,
              height: `${i % 3 === 0 ? 2 : 1.5}px`,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              opacity: 0.4 + (i % 5) * 0.12,
              animation: `twinkle ${3 + (i % 4)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.4) % 5}s`,
            }}
          />
        ))}
      </div>

      {/* ── Keyframes (injected) ─────────────────────────────── */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.4); }
        }
        @keyframes orbPulseIn {
          0% { transform: scale(1); box-shadow: 0 0 20px 6px var(--glow); }
          50% { transform: scale(1.05); box-shadow: 0 0 55px 22px var(--glow); }
          100% { transform: scale(1); box-shadow: 0 0 20px 6px var(--glow); }
        }
        @keyframes orbIdle {
          0%, 100% { box-shadow: 0 0 18px 5px var(--glow); }
          50% { box-shadow: 0 0 38px 14px var(--glow); }
        }
        @keyframes ringRotate {
          from { transform: rotate(-90deg); }
          to { transform: rotate(-90deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes endingFade {
          0% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        .night-screen-enter { animation: fadeInUp 0.55s ease-out both; }
        .night-card-select {
          transition: all 0.22s cubic-bezier(0.4,0,0.2,1);
        }
      `}</style>

      {/* ── Session End Button (if active) ───────────────────── */}
      <div
        className="night-screen-enter"
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "16px 20px 8px",
          position: "relative",
          zIndex: 10,
          minHeight: "56px",
        }}
      >
        {isActive && (
          <button
            onClick={handleStop}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8,
              padding: "6px 12px",
              color: "rgba(255,255,255,0.7)",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <RotateCcw size={13} /> End
          </button>
        )}
      </div>

      {/* ── Subtitle (idle only) ──────────────────────────────── */}
      {!isActive && phase !== "done" && (
        <p
          className="night-screen-enter"
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.45)",
            fontSize: 13,
            margin: "0 0 4px",
            letterSpacing: "0.02em",
            animationDelay: "0.1s",
            position: "relative",
            zIndex: 10,
          }}
        >
          Unwind, reflect, and rest peacefully
        </p>
      )}

      {/* ── Central Orb + Progress Ring ────────────────────────── */}
      <div
        className="night-screen-enter"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 0 20px",
          position: "relative",
          zIndex: 10,
          animationDelay: "0.12s",
        }}
      >
        {/* SVG Progress Ring */}
        <div style={{ position: "relative", width: 220, height: 220 }}>
          <svg
            width="220"
            height="220"
            style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
          >
            {/* Track */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="4"
            />
            {/* Progress */}
            {isActive && (
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke={glowColor}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 1s linear, stroke 0.5s ease" }}
              />
            )}
          </svg>

          {/* Glowing orb */}
          <div
            style={{
              position: "absolute",
              inset: 20,
              borderRadius: "50%",
              background: `radial-gradient(circle at 38% 36%, rgba(255,255,255,0.18) 0%, rgba(120,80,200,0.12) 40%, rgba(30,20,80,0.7) 100%)`,
              backdropFilter: "blur(2px)",
              // @ts-ignore
              "--glow": `${glowColor}55`,
              animation:
                phase === "playing"
                  ? orbPulse
                    ? "orbPulseIn 4s ease-in-out"
                    : "orbIdle 8s ease-in-out infinite"
                  : "orbIdle 8s ease-in-out infinite",
              boxShadow: `0 0 22px 8px ${glowColor}55`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "box-shadow 0.5s ease",
            }}
          >
            {phase === "done" ? (
              <>
                <span style={{ fontSize: 28 }}>🙏</span>
                <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 600, margin: 0, textAlign: "center" }}>
                  Session<br />Complete
                </p>
              </>
            ) : phase === "ending" ? (
              <>
                <span style={{ fontSize: 26 }}>✨</span>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, margin: 0 }}>Ending…</p>
              </>
            ) : isActive ? (
              <>
                <span style={{ fontSize: 24 }}>{selectedAudio.emoji}</span>
                <p
                  style={{
                    color: "white",
                    fontSize: 26,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    margin: 0,
                    letterSpacing: "0.04em",
                  }}
                >
                  {formatTime(secondsLeft)}
                </p>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 10, margin: 0, letterSpacing: "0.08em" }}>
                  {phase === "paused" ? "PAUSED" : "REMAINING"}
                </p>
              </>
            ) : (
              <>
                <Moon size={30} color="rgba(249,163,22,0.85)" />
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, margin: 0 }}>
                  {selectedTimer.label}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Audio label under orb when playing */}
        {isActive && phase !== "done" && (
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 12,
              marginTop: 10,
              letterSpacing: "0.06em",
              fontWeight: 500,
            }}
          >
            {selectedAudio.emoji}&nbsp;&nbsp;{selectedAudio.label}
          </p>
        )}
      </div>

      {/* ── Play/Pause/Restart CTA ─────────────────────────────── */}
      {phase !== "ending" && (
        <div
          className="night-screen-enter"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            padding: "0 0 20px",
            position: "relative",
            zIndex: 10,
            animationDelay: "0.2s",
          }}
        >
          {phase === "done" ? (
            <button
              onClick={handleStop}
              id="night-restart-btn"
              style={primaryBtnStyle}
            >
              <RotateCcw size={18} /> Start Again
            </button>
          ) : phase === "idle" ? (
            <button
              onClick={handleStart}
              id="night-start-btn"
              style={primaryBtnStyle}
            >
              <Play size={18} style={{ marginLeft: 2 }} /> Begin Session
            </button>
          ) : phase === "paused" ? (
            <>
              <button
                onClick={handleResume}
                id="night-resume-btn"
                style={primaryBtnStyle}
              >
                <Play size={18} style={{ marginLeft: 2 }} /> Resume
              </button>
            </>
          ) : (
            <button
              onClick={handlePause}
              id="night-pause-btn"
              style={secondaryBtnStyle}
            >
              <Pause size={18} /> Pause
            </button>
          )}
        </div>
      )}

      {/* ── Separator ──────────────────────────────────────────── */}
      {!isActive && phase !== "done" && (
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.07)",
            margin: "0 20px 20px",
            position: "relative",
            zIndex: 10,
          }}
        />
      )}

      {/* ── Audio selection ─────────────────────────────────────── */}
      {!isActive && phase !== "done" && (
        <div
          className="night-screen-enter"
          style={{ padding: "0 20px", position: "relative", zIndex: 10, animationDelay: "0.22s" }}
        >
          <p style={sectionLabelStyle}>Choose Audio</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {AUDIO_OPTIONS.map((opt) => {
              const selected = selectedAudio.id === opt.id;
              return (
                <button
                  key={opt.id}
                  id={`night-audio-${opt.id}`}
                  className="night-card-select"
                  onClick={() => setSelectedAudio(opt)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "12px 14px",
                    borderRadius: 14,
                    background: selected
                      ? `linear-gradient(110deg, rgba(245,124,0,0.18), rgba(120,60,200,0.15))`
                      : "rgba(255,255,255,0.04)",
                    border: selected
                      ? `1px solid rgba(245,124,0,0.45)`
                      : "1px solid rgba(255,255,255,0.07)",
                    cursor: "pointer",
                    textAlign: "left",
                    width: "100%",
                  }}
                >
                  <span
                    style={{
                      fontSize: 22,
                      width: 42,
                      height: 42,
                      background: selected
                        ? `${opt.color}28`
                        : "rgba(255,255,255,0.07)",
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      border: selected ? `1px solid ${opt.color}55` : "1px solid transparent",
                    }}
                  >
                    {opt.emoji}
                  </span>
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        margin: 0,
                        color: selected ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.75)",
                        fontSize: 14,
                        fontWeight: selected ? 600 : 400,
                      }}
                    >
                      {opt.label}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        color: "rgba(255,255,255,0.4)",
                        fontSize: 11,
                        marginTop: 2,
                      }}
                    >
                      {opt.sublabel}
                    </p>
                  </div>
                  {selected && (
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#f97316",
                        flexShrink: 0,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Timer selection ─────────────────────────────────────── */}
      {!isActive && phase !== "done" && (
        <div
          className="night-screen-enter"
          style={{ padding: "20px 20px 0", position: "relative", zIndex: 10, animationDelay: "0.3s" }}
        >
          <p style={sectionLabelStyle}>Session Duration</p>
          <div style={{ display: "flex", gap: 10 }}>
            {TIMER_OPTIONS.map((opt) => {
              const selected = selectedTimer.value === opt.value;
              return (
                <button
                  key={opt.value}
                  id={`night-timer-${opt.value}`}
                  className="night-card-select"
                  onClick={() => setSelectedTimer(opt)}
                  style={{
                    flex: 1,
                    padding: "10px 4px",
                    borderRadius: 12,
                    background: selected
                      ? "rgba(245,124,0,0.22)"
                      : "rgba(255,255,255,0.05)",
                    border: selected
                      ? "1px solid rgba(245,124,0,0.5)"
                      : "1px solid rgba(255,255,255,0.08)",
                    color: selected ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
                    fontSize: 13,
                    fontWeight: selected ? 700 : 400,
                    cursor: "pointer",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Volume control (during session) ────────────────────── */}
      {isActive && phase !== "done" && (
        <div
          className="night-screen-enter"
          style={{
            padding: "0 28px 24px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => setIsMuted((m) => !m)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
            >
              {isMuted ? (
                <VolumeX size={18} color="rgba(255,255,255,0.4)" />
              ) : (
                <Volume2 size={18} color="rgba(255,255,255,0.6)" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              style={{
                flex: 1,
                accentColor: "#f97316",
                height: 4,
                cursor: "pointer",
                opacity: isMuted ? 0.35 : 1,
              }}
            />
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, minWidth: 28, textAlign: "right" }}>
              {isMuted ? 0 : volume}%
            </span>
          </div>
        </div>
      )}

      {/* ── Completion message ──────────────────────────────────── */}
      {phase === "done" && (
        <div
          className="night-screen-enter"
          style={{
            textAlign: "center",
            padding: "0 28px 28px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, fontWeight: 600, margin: "0 0 6px" }}>
            Well Done 🌙
          </p>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
            You completed a {selectedTimer.label} {selectedAudio.label.toLowerCase()} session.
            <br />Sleep peacefully. Jai Shri Krishna 🙏
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
            <button onClick={handleStop} style={primaryBtnStyle}>
              <RotateCcw size={16} /> New Session
            </button>
            {onNavigate && (
              <button
                onClick={() => onNavigate("practice-hub")}
                style={{
                  ...secondaryBtnStyle,
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                Practice Hub <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Tip (idle) ──────────────────────────────────────────── */}
      {phase === "idle" && (
        <p
          className="night-screen-enter"
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.22)",
            fontSize: 11,
            padding: "20px 24px 0",
            lineHeight: 1.7,
            position: "relative",
            zIndex: 10,
            animationDelay: "0.38s",
          }}
        >
          ✦ Dim your screen brightness for the best experience ✦
        </p>
      )}
    </div>
  </MobileLayout>
  );
}

// ─── Shared button styles ─────────────────────────────────────────────────────

const primaryBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "13px 32px",
  borderRadius: 50,
  background: "linear-gradient(115deg, #f97316 0%, #ea580c 100%)",
  border: "none",
  color: "white",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 4px 24px rgba(249,115,22,0.4)",
  width: "100%",
  transition: "box-shadow 0.2s ease, transform 0.1s ease",
};

const secondaryBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "12px 28px",
  borderRadius: 50,
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.14)",
  color: "rgba(255,255,255,0.75)",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  width: "100%",
};

const sectionLabelStyle: React.CSSProperties = {
  color: "rgba(255,255,255,0.4)",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  marginBottom: 10,
  margin: "0 0 10px",
};
