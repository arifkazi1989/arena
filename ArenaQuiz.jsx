/**
 * Pi-Lens Arena — Quiz Prototype (PRD-aligned)
 * Single-file React component implementing the Daily Challenges flow per
 *   GC PRD: Vibe Coding — Daily Challenges (May 2026).
 *
 * Stack: React + Tailwind CSS + Framer Motion + lucide-react + KaTeX.
 * Drop into a Vite/CRA React project, install:
 *   npm i framer-motion lucide-react katex
 *   import "katex/dist/katex.min.css"   // include in your app entry once
 *
 * Source of truth: Figma "Pi-Lens-Arena" file, section 63:1204, reconciled
 * against the PRD. PRD hex values take precedence where they differ.
 */

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  X,
  List,
  Bell,
  ChevronLeft,
  Check,
  Trophy,
  Share2,
  ArrowRight,
  ArrowLeft,
  Users,
  Swords,
  Search,
  Copy,
} from "lucide-react";
import { TOPIC_SVGS, TOPIC_META } from "./topic-svgs";

// ────────────────────────────────────────────────────────────────────────────
// Admin-configurable feedback messages (PRD §Check Actions)
// ────────────────────────────────────────────────────────────────────────────
const CORRECT_MSGS = [
  "Correct answer. Great job!",
  "Nailed it. Keep going!",
  "Spot on. Nice work!",
  "Excellent — that's right.",
];
const WRONG_MSGS = [
  (correct) => `Sorry, ${correct} is correct.`,
  (correct) => `Not quite. The correct answer is ${correct}.`,
  (correct) => `Close, but ${correct} is the right call.`,
  (correct) => `Almost — the right answer is ${correct}.`,
];

// ────────────────────────────────────────────────────────────────────────────
// Question data (LaTeX + image fields supported)
// ────────────────────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    q: "Which law explains why a passenger lunges forward when a moving car suddenly stops?",
    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"],
    correct: 0,
    rationale: "This is explained by Newton's First Law (the law of inertia).",
  },
  {
    q: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Pascal", "Watt"],
    correct: 1,
    rationale: "Force is measured in newtons (N), defined as 1 kg·m/s².",
  },
  {
    q: "Which law is expressed by the equation",
    latex: "F = m \\cdot a",
    options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"],
    correct: 1,
    rationale: "Newton's Second Law: force equals mass times acceleration.",
  },
  {
    q: "When you push a wall, the wall pushes back with equal force. Which law?",
    options: ["First Law", "Second Law", "Third Law", "Law of Conservation"],
    correct: 2,
    rationale: "Newton's Third Law: every action has an equal and opposite reaction.",
  },
  {
    q: "Looking at the system below, which body is in equilibrium?",
    image: "diagram-blocks",
    options: ["Block A only", "Block B only", "Both A and B", "Neither"],
    correct: 2,
    rationale: "Both blocks have zero net force when the system is at rest.",
  },
  {
    q: "Doubling the mass while keeping force constant changes acceleration how?",
    options: ["Doubles", "Halves", "Stays the same", "Quadruples"],
    correct: 1,
    rationale: "From a = F / m, doubling m halves a.",
  },
  {
    q: "What is inertia proportional to?",
    options: ["Velocity", "Acceleration", "Mass", "Distance"],
    correct: 2,
    rationale: "Inertia is the resistance to change in motion and is proportional to mass.",
  },
  {
    q: "A rocket launches by expelling gas downward. Which law explains lift?",
    options: ["First Law", "Second Law", "Third Law", "Universal Gravitation"],
    correct: 2,
    rationale: "Action-reaction: gas pushed down, rocket pushed up.",
  },
  {
    q: "On a frictionless surface, a sliding puck will…",
    options: [
      "Slow and stop",
      "Speed up over time",
      "Continue at the same velocity",
      "Curve to the right",
    ],
    correct: 2,
    rationale: "First Law: with no net force, velocity is constant.",
  },
  {
    q: "Weight is the force of gravity on a mass. Its formula is",
    latex: "W = m \\cdot g",
    options: ["W = m·a", "Above", "W = F·d", "W = ½mv²"],
    correct: 1,
    rationale: "Weight equals mass times gravitational acceleration g.",
  },
];

// Leaderboard — multiple users may share a rank (e.g. ties on score+time).
const LEADERBOARD = [
  { name: "Aahana", score: 98, time: 71 },
  { name: "Advait", score: 98, time: 74 },
  { name: "Ishaan", score: 87, time: 70 },
  { name: "Diya", score: 65, time: 80 },
  { name: "Ananya", score: 59, time: 92 },
  { name: "Rohan", score: 58, time: 88 },
  { name: "Saanvi", score: 45, time: 110 },
  { name: "Karan", score: 43, time: 120 },
  { name: "Meera", score: 34, time: 132 },
  { name: "Aarav", score: 23, time: 140 },
];

// Difficulty cards. `topicId` keys into TOPIC_SVGS for the artwork; the human
// display name is derived from TOPIC_META[topicId].name. In production these
// three topics will be picked at random per daily refresh from the full 104.
const DIFFICULTIES = [
  { id: "easy",   label: "EASY",   count: 10, topicId: "hydrocarbons",   bg: "bg-[#D0F0D3]", accent: "text-[#378567]" },
  { id: "medium", label: "MEDIUM", count: 10, topicId: "thermodynamics", bg: "bg-[#FDDCAB]", accent: "text-[#B65A1F]" },
  { id: "hard",   label: "HARD",   count: 10, topicId: "laws-of-motion", bg: "bg-[#FECDCA]", accent: "text-[#B42318]" },
];

// ────────────────────────────────────────────────────────────────────────────
// 1v1 Battle — constants + helpers
// ────────────────────────────────────────────────────────────────────────────
const BATTLE_TIME_PER_Q = 10;           // seconds per question
const BATTLE_QCOUNT = 10;               // total questions per match
const BATTLE_PTS = { correct: 3, wrong: 0, none: 0 };
const BATTLE_RAIL_MAX = 30;             // 10 correct × 3 — clamps the side-rail fill
const BATTLE_REVEAL_HOLD = 1000;        // ms to hold the reveal before advancing
const SUBJECT_FILTERS = ["All", "Physics", "Chemistry", "Biology"];

function cumulativeBattleScore(responses, correctIndices, upToIndex) {
  let s = 0;
  for (let i = 0; i < upToIndex; i++) {
    const r = responses[i];
    if (!r || r.o === null || r.o === undefined) continue;
    s += r.o === correctIndices[i] ? BATTLE_PTS.correct : BATTLE_PTS.wrong;
  }
  return s;
}

function finalBattleScore(responses, correctIndices) {
  return cumulativeBattleScore(responses, correctIndices, responses.length);
}

function encodeBattleLink(topicId, responses) {
  const payload = { t: topicId, r: responses.map((r) => ({ o: r?.o ?? null, ms: r?.ms ?? null })) };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#battle=${b64}`;
}

function decodeBattleHash(hash) {
  const m = (hash || "").match(/#battle=([\w-]+)/);
  if (!m) return null;
  try {
    const b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(escape(atob(b64)));
    const obj = JSON.parse(json);
    if (!obj.t || !Array.isArray(obj.r)) return null;
    return obj;
  } catch {
    return null;
  }
}

const SCREEN = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.36, ease: [0.2, 0.8, 0.2, 1] },
};
const SHEET = {
  initial: { y: "100%" },
  animate: { y: 0 },
  exit: { y: "100%" },
  transition: { duration: 0.36, ease: [0.2, 0, 0, 1] },
};
const SPRING = { type: "spring", stiffness: 360, damping: 32 };

function formatTime(s) {
  const mm = Math.floor(s / 60).toString().padStart(2, "0");
  const ss = (Math.floor(s) % 60).toString().padStart(2, "0");
  return `${mm}:${ss}`;
}
function pickRandom(arr, seed) {
  return arr[Math.abs(seed) % arr.length];
}

// ────────────────────────────────────────────────────────────────────────────
// Atoms
// ────────────────────────────────────────────────────────────────────────────

function IconButton({ children, onClick, ariaLabel, className = "" }) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`w-10 h-10 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-100 active:scale-95 transition ${className}`}
    >
      {children}
    </button>
  );
}

