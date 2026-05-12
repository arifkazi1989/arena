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
      className={`relative w-full text-left rounded-2xl ${data.bg} overflow-hidden p-5 h-[189px]`}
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
// Screens
// ────────────────────────────────────────────────────────────────────────────

function HomeScreen({ attempts, onCard, attemptCounts }) {
  return (
    <motion.div key="home" {...SCREEN} className="bg-gray-100 min-h-full">
      <div className="h-14 flex items-center px-2 gap-1">
        <IconButton ariaLabel="Back to Pi Lens">
          <ArrowLeft className="w-5 h-5" />
        </IconButton>
        <div className="flex-1 text-center text-[15px] font-bold tracking-[0.18em] text-gray-900">ARENA</div>
        <IconButton ariaLabel="Notifications">
          <Bell className="w-5 h-5" />
        </IconButton>
      </div>
      <div className="px-4">
        <h1 className="text-[28px] font-bold text-gray-900 mt-2 mb-4 leading-tight">Daily Challenge</h1>
        <div className="flex flex-col gap-4 pb-6">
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

  return (
    <div className="min-h-screen bg-gray-200 flex items-start justify-center py-8 font-[Inter,ui-sans-serif,system-ui,sans-serif]">
      <div className="w-[360px] h-[800px] bg-white rounded-3xl overflow-hidden shadow-xl relative">
        <AnimatePresence mode="wait">
          {screen === "home" && (
            <HomeScreen
              attempts={attempts}
              attemptCounts={{ easy: 138, medium: 92, hard: 76 }}
              onCard={handleCard}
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