function Pill({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-gray-100 text-gray-700 text-[13px] font-semibold ${className}`}>
      {children}
    </span>
  );
}

function Button({ children, variant = "primary", onClick, disabled, full, icon, size = "md" }) {
  const sizes = { md: "h-12 px-4 text-[14px]", sm: "h-9 px-3 text-[13px]" };
  const variants = {
    primary:   "bg-gray-900 text-white hover:bg-black",
    correct:   "bg-[#378567] text-white hover:brightness-110",
    danger:    "bg-[#F16F59] text-white hover:brightness-110",
    secondary: "bg-white text-gray-900 border border-gray-900 hover:bg-gray-50",
    ghost:     "bg-white text-gray-900 hover:bg-gray-50",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-xl font-semibold inline-flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]} ${full ? "w-full" : ""}`}
    >
      {children}
      {icon}
    </button>
  );
}

function Latex({ children, displayMode }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, { displayMode: !!displayMode, throwOnError: false });
    } catch {
      return children;
    }
  }, [children, displayMode]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function DemoImage({ kind }) {
  if (kind === "diagram-blocks") {
    return (
      <div className="w-full bg-gray-50 rounded-xl border border-gray-200 p-3 my-3">
        <svg viewBox="0 0 280 100" className="w-full h-24">
          <line x1="10" y1="80" x2="270" y2="80" stroke="#9CA3AF" strokeWidth="2" />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={20 + i * 20} y1="80" x2={10 + i * 20} y2="92" stroke="#9CA3AF" strokeWidth="1" />
          ))}
          <rect x="60" y="40" width="50" height="40" fill="#FECDCA" stroke="#B42318" strokeWidth="1.5" />
          <text x="85" y="65" textAnchor="middle" fontSize="14" fontWeight="600" fill="#111827">A</text>
          <rect x="170" y="20" width="50" height="60" fill="#D0F0D3" stroke="#378567" strokeWidth="1.5" />
          <text x="195" y="55" textAnchor="middle" fontSize="14" fontWeight="600" fill="#111827">B</text>
        </svg>
      </div>
    );
  }
  return null;
}

function DifficultyCard({ data, attemptStatus, onClick }) {
  const ctaLabel = attemptStatus === "in-progress" ? "Resume" : attemptStatus === "completed" ? "View" : "Start";
  const ctaPrimary = attemptStatus === "not-started";
  const ctaCls = ctaPrimary
    ? "inline-flex items-center justify-center px-5 h-10 rounded-xl bg-gray-900 text-white text-[13px] font-semibold"
    : "inline-flex items-center justify-center px-5 h-10 rounded-xl bg-white border border-gray-900 text-gray-900 text-[13px] font-semibold";
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.99 }}
      className={`relative w-full text-left rounded-2xl ${data.bg} overflow-hidden p-5 h-[160px]`}
    >
      {/* PRD: image slot is a fixed 120×120 box pinned to top-right.
          overflow-hidden prevents any artwork bleeding past the corner.
          The accent class sets `currentColor` for the SVG inside. */}
      <div className={`absolute top-0 right-0 w-[120px] h-[120px] overflow-hidden pointer-events-none ${data.accent}`}>
        {(() => {
          const Art = TOPIC_SVGS[data.topicId];
          return Art ? <Art /> : null;
        })()}
      </div>
      <div className="relative flex flex-col h-full justify-between">
        <div>
          <div className={`text-[11px] font-bold tracking-wider ${data.accent}`}>
            {data.label} <span className="opacity-60 mx-1">·</span> {data.count} QUESTIONS
          </div>
          <div className="mt-1.5 text-[20px] font-bold text-gray-900 leading-tight max-w-[170px]">
            {TOPIC_META[data.topicId]?.name || ""}
          </div>
        </div>
        <div className="flex items-end justify-between">
          <span className={ctaCls}>{ctaLabel}</span>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-gray-700">
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> {data.attempts}
            </span>
            <span className="inline-flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" /> Avg Score {data.avg}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function OptionBubble({ letter, label, state, onClick, disabled }) {
  const styles = {
    default:            "bg-white border-gray-200 text-gray-900",
    selected:           "bg-white border-gray-900 text-gray-900",
    correct:            "bg-[#D0F0D3] border-[#378567] text-gray-900",
    incorrect:          "bg-[#FFE6E2] border-[#F16F59] text-gray-900",
    "revealed-correct": "bg-white border-[#378567] text-gray-900",
  };
  const circle = {
    default:            "bg-gray-100 text-gray-700 border border-gray-200",
    selected:           "bg-gray-900 text-white",
    correct:            "bg-[#378567] text-white",
    incorrect:          "bg-[#F16F59] text-white",
    "revealed-correct": "bg-[#378567] text-white",
  };
  const inner =
    state === "correct" || state === "revealed-correct" ? (
      <Check className="w-4 h-4" strokeWidth={3} />
    ) : state === "incorrect" ? (
      <X className="w-4 h-4" strokeWidth={3} />
    ) : (
      letter
    );
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? { scale: 0.995 } : undefined}
      transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
      className={`w-full min-h-16 px-3 py-3 rounded-xl border-2 flex items-center gap-3 text-left transition-colors ${styles[state]} ${disabled ? "cursor-default" : "hover:border-gray-400"}`}
    >
      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${circle[state]}`}>
        {inner}
      </span>
      <span className="text-[14px] flex-1">{label}</span>
    </motion.button>
  );
}

function IndexDot({ n, status, current }) {
  const styles = {
    unattempted: "bg-[#E4E7EA] text-gray-700",
    correct:     "bg-[#D0F0D3] text-[#235741]",
    incorrect:   "bg-[#FDA29B] text-[#7A271A]",
    skipped:     "bg-[#E4E7EA] text-gray-700",
  };
  return (
    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-[15px] font-bold ${styles[status]} ${current ? "ring-2 ring-gray-900 ring-offset-2" : ""}`}>
      {n}
    </div>
  );
}

function Modal({ open, title, body, primaryLabel, secondaryLabel, onPrimary, onSecondary, primaryVariant = "primary" }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-900/40"
            onClick={onSecondary}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={SPRING}
            className="relative bg-white rounded-2xl p-5 w-full shadow-xl"
          >
            <div className="text-[16px] font-semibold text-gray-900 leading-snug">{title}</div>
            {body && <div className="mt-1 text-[13px] text-gray-600">{body}</div>}
            <div className="flex flex-col gap-2 mt-4">
              <Button variant={primaryVariant} full onClick={onPrimary}>{primaryLabel}</Button>
              <Button variant="secondary" full onClick={onSecondary}>{secondaryLabel}</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// 1v1 Battle — atoms
// ────────────────────────────────────────────────────────────────────────────

// Stroke states: 'default' (neutral), 'correct' (green), 'wrong' (red), 'empty' (greyed out — opponent not yet present).
function BattleAvatar({ label, stroke = "default", size = 36 }) {
  const ringColor = { default: "#9CA3AF", correct: "#378567", wrong: "#F16F59", empty: "#E5E7EB" }[stroke];
  const filled = stroke !== "empty";
  return (
    <div
      className="rounded-full flex items-center justify-center text-[12px] font-bold shrink-0"
      style={{
        width: size,
        height: size,
        background: filled ? "#E0E7FF" : "#F3F4F6",
        color: filled ? "#3730A3" : "#D1D5DB",
        boxShadow: `0 0 0 4px ${ringColor}`,
      }}
    >
      {filled ? label : "?"}
    </div>
  );
}

function CountdownRing({ secondsLeft, totalSeconds = BATTLE_TIME_PER_Q, size = 40 }) {
  const radius = (size - 6) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  const dashOffset = circ * (1 - pct);
  const stroke = secondsLeft <= 3 ? "#F16F59" : "#111827";
  const num = Math.max(0, Math.ceil(secondsLeft));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth="3" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          style={{ transition: "stroke-dashoffset 0.1s linear, stroke 0.2s" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[12px] font-bold text-gray-900 tabular-nums">
        {num}
      </div>
    </div>
  );
}

function PlayerHeaderBlock({ side, name, score, avatarLabel, avatarStroke }) {
  const rightAlign = side === "right";
  return (
    <div className={`flex items-center gap-2 ${rightAlign ? "flex-row-reverse" : ""}`} style={{ width: 107 }}>
      <BattleAvatar label={avatarLabel} stroke={avatarStroke} size={32} />
      <div className={`flex flex-col ${rightAlign ? "items-end" : "items-start"} min-w-0`}>
        <div className="text-[12px] font-medium text-gray-500 leading-none truncate">{name}</div>
        <div className="text-[20px] font-bold text-gray-900 leading-tight tabular-nums">{score}</div>
      </div>
    </div>
  );
}

// Vertical 6px rail along the screen edge. Fill height = clamp(score, 0, 30) / 30.
// Color flips green/red while the current round's response is revealed, then resets neutral.
function SideRail({ side, score, color }) {
  const pct = Math.max(0, Math.min(1, score / BATTLE_RAIL_MAX)) * 100;
  const fill = color === "correct" ? "#378567" : color === "wrong" ? "#F16F59" : "#111827";
  return (
    <div
      className={`absolute ${side === "left" ? "left-0" : "right-0"} w-[6px] bg-gray-100`}
      style={{ top: 156, bottom: 93 }}
    >
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: `${pct}%`, background: fill, transition: "height 0.3s ease, background 0.2s" }}
      />
    </div>
  );
}

// Each option shows up to two side-arrows: left = P1's pick indicator, right = P2's pick indicator.
// State per side: 'none' | 'correct' (green) | 'wrong' (red).
// Left edge = current player ("you"). Right edge = opponent.
// Triangles point inward (apex toward option content), flat side flush with edge.
function BattleOptionBubble({ label, leftState, rightState, disabled, onClick, selected }) {
  let fillCls = "bg-white border-gray-200 text-gray-900";
  if (leftState === "correct" || rightState === "correct") fillCls = "bg-[#D0F0D3] border-[#378567] text-gray-900";
  else if (leftState === "wrong" || rightState === "wrong") fillCls = "bg-[#FFE6E2] border-[#F16F59] text-gray-900";
  else if (selected) fillCls = "bg-white border-gray-900 text-gray-900";

  const arrowColor = (s) => (s === "correct" ? "#378567" : s === "wrong" ? "#F16F59" : null);
  const lc = arrowColor(leftState);
  const rc = arrowColor(rightState);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-full h-16 px-10 rounded-xl border-2 flex items-center justify-center transition-colors overflow-hidden ${fillCls} ${disabled ? "cursor-default" : "hover:border-gray-400 active:scale-[0.99]"}`}
    >
      {lc && (
        <svg className="absolute left-0 top-1/2 -translate-y-1/2" width="16" height="32" viewBox="0 0 16 32" aria-hidden>
          <polygon points="0,0 16,16 0,32" fill={lc} />
        </svg>
      )}
      {rc && (
        <svg className="absolute right-0 top-1/2 -translate-y-1/2" width="16" height="32" viewBox="0 0 16 32" aria-hidden>
          <polygon points="16,0 0,16 16,32" fill={rc} />
        </svg>
      )}
      <span className="text-[14px] font-semibold text-center">{label}</span>
    </button>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Screens
// ────────────────────────────────────────────────────────────────────────────

function BattleHomeCard({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.99 }}
      className="relative w-full text-left rounded-2xl overflow-hidden p-4 h-[112px]"
      style={{ background: "linear-gradient(135deg, #4338CA 0%, #7C3AED 100%)" }}
    >
      <div className="absolute top-0 right-0 w-[112px] h-[112px] flex items-center justify-center opacity-20 pointer-events-none">
        <Swords className="w-20 h-20 text-white" />
      </div>
      <div className="relative flex items-center justify-between h-full gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wider text-white/80">1v1 BATTLE</div>
          <div className="mt-1 text-[18px] font-bold text-white leading-tight max-w-[200px]">
            Challenge a friend
          </div>
          <div className="mt-0.5 text-[11px] text-white/80 max-w-[200px]">
            10 questions · 10s each · Share the link
          </div>
        </div>
        <span className="shrink-0 inline-flex items-center justify-center px-4 h-9 rounded-xl bg-white text-gray-900 text-[13px] font-semibold gap-1.5">
          <Swords className="w-4 h-4" /> Start
        </span>
      </div>
    </motion.button>
  );
}

function HomeScreen({ attempts, onCard, attemptCounts, onStartBattle }) {
  return (
    <motion.div key="home" {...SCREEN} className="h-full overflow-y-auto bg-gray-100">
      <div className="h-14 flex items-center px-2 gap-1">
        <IconButton ariaLabel="Back to Pi Lens">
          <ArrowLeft className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-bold tracking-[0.18em] text-gray-900">ARENA</div>
        <IconButton ariaLabel="Notifications">
          <Bell className="w-5 h-5" />
        </IconButton>
      </div>
      <div className="px-4 pb-4">
        <h1 className="text-[24px] font-bold text-gray-900 mt-1 mb-3 leading-tight">Daily Challenge</h1>
        <div className="flex flex-col gap-3">
          {DIFFICULTIES.map((d) => (
            <DifficultyCard
              key={d.id}
              data={{
                ...d,
                attempts: attemptCounts[d.id] || 120,
                avg: { easy: "7.5", medium: "5.2", hard: "6.4" }[d.id],
              }}
              attemptStatus={attempts[d.id]?.status || "not-started"}
              onClick={() => onCard(d.id)}
            />
          ))}
        </div>
        <h2 className="text-[16px] font-bold text-gray-900 mt-4 mb-2 leading-tight">Play with friends</h2>
        <BattleHomeCard onClick={onStartBattle} />
      </div>
    </motion.div>
  );
}

function QuizScreen({
  diffId,
  chapterTopic,
  qIndex,
  question,
  selected,
  setSelected,
  status,
  onCheck,
  onNext,
  onSkip,
  onCloseRequest,
  onSubmitRequest,
  onOpenIndex,
  timer,
  currentMsg,
}) {
  const isChecked = status !== "idle";
  const isLast = qIndex === QUESTIONS.length - 1;
  const correctIndex = question.correct;

  function stateForOption(i) {
    if (!isChecked) return selected === i ? "selected" : "default";
    if (status === "checked-correct" && i === correctIndex) return "correct";
    if (status === "checked-incorrect") {
      if (i === selected) return "incorrect";
      if (i === correctIndex) return "revealed-correct";
    }
    return "default";
  }

  let sheet = null;
  if (status === "idle" && selected === null) {
    sheet = (
      <div className="px-6 py-4 text-center bg-white border-t border-gray-100" key="skip">
        {!isLast && (
          <button onClick={onSkip} className="text-[14px] font-semibold text-gray-700 underline underline-offset-4">
            Skip question
          </button>
        )}
      </div>
    );
  } else if (status === "idle" && selected !== null) {
    sheet = (
      <motion.div {...SHEET} className="px-4 py-4 bg-white border-t border-gray-100" key="check">
        <Button variant="primary" full onClick={onCheck}>Check</Button>
      </motion.div>
    );
  } else if (status === "checked-correct") {
    sheet = (
      <motion.div {...SHEET} className="bg-[#D0F0D3]" key="cf">
        <div className="px-4 py-3 text-[#235741] text-[14px] font-semibold">{currentMsg}</div>
        <div className="px-4 pb-4">
          <Button variant="correct" full onClick={onNext} icon={<ArrowRight className="w-4 h-4" />}>
            {isLast ? "Submit" : "Next"}
          </Button>
        </div>
      </motion.div>
    );
  } else if (status === "checked-incorrect") {
    sheet = (
      <motion.div {...SHEET} className="bg-[#FFE6E2]" key="if">
        <div className="px-4 py-3 text-[#9A2A1A] text-[14px] font-semibold">{currentMsg}</div>
        <div className="px-4 pb-4">
          <Button variant="primary" full onClick={onNext} icon={<ArrowRight className="w-4 h-4" />}>
            {isLast ? "Submit" : "Next"}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div key={`quiz-${qIndex}`} {...SCREEN} className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100">
        <IconButton ariaLabel="Close" onClick={onCloseRequest}>
          <X className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-semibold text-gray-900 truncate">{chapterTopic}</div>
        <button
          onClick={onSubmitRequest}
          className="px-3 h-9 rounded-lg text-[13px] font-semibold text-gray-900 hover:bg-gray-100 transition"
        >
          Submit
        </button>
      </div>

      {/* Sub-header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          onClick={onOpenIndex}
          className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-gray-100 text-gray-700 text-[13px] font-semibold hover:bg-gray-200 transition"
        >
          <List className="w-4 h-4" />
          Question {qIndex + 1} of {QUESTIONS.length}
        </button>
        <Pill>{formatTime(timer)}</Pill>
      </div>

      {/* Scrollable body — pb leaves room for the docked sheet */}
      <div className="flex-1 overflow-y-auto pb-[140px]">
        <div className="px-6 pt-2">
          <h2 className="text-[18px] font-bold text-gray-900 leading-snug">
            {question.q}
            {question.latex && (
              <span className="block mt-2 text-[20px]">
                <Latex displayMode>{question.latex}</Latex>
              </span>
            )}
          </h2>
          {question.image && <DemoImage kind={question.image} />}
        </div>
        <div className="px-4 mt-5 flex flex-col gap-2">
          {question.options.map((opt, i) => (
            <OptionBubble
              key={i}
              letter={String.fromCharCode(65 + i)}
              label={opt}
              state={stateForOption(i)}
              onClick={() => !isChecked && setSelected(i)}
              disabled={isChecked}
            />
          ))}
        </div>
      </div>

      {/* Bottom-docked sheet */}
      <div className="absolute inset-x-0 bottom-0 z-10" style={{ boxShadow: "0 -8px 24px rgba(17,24,39,0.06)" }}>
        <AnimatePresence mode="wait">{sheet}</AnimatePresence>
      </div>
    </motion.div>
  );
}

function IndexDrawer({ open, onClose, answers, current, onJump }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/40 z-20"
          />
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.36, ease: [0.2, 0, 0, 1] }}
            className="absolute inset-y-0 left-0 w-[300px] bg-white z-30 flex flex-col"
            style={{ boxShadow: "0 8px 24px rgba(17,24,39,0.12)" }}
          >
            <div className="h-14 flex items-center px-3 gap-2 border-b border-gray-100">
              <IconButton ariaLabel="Close index" onClick={onClose}>
                <ChevronLeft className="w-5 h-5" />
              </IconButton>
              <div className="text-[15px] font-semibold text-gray-900">All Questions</div>
            </div>
            <div className="px-4 mt-3 grid grid-cols-4 gap-3">
              {QUESTIONS.map((_, i) => (
                <button key={i} onClick={() => onJump(i)} className="block">
                  <IndexDot n={i + 1} status={answers[i]?.status || "unattempted"} current={i === current} />
                </button>
              ))}
            </div>
            <div className="mt-auto px-4 py-3 text-[11px] text-gray-500 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#D0F0D3]" /> Correct
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FDA29B]" /> Wrong
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#E4E7EA]" /> Unattempted
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function MedalIcon({ rank }) {
  const fill = rank === 1 ? "#F5B400" : rank === 2 ? "#A4ACBA" : "#CD7F32";
  const ring = rank === 1 ? "#B07A00" : rank === 2 ? "#6B7280" : "#8B4513";
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold text-white shrink-0"
      style={{ background: fill, boxShadow: `0 0 0 2px white, 0 0 0 3px ${ring}` }}
    >
      {rank}
    </div>
  );
}

function RankCircle({ rank, isUser }) {
  if (rank <= 3) return <MedalIcon rank={rank} />;
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold text-white shrink-0"
      style={{ background: isUser ? "#7C3AED" : "#A78BFA" }}
    >
      {rank}
    </div>
  );
}

function LeaderRow({ row, isUser }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${isUser ? "border" : ""}`}
      style={isUser ? { background: "#F3E8FF", borderColor: "#7C3AED" } : null}
    >
      <RankCircle rank={row.rank} isUser={isUser} />
      <div className="flex-1 text-[14px] font-semibold text-gray-900 truncate">{row.name}</div>
      <div className="text-[12px] text-gray-500 tabular-nums">{formatTime(row.time)}</div>
      <div className="w-10 text-right text-[14px] font-bold text-gray-900 tabular-nums">{row.score}</div>
    </div>
  );
}

function ResultScreen({ score, time, onReview, onShare, onClose, topic, userName = "You" }) {
  const correctCount = score;
  const wrongCount = QUESTIONS.length - score;

  // Compute the user's rank (higher score wins; tiebreak by lower time).
  const sorted = [...LEADERBOARD, { name: userName, score, time, _self: true }]
    .sort((a, b) => b.score - a.score || a.time - b.time);
  let r = 0, prevScore = null, prevTime = null;
  const ranked = sorted.map((row, i) => {
    if (!(prevScore === row.score && prevTime === row.time)) {
      r = i + 1;
      prevScore = row.score;
      prevTime = row.time;
    }
    return { ...row, rank: r };
  });
  const userRow = ranked.find((x) => x._self);
  const others = ranked.filter((x) => !x._self);

  return (
    <motion.div key="result" {...SCREEN} className="h-full flex flex-col bg-gray-100">
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100 bg-white">
        <IconButton ariaLabel="Close" onClick={onClose}>
          <X className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-semibold text-gray-900">Results</div>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-center text-[16px] font-bold text-gray-900">{topic}</div>
            <div className="flex items-center justify-center gap-3 mt-3 mb-3">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-[36px] font-bold text-gray-900 leading-none tabular-nums">
                {score}/{QUESTIONS.length}
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 text-[12px] text-gray-700">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px]" style={{ background: "#3CCB7F" }} />
                {correctCount} Correct
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px]" style={{ background: "#F97066" }} />
                {wrongCount} Wrong
              </span>
              <span className="text-gray-500 tabular-nums">{formatTime(time)}</span>
            </div>
            <div className="mt-3 flex justify-center">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg"
                style={{ background: "#F3E8FF", color: "#5B21B6" }}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span className="text-[12px] font-semibold">Your rank {userRow?.rank}/150</span>
              </span>
            </div>
          </div>

          <div className="flex gap-2 mt-3">
            <Button variant="secondary" full onClick={onReview}>Review answers</Button>
            <button
              onClick={onShare}
              className="h-12 px-5 rounded-xl bg-white border border-gray-900 text-gray-900 text-[14px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>

          <div className="mt-5">
            <div className="text-center text-[13px] font-semibold text-gray-700 mb-2">Leaderboard</div>
            {userRow && (
              <div className="mb-2">
                <LeaderRow row={userRow} isUser />
              </div>
            )}
            <div className="bg-white rounded-2xl divide-y divide-gray-100">
              {others.map((row, i) => (
                <LeaderRow key={i} row={row} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// 1v1 Battle — screens
// ────────────────────────────────────────────────────────────────────────────

function BattleTopicSelect({ onPick, onClose }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const topics = useMemo(() => {
    const all = Object.entries(TOPIC_META).map(([id, m]) => ({ id, ...m }));
    return all
      .filter((t) => (filter === "All" ? true : t.subject === filter))
      .filter((t) => (query ? t.name.toLowerCase().includes(query.toLowerCase()) : true))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [filter, query]);

  return (
    <motion.div key="battle-topic" {...SCREEN} className="h-full flex flex-col bg-gray-100">
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100 bg-white">
        <IconButton ariaLabel="Back" onClick={onClose}>
          <ArrowLeft className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-semibold text-gray-900">Choose a topic</div>
        <div className="w-10" />
      </div>
      <div className="px-4 pt-3 bg-white border-b border-gray-100 pb-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-gray-100 text-[14px] text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto -mx-1 px-1">
          {SUBJECT_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`shrink-0 px-3 h-8 rounded-full text-[12px] font-semibold transition ${
                filter === s ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {topics.length === 0 ? (
          <div className="text-center text-[13px] text-gray-500 mt-8">No topics match.</div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {topics.map((t) => {
              const Art = TOPIC_SVGS[t.id];
              return (
                <button
                  key={t.id}
                  onClick={() => onPick(t.id)}
                  className="bg-white rounded-2xl p-3 flex flex-col items-center text-center hover:bg-gray-50 active:scale-[0.99] transition"
                >
                  <div className="w-14 h-14 text-gray-700">{Art ? <Art /> : null}</div>
                  <div className="mt-1.5 text-[12px] font-semibold text-gray-900 leading-tight line-clamp-2">{t.name}</div>
                  <div className="mt-1 text-[10px] font-medium text-gray-400">{t.subject}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Per-question reveal phase semantics:
//   playing   — timer counting; awaiting locks.
//   revealing — all relevant reveals settled; holding BATTLE_REVEAL_HOLD before advancing.
// Renders from the perspective of "you" (whoever is currently playing) on the left.
// In p1 mode you = P1, in p2 mode you = P2 — the opponent is always on the right.
function BattleQuizScreen({
  qIndex,
  question,
  selected,
  onLock,
  onClose,
  timerSeconds,
  phase,
  // "you" side (left)
  youScore,
  youAvatarStroke,
  youRailColor,
  youLabel,
  youAvatarText,
  youResponse,
  revealYouPick,
  // "opponent" side (right)
  oppScore,
  oppAvatarStroke,
  oppRailColor,
  oppLabel,
  oppAvatarText,
  oppResponse,
  revealOppPick,
  hasOpponent,
}) {
  const correctIndex = question.correct;

  function optionStates(i) {
    let leftState = "none";
    let rightState = "none";
    if (revealYouPick && youResponse && youResponse.o === i) {
      leftState = youResponse.o === correctIndex ? "correct" : "wrong";
    }
    if (revealOppPick && oppResponse && oppResponse.o === i) {
      rightState = oppResponse.o === correctIndex ? "correct" : "wrong";
    }
    return { leftState, rightState };
  }

  const roundProgressPct = (qIndex / BATTLE_QCOUNT) * 100;

  return (
    <motion.div key={`battle-${qIndex}`} {...SCREEN} className="h-full flex flex-col bg-white relative">
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100">
        <IconButton ariaLabel="Close" onClick={onClose}>
          <X className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-bold tracking-[0.18em] text-gray-900">ARENA</div>
        <div className="w-10" />
      </div>
      <div className="h-[5px] bg-gray-100">
        <div className="h-full bg-gray-900" style={{ width: `${roundProgressPct}%`, transition: "width 0.3s" }} />
      </div>

      <div className="px-4 pt-4 flex items-center justify-between">
        <PlayerHeaderBlock
          side="left"
          name={youLabel}
          score={youScore}
          avatarLabel={youAvatarText}
          avatarStroke={youAvatarStroke}
        />
        <CountdownRing secondsLeft={timerSeconds} totalSeconds={BATTLE_TIME_PER_Q} size={40} />
        <PlayerHeaderBlock
          side="right"
          name={oppLabel}
          score={hasOpponent ? oppScore : "--"}
          avatarLabel={oppAvatarText}
          avatarStroke={oppAvatarStroke}
        />
      </div>

      <div className="flex-1 overflow-y-auto pb-[110px] pt-4">
        <div className="px-6 mb-5 min-h-[130px] flex items-center justify-center text-center">
          <h2 className="text-[16px] font-bold text-gray-900 leading-snug">
            {question.q}
            {question.latex && (
              <span className="block mt-2 text-[18px]">
                <Latex displayMode>{question.latex}</Latex>
              </span>
            )}
          </h2>
        </div>
        <div className="px-4 flex flex-col gap-2">
          {question.options.map((opt, i) => {
            const { leftState, rightState } = optionStates(i);
            return (
              <BattleOptionBubble
                key={i}
                label={opt}
                leftState={leftState}
                rightState={rightState}
                disabled={phase !== "playing" || selected !== null}
                selected={selected === i}
                onClick={() => onLock(i)}
              />
            );
          })}
        </div>
      </div>

      <SideRail side="left" score={youScore === "--" ? 0 : youScore} color={youRailColor} />
      <SideRail side="right" score={hasOpponent && oppScore !== "--" ? oppScore : 0} color={oppRailColor} />

      <div className="absolute inset-x-0 bottom-0 h-[93px] flex items-center justify-center bg-white border-t border-gray-100">
        {phase === "playing" && selected === null && (
          <button
            onClick={() => onLock(null)}
            className="text-[13px] font-semibold text-gray-700 underline underline-offset-4"
          >
            Skip question
          </button>
        )}
      </div>
    </motion.div>
  );
}

function BattleResultScreen({ mode, topicName, p1Score, p2Score, p1Responses, p2Responses, correctIndices, onClose, onPlayAgain, shareUrl }) {
  const [copied, setCopied] = useState(false);

  const isP2 = mode === "p2";
  // "You" perspective: in p1 mode you = P1; in p2 mode you = P2.
  const youScore = isP2 ? p2Score : p1Score;
  const oppScore = isP2 ? p1Score : p2Score;
  const youResponses = isP2 ? p2Responses : p1Responses;
  const oppResponses = isP2 ? p1Responses : p2Responses;
  const youLabel = isP2 ? "Player 2" : "Player 1";
  const oppLabel = isP2 ? "Player 1" : "Player 2";
  const youAvatarText = isP2 ? "P2" : "P1";
  const oppAvatarText = isP2 ? "P1" : "P2";

  const winner = isP2 ? (youScore > oppScore ? "you" : youScore < oppScore ? "opp" : "tie") : null;
  const banner =
    !isP2
      ? "Challenge sent — waiting for Player 2"
      : winner === "tie"
      ? "It's a tie!"
      : winner === "you"
      ? "You won!"
      : "Player 1 won";

  function statusFor(r, i) {
    if (!r || r.o === null || r.o === undefined) return "none";
    return r.o === correctIndices[i] ? "correct" : "wrong";
  }

  async function handleCopy() {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        return;
      }
    } catch {
      // fall through to execCommand fallback
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      // give up — the input is still selectable for manual Cmd+C
    }
  }

  return (
    <motion.div key="battle-result" {...SCREEN} className="h-full flex flex-col bg-gray-100">
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100 bg-white">
        <IconButton ariaLabel="Close" onClick={onClose}>
          <X className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-semibold text-gray-900">Battle Result</div>
        <div className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-4 space-y-3">
          <div className="bg-white rounded-2xl p-5 text-center">
            <div className="text-[12px] font-semibold text-gray-500">{topicName}</div>
            <div className="mt-3 text-[16px] font-bold text-gray-900">{banner}</div>
            <div className="mt-4 flex items-center justify-center gap-6">
              <div className="flex flex-col items-center">
                <BattleAvatar label={youAvatarText} stroke={isP2 && winner === "you" ? "correct" : "default"} size={48} />
                <div className="mt-2 text-[12px] text-gray-500">{youLabel}</div>
                <div className="text-[24px] font-bold text-gray-900 tabular-nums">{youScore}</div>
              </div>
              <div className="text-[14px] font-bold text-gray-400">vs</div>
              <div className="flex flex-col items-center">
                <BattleAvatar
                  label={oppAvatarText}
                  stroke={!isP2 ? "empty" : winner === "opp" ? "correct" : "default"}
                  size={48}
                />
                <div className="mt-2 text-[12px] text-gray-500">{oppLabel}</div>
                <div className="text-[24px] font-bold text-gray-900 tabular-nums">{isP2 ? oppScore : "--"}</div>
              </div>
            </div>
          </div>

          {isP2 && (
            <div className="bg-white rounded-2xl p-4">
              <div className="text-[12px] font-semibold text-gray-700 mb-2">Question-by-question</div>
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: BATTLE_QCOUNT }).map((_, i) => {
                  const sYou = statusFor(youResponses[i], i);
                  const sOpp = statusFor(oppResponses[i], i);
                  const dot = (s) => (s === "correct" ? "#378567" : s === "wrong" ? "#F16F59" : "#E5E7EB");
                  return (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="w-3 h-3 rounded-full" style={{ background: dot(sYou) }} />
                      <span className="w-3 h-3 rounded-full" style={{ background: dot(sOpp) }} />
                      <span className="text-[9px] text-gray-400 tabular-nums">{i + 1}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center gap-3 text-[10px] text-gray-500">
                <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: "#378567" }} /> correct</span>
                <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: "#F16F59" }} /> wrong</span>
                <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: "#E5E7EB" }} /> no response</span>
              </div>
            </div>
          )}

          {!isP2 ? (
            <div className="bg-white rounded-2xl p-4 space-y-3">
              <div className="text-[13px] text-gray-700">Send this link to a friend. They'll see your responses after they answer each question.</div>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={shareUrl}
                  className="flex-1 h-10 px-3 rounded-lg bg-gray-100 text-[12px] text-gray-800 outline-none"
                  onClick={(e) => e.currentTarget.select()}
                />
                <button
                  onClick={handleCopy}
                  className={`h-10 px-3 rounded-lg text-white text-[12px] font-semibold inline-flex items-center gap-1.5 transition active:scale-[0.98] ${copied ? "bg-[#378567]" : "bg-gray-900"}`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <Button variant="secondary" full onClick={onPlayAgain}>
                <Swords className="w-4 h-4" /> New battle
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <Button variant="primary" full onClick={onPlayAgain}>
                <Swords className="w-4 h-4" /> Start your own battle
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ReviewScreen({ qIndex, answers, onPrev, onNext, onClose, chapterTopic }) {
  const q = QUESTIONS[qIndex];
  const a = answers[qIndex] || { status: "skipped", selected: null };
  const isFirst = qIndex === 0;
  const isLast = qIndex === QUESTIONS.length - 1;

  function stateForOption(i) {
    if (a.status === "skipped") {
      if (i === q.correct) return "revealed-correct";
      return "default";
    }
    if (a.selected === i && a.status === "correct") return "correct";
    if (a.selected === i && a.status === "incorrect") return "incorrect";
    if (i === q.correct && a.status === "incorrect") return "revealed-correct";
    return "default";
  }

  const responseLine =
    a.status === "skipped" ? (
      <span className="text-[#9A2A1A]">You skipped</span>
    ) : a.status === "incorrect" ? (
      <span className="text-[#9A2A1A]">Your response: {String.fromCharCode(65 + a.selected)}</span>
    ) : (
      <span className="text-[#235741]">Your response: {String.fromCharCode(65 + a.selected)}</span>
    );

  return (
    <motion.div key={`review-${qIndex}`} {...SCREEN} className="h-full flex flex-col bg-gray-100">
      <div className="h-14 flex items-center px-2 gap-1 border-b border-gray-100 bg-white">
        <IconButton ariaLabel="Close" onClick={onClose}>
          <X className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-semibold text-gray-900 truncate">{chapterTopic}</div>
        <div className="w-10" />
      </div>

      <div className="px-4 pt-3 pb-2 flex items-center justify-between bg-white border-b border-gray-100">
        <Pill>
          <List className="w-4 h-4" />
          Question {qIndex + 1} of {QUESTIONS.length}
        </Pill>
        <Pill
          className={
            a.status === "correct"
              ? "bg-[#D0F0D3] text-[#235741]"
              : a.status === "incorrect"
              ? "bg-[#FFE6E2] text-[#9A2A1A]"
              : "bg-gray-100 text-gray-600"
          }
        >
          {a.status === "correct" ? "Correct" : a.status === "incorrect" ? "Incorrect" : "Skipped"}
        </Pill>
      </div>

      {/* Scrollable body — pb leaves room for the docked sheet */}
      <div className="flex-1 overflow-y-auto pb-[200px]">
        <div className="px-6 pt-4">
          <h2 className="text-[18px] font-bold text-gray-900 leading-snug">
            {q.q}
            {q.latex && (
              <span className="block mt-2 text-[20px]">
                <Latex displayMode>{q.latex}</Latex>
              </span>
            )}
          </h2>
          {q.image && <DemoImage kind={q.image} />}
        </div>
        <div className="px-4 mt-5 flex flex-col gap-2">
          {q.options.map((opt, i) => (
            <OptionBubble key={i} letter={String.fromCharCode(65 + i)} label={opt} state={stateForOption(i)} disabled />
          ))}
        </div>
      </div>

      {/* Bottom-docked feedback + nav */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-white border-t border-gray-100" style={{ boxShadow: "0 -8px 24px rgba(17,24,39,0.06)" }}>
        <div className="px-6 pt-3 pb-2">
          <div className="text-[13px] font-semibold">{responseLine}</div>
          <div className="text-[13px] text-gray-700 mt-1">
            <span className="font-semibold">Correct answer: {String.fromCharCode(65 + q.correct)}</span>
            {" — "}
            {q.rationale}
          </div>
        </div>
        <div className="px-4 pb-4 pt-2 flex gap-2">
          <Button variant="secondary" full onClick={onPrev} disabled={isFirst}>
            <ArrowLeft className="w-4 h-4" /> Previous
          </Button>
          <Button variant="primary" full onClick={onNext} disabled={isLast}>
            Next <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// App
// ────────────────────────────────────────────────────────────────────────────

function simulatedFullAttempt(score) {
  const out = {};
  for (let i = 0; i < QUESTIONS.length; i++) {
    if (i < score) out[i] = { selected: QUESTIONS[i].correct, status: "correct" };
    else if (i === QUESTIONS.length - 1) out[i] = { selected: null, status: "skipped" };
    else {
      const wrong = (QUESTIONS[i].correct + 1) % QUESTIONS[i].options.length;
      out[i] = { selected: wrong, status: "incorrect" };
    }
  }
  return out;
}
function makeUniformTimers(total, n) {
  const each = Math.max(1, Math.round(total / n));
  const out = {};
  for (let i = 0; i < n; i++) out[i] = each;
  return out;
}

export default function ArenaQuiz() {
  const [attempts, setAttempts] = useState({
    easy:   { status: "in-progress", currentQ: 1, answers: { 0: { selected: 0, status: "correct" } }, score: 0, totalTime: 12, qTimers: { 0: 12 } },
    medium: { status: "completed",   currentQ: 9, answers: simulatedFullAttempt(7), score: 7, totalTime: 73, qTimers: makeUniformTimers(73, 10) },
    hard:   { status: "not-started" },
  });

  const [screen, setScreen] = useState("home");
  const [currentDiff, setCurrentDiff] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("idle");
  const [answers, setAnswers] = useState({});
  const [qTimers, setQTimers] = useState({});
  const [timer, setTimer] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  // ─── 1v1 Battle state ────────────────────────────────────────────────────
  // mode: null | 'p1' | 'p2'. Topic is a slug from TOPIC_META.
  const [battleMode, setBattleMode] = useState(null);
  const [battleTopic, setBattleTopic] = useState(null);
  const [battleP1Responses, setBattleP1Responses] = useState([]); // [{o, ms}, ...]
  const [battleP2Responses, setBattleP2Responses] = useState([]);
  const [battleQIndex, setBattleQIndex] = useState(0);
  const [battleSelected, setBattleSelected] = useState(null);     // index | null (locked once non-null OR phase=revealing)
  const [battleLockedNull, setBattleLockedNull] = useState(false); // true when player skipped/timed-out without picking
  const [battleLockMs, setBattleLockMs] = useState(null);          // ms-elapsed at the exact lock instant (p2 mode)
  const [battleQStartTs, setBattleQStartTs] = useState(0);
  const [battleNowTs, setBattleNowTs] = useState(0);
  const [battlePhase, setBattlePhase] = useState("playing");      // 'playing' | 'revealing'
  const [battleShareUrl, setBattleShareUrl] = useState("");

  // Parse #battle=... on mount and jump straight to P2 playthrough.
  useEffect(() => {
    const data = decodeBattleHash(window.location.hash);
    if (!data) return;
    const responses = Array.from({ length: BATTLE_QCOUNT }, (_, i) => data.r[i] || { o: null, ms: null });
    startBattle({ mode: "p2", topicId: data.t, p1Responses: responses });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Battle timer — tick every 100ms while playing.
  useEffect(() => {
    if (screen !== "battle-quiz" || battlePhase !== "playing") return;
    const t = setInterval(() => setBattleNowTs(Date.now()), 100);
    return () => clearInterval(t);
  }, [screen, battlePhase, battleQIndex]);

  const battleElapsedMs = Math.max(0, battleNowTs - battleQStartTs);
  const battleTimerSeconds = Math.max(0, BATTLE_TIME_PER_Q - battleElapsedMs / 1000);

  // Auto-advance triggers — driven by timer expiry or "all reveals complete".
  useEffect(() => {
    if (screen !== "battle-quiz" || battlePhase !== "playing") return;
    const p1r = battleMode === "p2" ? battleP1Responses[battleQIndex] : null;
    const p2Locked = battleSelected !== null || battleLockedNull;

    // In p1 mode: lock event drives reveal directly via handler. Only fall here for timeout.
    if (battleMode === "p1") {
      if (battleElapsedMs >= BATTLE_TIME_PER_Q * 1000) {
        commitBattleAndReveal();
      }
      return;
    }

    // In p2 mode: round ends when timer expires OR when both P1 and P2 reveal events have fired.
    const p1RevealTime = p1r && p1r.ms !== null ? p1r.ms : BATTLE_TIME_PER_Q * 1000;
    const p1Revealed = battleElapsedMs >= p1RevealTime;
    if (p2Locked && p1Revealed) {
      commitBattleAndReveal();
      return;
    }
    if (battleElapsedMs >= BATTLE_TIME_PER_Q * 1000) {
      commitBattleAndReveal();
    }
  }, [battleNowTs, battleSelected, battleLockedNull, battlePhase, screen, battleMode, battleQIndex]);

  // Reveal → advance after BATTLE_REVEAL_HOLD ms.
  useEffect(() => {
    if (screen !== "battle-quiz" || battlePhase !== "revealing") return;
    const t = setTimeout(() => advanceBattleQuestion(), BATTLE_REVEAL_HOLD);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battlePhase, battleQIndex, screen]);

  const chapterTopic = currentDiff
    ? TOPIC_META[DIFFICULTIES.find((d) => d.id === currentDiff).topicId]?.name || ""
    : "";

  useEffect(() => {
    if (screen !== "quiz") return;
    const t = setInterval(() => {
      setQTimers((prev) => ({ ...prev, [qIndex]: (prev[qIndex] || 0) + 1 }));
    }, 1000);
    return () => clearInterval(t);
  }, [screen, qIndex]);

  useEffect(() => {
    setTimer(qTimers[qIndex] || 0);
  }, [qTimers, qIndex]);

  const totalTime = useMemo(() => Object.values(qTimers).reduce((a, b) => a + b, 0), [qTimers]);
  const score = useMemo(() => Object.values(answers).filter((a) => a.status === "correct").length, [answers]);

  function handleCard(diffId) {
    const a = attempts[diffId];
    if (a.status === "completed") {
      setCurrentDiff(diffId);
      setAnswers(a.answers || {});
      setQTimers(a.qTimers || makeUniformTimers(a.totalTime, QUESTIONS.length));
      setScreen("result");
      return;
    }
    setCurrentDiff(diffId);
    const startAt = a.status === "in-progress" ? a.currentQ || 0 : 0;
    setQIndex(startAt);
    setSelected(null);
    setStatus("idle");
    setAnswers(a.status === "in-progress" ? a.answers || {} : {});
    setQTimers(a.status === "in-progress" ? a.qTimers || {} : {});
    setScreen("quiz");
  }

  function handleCheck() {
    const q = QUESTIONS[qIndex];
    const correct = selected === q.correct;
    const msg = correct
      ? pickRandom(CORRECT_MSGS, qIndex + selected)
      : pickRandom(WRONG_MSGS, qIndex + selected)(String.fromCharCode(65 + q.correct));
    setFeedbackMsg(msg);
    setStatus(correct ? "checked-correct" : "checked-incorrect");
    setAnswers((prev) => ({ ...prev, [qIndex]: { selected, status: correct ? "correct" : "incorrect" } }));
  }

  function commitAndAdvance() {
    if (qIndex + 1 >= QUESTIONS.length) {
      persistAttempt({ status: "completed" });
      setScreen("result");
      return;
    }
    setQIndex(qIndex + 1);
    setSelected(null);
    setStatus("idle");
    setFeedbackMsg("");
  }

  function handleSkip() {
    setAnswers((prev) => ({ ...prev, [qIndex]: { selected: null, status: "skipped" } }));
    if (qIndex + 1 >= QUESTIONS.length) {
      persistAttempt({ status: "completed" });
      setScreen("result");
      return;
    }
    setQIndex(qIndex + 1);
    setSelected(null);
    setStatus("idle");
  }

  function jumpToQuestion(i) {
    setIndexOpen(false);
    setQIndex(i);
    setSelected(null);
    const a = answers[i];
    if (!a) setStatus("idle");
    else if (a.status === "correct") {
      setSelected(a.selected);
      setStatus("checked-correct");
      setFeedbackMsg(pickRandom(CORRECT_MSGS, i));
    } else if (a.status === "incorrect") {
      setSelected(a.selected);
      setStatus("checked-incorrect");
      setFeedbackMsg(pickRandom(WRONG_MSGS, i)(String.fromCharCode(65 + QUESTIONS[i].correct)));
    } else setStatus("idle");
  }

  function persistAttempt(patch) {
    setAttempts((prev) => ({
      ...prev,
      [currentDiff]: {
        ...prev[currentDiff],
        ...patch,
        answers,
        qTimers,
        score,
        totalTime,
        currentQ: qIndex,
      },
    }));
  }

  function confirmExit() {
    persistAttempt({ status: Object.keys(answers).length ? "in-progress" : attempts[currentDiff].status || "not-started" });
    setExitOpen(false);
    setScreen("home");
  }
  function confirmSubmit() {
    persistAttempt({ status: "completed" });
    setSubmitOpen(false);
    setScreen("result");
  }

  // ─── 1v1 Battle handlers ────────────────────────────────────────────────
  function startBattle({ mode, topicId, p1Responses }) {
    setBattleMode(mode);
    setBattleTopic(topicId);
    setBattleQIndex(0);
    setBattleSelected(null);
    setBattleLockedNull(false);
    setBattleLockMs(null);
    setBattlePhase("playing");
    const now = Date.now();
    setBattleQStartTs(now);
    setBattleNowTs(now);
    setBattleP1Responses(mode === "p1" ? [] : p1Responses);
    setBattleP2Responses(mode === "p2" ? [] : []);
    setBattleShareUrl("");
    setScreen("battle-quiz");
  }

  function lockBattleSelection(optionIndex) {
    if (battlePhase !== "playing") return;
    const ms = Date.now() - battleQStartTs;
    if (optionIndex === null) {
      setBattleLockedNull(true);
      setBattleLockMs(null);
    } else {
      if (battleSelected !== null) return;
      setBattleSelected(optionIndex);
      setBattleLockMs(ms);
    }
    if (battleMode === "p1") {
      // Solo: lock event ends the round immediately.
      commitBattleAndReveal({ override: { o: optionIndex, ms: optionIndex === null ? null : ms } });
    }
    // p2 mode: the reveal-trigger effect handles the round-end timing.
  }

  function commitBattleAndReveal(opts = {}) {
    setBattlePhase("revealing");
    if (battleMode === "p1") {
      const o = opts.override ? opts.override.o : null;
      const ms = opts.override ? opts.override.ms : null;
      setBattleP1Responses((prev) => {
        const next = prev.slice();
        next[battleQIndex] = { o, ms };
        return next;
      });
    } else {
      const o = battleSelected;
      const ms = battleSelected !== null ? battleLockMs : null;
      setBattleP2Responses((prev) => {
        const next = prev.slice();
        next[battleQIndex] = { o, ms };
        return next;
      });
    }
  }

  function advanceBattleQuestion() {
    const nextQ = battleQIndex + 1;
    if (nextQ >= BATTLE_QCOUNT) {
      finishBattle();
      return;
    }
    setBattleQIndex(nextQ);
    setBattleSelected(null);
    setBattleLockedNull(false);
    setBattleLockMs(null);
    setBattlePhase("playing");
    const now = Date.now();
    setBattleQStartTs(now);
    setBattleNowTs(now);
  }

  function finishBattle() {
    if (battleMode === "p1") {
      // Build the share link from the just-recorded P1 responses.
      // The current state may not yet reflect the last commit; read fresh.
      setBattleP1Responses((p1r) => {
        const url = encodeBattleLink(battleTopic, p1r);
        setBattleShareUrl(url);
        return p1r;
      });
    }
    setScreen("battle-result");
  }

  function exitBattleToHome() {
    if (window.location.hash) {
      try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch {}
    }
    setBattleMode(null);
    setBattleTopic(null);
    setBattleP1Responses([]);
    setBattleP2Responses([]);
    setBattleQIndex(0);
    setBattleSelected(null);
    setBattleLockedNull(false);
    setBattleLockMs(null);
    setBattleShareUrl("");
    setScreen("home");
  }

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(battleShareUrl);
    } catch {
      // fallback noop — input is selectable
    }
  }

  // ─── Battle view-model (derived per-frame) ──────────────────────────────
  // Re-derived on each render so the timer drives reveals.
  const battleQuestion = QUESTIONS[battleQIndex % QUESTIONS.length];
  const correctIndices = useMemo(
    () => Array.from({ length: BATTLE_QCOUNT }, (_, i) => QUESTIONS[i % QUESTIONS.length].correct),
    []
  );

  // Compute a view-model from the *current player's* perspective ("you" on the left).
  // In p1 mode: you = P1 (originator). In p2 mode: you = P2 (responder).
  function buildBattleViewModel() {
    const isP2 = battleMode === "p2";
    const p1r = isP2 ? battleP1Responses[battleQIndex] : null;
    const p2HasLocked = battleSelected !== null || battleLockedNull;

    // In p2 mode: P1's reveal fires at t >= p1.ms (recorded), or at end of round if p1 timed out.
    // In p1 mode: P1 is "you" — reveal fires when phase enters revealing.
    const p1RevealFired = (() => {
      if (battlePhase === "revealing") return true;
      if (!isP2) return false;
      if (!p1r) return battleElapsedMs >= BATTLE_TIME_PER_Q * 1000;
      const rt = p1r.ms !== null ? p1r.ms : BATTLE_TIME_PER_Q * 1000;
      return battleElapsedMs >= rt;
    })();

    function tint(resp, fired) {
      if (!fired || !resp || resp.o === null) return "default";
      return resp.o === correctIndices[battleQIndex] ? "correct" : "wrong";
    }
    function addRoundDelta(score, resp) {
      if (!resp || resp.o === null) return score;
      return score + (resp.o === correctIndices[battleQIndex] ? BATTLE_PTS.correct : BATTLE_PTS.wrong);
    }

    // ─── Compute per-player primitives first, then map to you/opp at the end.
    const cumP1Prior = cumulativeBattleScore(battleP1Responses, correctIndices, battleQIndex);
    const cumP2Prior = cumulativeBattleScore(battleP2Responses, correctIndices, battleQIndex);

    let p1Score = cumP1Prior;
    let p2Score = cumP2Prior;

    if (isP2) {
      // p2 mode: P1's contribution lights up at p1.ms
      if (p1RevealFired) p1Score = addRoundDelta(p1Score, p1r);
      if (battlePhase === "revealing") p2Score = addRoundDelta(p2Score, battleP2Responses[battleQIndex]);
    } else {
      // p1 mode: P1 IS you. Their own commit lights up on revealing phase.
      if (battlePhase === "revealing") p1Score = addRoundDelta(p1Score, battleP1Responses[battleQIndex]);
    }

    // P1's response object (for arrow + tint)
    const p1Resp = isP2 ? p1r : (battlePhase === "revealing" ? battleP1Responses[battleQIndex] : null);
    // P2's response object — live selection while playing, committed during revealing.
    const p2Resp = isP2
      ? (battlePhase === "revealing"
          ? battleP2Responses[battleQIndex]
          : (battleSelected !== null ? { o: battleSelected, ms: battleLockMs } : null))
      : null;

    // Reveal rules (per latest spec):
    //   • "Your" arrow reveals immediately when you commit.
    //   • Opponent's arrow reveals only after BOTH (a) their recorded ms has passed AND
    //     (b) you've committed your own answer OR the round timer has expired.
    //     Before that, only their correctness indicators (score, rail, avatar stroke) update —
    //     not their option choice.
    const timeUp = battleElapsedMs >= BATTLE_TIME_PER_Q * 1000;
    const revealYouPick = isP2 ? p2HasLocked : (battlePhase === "revealing");
    const revealOppPick = isP2 ? (p1RevealFired && (p2HasLocked || timeUp)) : false;

    // Tints
    const p1Tint = tint(p1Resp, isP2 ? p1RevealFired : (battlePhase === "revealing"));
    const p2Tint = isP2 ? tint(p2Resp, revealYouPick) : "empty";

    // ─── Map to "you" / "opp" based on mode ─────────────────────────────
    if (isP2) {
      return {
        youScore: p2Score, oppScore: p1Score,
        youAvatarStroke: p2Tint, oppAvatarStroke: p1Tint,
        youRailColor: p2Tint, oppRailColor: p1Tint,
        youLabel: "Player 2", oppLabel: "Player 1",
        youAvatarText: "P2", oppAvatarText: "P1",
        youResponse: p2Resp, oppResponse: p1Resp,
        revealYouPick, revealOppPick,
        hasOpponent: true,
      };
    }
    return {
      youScore: p1Score, oppScore: 0,
      youAvatarStroke: p1Tint, oppAvatarStroke: "empty",
      youRailColor: p1Tint, oppRailColor: "default",
      youLabel: "Player 1", oppLabel: "Waiting…",
      youAvatarText: "P1", oppAvatarText: "P2",
      youResponse: p1Resp, oppResponse: null,
      revealYouPick, revealOppPick,
      hasOpponent: false,
    };
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-start justify-center py-8 font-[Inter,ui-sans-serif,system-ui,sans-serif]">
      <div className="w-[360px] h-[800px] bg-white rounded-3xl overflow-hidden shadow-xl relative">
        <AnimatePresence mode="wait">
          {screen === "home" && (
            <HomeScreen
              attempts={attempts}
              attemptCounts={{ easy: 138, medium: 92, hard: 76 }}
              onCard={handleCard}
              onStartBattle={() => setScreen("battle-topic")}
            />
          )}
          {screen === "battle-topic" && (
            <BattleTopicSelect
              onPick={(topicId) => startBattle({ mode: "p1", topicId, p1Responses: [] })}
              onClose={exitBattleToHome}
            />
          )}
          {screen === "battle-quiz" && (() => {
            const vm = buildBattleViewModel();
            return (
              <BattleQuizScreen
                qIndex={battleQIndex}
                question={battleQuestion}
                selected={battleSelected}
                onLock={lockBattleSelection}
                onClose={exitBattleToHome}
                timerSeconds={battleTimerSeconds}
                phase={battlePhase}
                youScore={vm.youScore}
                youAvatarStroke={vm.youAvatarStroke}
                youRailColor={vm.youRailColor}
                youLabel={vm.youLabel}
                youAvatarText={vm.youAvatarText}
                youResponse={vm.youResponse}
                revealYouPick={vm.revealYouPick}
                oppScore={vm.oppScore}
                oppAvatarStroke={vm.oppAvatarStroke}
                oppRailColor={vm.oppRailColor}
                oppLabel={vm.oppLabel}
                oppAvatarText={vm.oppAvatarText}
                oppResponse={vm.oppResponse}
                revealOppPick={vm.revealOppPick}
                hasOpponent={vm.hasOpponent}
              />
            );
          })()}
          {screen === "battle-result" && (
            <BattleResultScreen
              mode={battleMode}
              topicName={TOPIC_META[battleTopic]?.name || ""}
              p1Score={finalBattleScore(battleP1Responses, correctIndices)}
              p2Score={finalBattleScore(battleP2Responses, correctIndices)}
              p1Responses={battleP1Responses}
              p2Responses={battleP2Responses}
              correctIndices={correctIndices}
              shareUrl={battleShareUrl}
              onClose={exitBattleToHome}
              onPlayAgain={() => {
                setBattleMode(null);
                setScreen("battle-topic");
              }}
            />
          )}
          {screen === "quiz" && (
            <QuizScreen
              diffId={currentDiff}
              chapterTopic={chapterTopic}
              qIndex={qIndex}
              question={QUESTIONS[qIndex]}
              selected={selected}
              setSelected={setSelected}
              status={status}
              onCheck={handleCheck}
              onNext={commitAndAdvance}
              onSkip={handleSkip}
              onCloseRequest={() => setExitOpen(true)}
              onSubmitRequest={() => setSubmitOpen(true)}
              onOpenIndex={() => setIndexOpen(true)}
              timer={timer}
              currentMsg={feedbackMsg}
            />
          )}
          {screen === "result" && (
            <ResultScreen
              score={score || attempts[currentDiff]?.score || 0}
              time={totalTime || attempts[currentDiff]?.totalTime || 0}
              topic={chapterTopic}
              onReview={() => {
                setReviewIndex(0);
                setScreen("review");
              }}
              onShare={() => {}}
              onClose={() => setScreen("home")}
            />
          )}
          {screen === "review" && (
            <ReviewScreen
              qIndex={reviewIndex}
              answers={answers}
              chapterTopic={chapterTopic}
              onPrev={() => setReviewIndex((i) => Math.max(0, i - 1))}
              onNext={() => setReviewIndex((i) => Math.min(QUESTIONS.length - 1, i + 1))}
              onClose={() => setScreen("result")}
            />
          )}
        </AnimatePresence>

        <IndexDrawer
          open={indexOpen}
          onClose={() => setIndexOpen(false)}
          answers={answers}
          current={qIndex}
          onJump={jumpToQuestion}
        />

        <Modal
          open={exitOpen}
          title="Exit the quiz?"
          body="You can resume later from where you left off."
          primaryLabel="Continue"
          secondaryLabel="Exit"
          primaryVariant="primary"
          onPrimary={() => setExitOpen(false)}
          onSecondary={confirmExit}
        />
        <Modal
          open={submitOpen}
          title="Submit now?"
          body="Are you sure you want to submit? You won't be able to make changes."
          primaryLabel="Yes, submit"
          secondaryLabel="No, keep going"
          primaryVariant="primary"
          onPrimary={confirmSubmit}
          onSecondary={() => setSubmitOpen(false)}
        />
      </div>
    </div>
  );
}
