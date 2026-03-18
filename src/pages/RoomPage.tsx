import { useEffect, useState, useCallback } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Tag, CheckCircle2, XCircle, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import EmptyState from "../components/shared/EmptyState"
import { useQuizStore } from "../store/quizStore"

const answerColors = ["color-a", "color-b", "color-c", "color-d"]
const answerLetters = ["A", "B", "C", "D"]

export default function RoomPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const quiz = useQuizStore((s) => s.getQuizByCode(code ?? ""))
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [lastGain, setLastGain] = useState<number | null>(null)

  const question = quiz?.questions[index]
  const totalTime = question?.time ?? 0

  useEffect(() => {
    if (question) {
      setTimeLeft(question.time)
      setSelected([])
      setAnswered(false)
      setLastGain(null)
    }
  }, [index, question])

  useEffect(() => {
    if (timeLeft <= 0 || answered) return
    const timer = setTimeout(() => setTimeLeft((p) => p - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft, answered])

  useEffect(() => {
    if (timeLeft === 0 && !answered && question) {
      setAnswered(true)
    }
  }, [timeLeft, answered, question])

  const handleSelect = useCallback((optionIndex: number) => {
    if (answered || !question) return
    if (question.type === "single" || question.type === "image") {
      setSelected([optionIndex])
    } else {
      setSelected((prev) =>
        prev.includes(optionIndex) ? prev.filter((i) => i !== optionIndex) : [...prev, optionIndex]
      )
    }
  }, [answered, question])

  const handleSubmit = () => {
    if (!question || selected.length === 0) return
    setAnswered(true)
    const isCorrect =
      question.correct.length === selected.length &&
      question.correct.every((c) => selected.includes(c))
    if (isCorrect) {
      const timeBonus = Math.round((timeLeft / totalTime) * question.points * 0.5)
      const gain = question.points + timeBonus
      setLastGain(gain)
      setScore((prev) => prev + gain)
    }
  }

  const next = () => {
    if (!quiz) return
    const nextIndex = index + 1
    if (nextIndex >= quiz.questions.length) {
      navigate(`/results/${quiz.code}`)
      return
    }
    setIndex(nextIndex)
  }

  if (!quiz) {
    return (
      <PageShell>
        <EmptyState title="Комната не найдена" text="Проверьте код комнаты или создайте live-квиз в панели." />
      </PageShell>
    )
  }

  if (!question) return null

  const progress = ((index + 1) / quiz.questions.length) * 100
  const timerProgress = totalTime > 0 ? timeLeft / totalTime : 0
  const circumference = 2 * Math.PI * 26
  const timerDanger = timeLeft <= 5

  const getOptionState = (optionIndex: number) => {
    if (!answered) {
      if (selected.includes(optionIndex)) return "selected"
      return "idle"
    }
    if (question.correct.includes(optionIndex)) return "correct"
    if (selected.includes(optionIndex)) return "wrong"
    return "faded"
  }

  return (
    <PageShell>
      {/* ── Progress bar ── */}
      <div className="progress-bar">
        <motion.div
          className="progress-bar__fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      <div className="live-layout">
        {/* ── Main question card ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            className="live-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Card header */}
            <div className="live-card__top">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="tag" style={{ fontSize: 10 }}>
                  {question.type === "single" ? "Одиночный" : question.type === "multi" ? "Множественный" : "Изображение"}
                </span>
                <span className="muted" style={{ fontSize: 12 }}>
                  Вопрос {index + 1} / {quiz.questions.length}
                </span>
              </div>

              {/* Circular timer */}
              <div className="timer-circle">
                <svg viewBox="0 0 56 56">
                  <defs>
                    <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={timerDanger ? "#ef4444" : "#7c3aed"} />
                      <stop offset="100%" stopColor={timerDanger ? "#ef4444" : "#06b6d4"} />
                    </linearGradient>
                  </defs>
                  <circle className="timer-circle__track" cx="28" cy="28" r="26" />
                  <motion.circle
                    className="timer-circle__fill"
                    cx="28" cy="28" r="26"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - timerProgress)}
                    stroke="url(#tg)"
                    style={{ transition: "stroke-dashoffset 1s linear" }}
                  />
                </svg>
                <motion.div
                  className="timer-circle__text"
                  animate={{ color: timerDanger ? "#ef4444" : "var(--text)" }}
                  style={timerDanger ? { fontFamily: "'Syne', sans-serif", fontWeight: 800 } : {}}
                >
                  {timeLeft}
                </motion.div>
              </div>
            </div>

            {/* Question */}
            <div style={{ margin: "18px 0 6px" }}>
              <h3 style={{ fontSize: "clamp(16px, 2.2vw, 22px)", lineHeight: 1.3 }}>{question.title}</h3>
              {question.subtitle && (
                <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 6 }}>{question.subtitle}</p>
              )}
            </div>

            {question.image && (
              <img src={question.image} alt="" className="question-image" />
            )}

            {/* Answer options */}
            <div className="option-list" style={{ margin: "20px 0 18px" }}>
              {question.options.map((option, optionIndex) => {
                const state = getOptionState(optionIndex)
                const isSelected = selected.includes(optionIndex)

                return (
                  <motion.button
                    key={option}
                    className={`option-btn ${answerColors[optionIndex % 4]}`}
                    onClick={() => handleSelect(optionIndex)}
                    disabled={answered}
                    whileTap={!answered ? { scale: 0.97 } : undefined}
                    animate={
                      state === "correct"
                        ? { borderColor: "rgba(16,185,129,0.6)", backgroundColor: "rgba(16,185,129,0.14)", color: "#6ee7b7" }
                        : state === "wrong"
                        ? { borderColor: "rgba(239,68,68,0.6)", backgroundColor: "rgba(239,68,68,0.14)", color: "#fca5a5" }
                        : state === "faded"
                        ? { opacity: 0.35 }
                        : {}
                    }
                    transition={{ duration: 0.25 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      outline: isSelected && !answered
                        ? "2px solid rgba(124,58,237,0.8)"
                        : "2px solid transparent",
                      outlineOffset: "2px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Letter badge */}
                    <span style={{
                      width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                      background: "rgba(0,0,0,0.18)",
                      display: "grid", placeItems: "center",
                      fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 12,
                    }}>
                      {answerLetters[optionIndex]}
                    </span>

                    <span style={{ flex: 1 }}>{option}</span>

                    {/* Selection checkmark */}
                    <AnimatePresence>
                      {isSelected && !answered && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          style={{ color: "#c4b5fd", flexShrink: 0 }}
                        >
                          <CheckCircle2 size={18} />
                        </motion.span>
                      )}
                      {answered && state === "correct" && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          style={{ color: "#6ee7b7", flexShrink: 0 }}
                        >
                          <CheckCircle2 size={18} />
                        </motion.span>
                      )}
                      {answered && state === "wrong" && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          style={{ color: "#fca5a5", flexShrink: 0 }}
                        >
                          <XCircle size={18} />
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* Selection pulse */}
                    {isSelected && !answered && (
                      <motion.div
                        initial={{ opacity: 0.4, scale: 1 }}
                        animate={{ opacity: 0, scale: 1.4 }}
                        transition={{ duration: 0.6 }}
                        style={{
                          position: "absolute", inset: 0,
                          background: "rgba(124,58,237,0.2)",
                          borderRadius: "inherit",
                          pointerEvents: "none",
                        }}
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Result banner */}
            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  style={{
                    marginBottom: 16, padding: "12px 16px", borderRadius: "var(--radius)",
                    background: lastGain !== null
                      ? "rgba(16,185,129,0.12)"
                      : "rgba(239,68,68,0.1)",
                    border: `1px solid ${lastGain !== null ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.25)"}`,
                    display: "flex", alignItems: "center", gap: 10,
                  }}
                >
                  {lastGain !== null ? (
                    <>
                      <CheckCircle2 size={18} color="#6ee7b7" />
                      <span style={{ color: "#6ee7b7", fontWeight: 600, fontSize: 14 }}>
                        Правильно! +{lastGain} очков
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle size={18} color="#fca5a5" />
                      <span style={{ color: "#fca5a5", fontWeight: 600, fontSize: 14 }}>
                        Неправильно. Правильный ответ выделен зелёным.
                      </span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="row-between">
              <span style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 5 }}>
                <Zap size={13} style={{ color: "#c4b5fd" }} />
                {question.points} очков
              </span>

              {!answered ? (
                <motion.button
                  className="primary-btn"
                  onClick={handleSubmit}
                  disabled={selected.length === 0}
                  style={{ opacity: selected.length > 0 ? 1 : 0.4 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Ответить
                </motion.button>
              ) : (
                <motion.button
                  className="primary-btn"
                  onClick={next}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {index + 1 >= quiz.questions.length ? "Результаты →" : "Дальше →"}
                </motion.button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Sidebar ── */}
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>

          {/* Score card */}
          <motion.div
            className="side-card"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            style={{ textAlign: "center" }}
          >
            <h4>Ваш счёт</h4>
            <motion.div
              className="score-big"
              key={score}
              initial={{ scale: 1.2, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {score}
            </motion.div>
            {lastGain !== null && answered && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: 12, color: "#6ee7b7", fontWeight: 600, marginTop: 4 }}
              >
                +{lastGain} за этот вопрос
              </motion.div>
            )}
          </motion.div>

          {/* Room info */}
          <motion.div
            className="side-card"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h4><Users size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: 5 }} />Комната</h4>
            <p style={{ marginBottom: 8 }}>
              Код: <strong style={{ color: "var(--text)", letterSpacing: "0.08em" }}>{quiz.code}</strong>
            </p>
            <p style={{ marginBottom: 0 }}>Игроков: <strong style={{ color: "var(--text)" }}>{quiz.players}</strong></p>
          </motion.div>

          {/* Category */}
          <motion.div
            className="side-card"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4><Tag size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: 5 }} />Категория</h4>
            <p style={{ marginBottom: 8, color: "var(--text)", fontWeight: 600 }}>{quiz.category}</p>
            <div style={{
              height: 4, background: "var(--border)", borderRadius: 999, overflow: "hidden"
            }}>
              <motion.div
                style={{ height: "100%", background: "var(--grad-brand)", borderRadius: 999 }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, textAlign: "center" }}>
              {index + 1} / {quiz.questions.length} вопросов
            </div>
          </motion.div>

          {/* Hint for multi */}
          {question.type === "multi" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                padding: "10px 14px", borderRadius: "var(--radius)",
                background: "rgba(6,182,212,0.08)",
                border: "1px solid rgba(6,182,212,0.2)",
                fontSize: 12, color: "rgba(6,182,212,0.9)",
                lineHeight: 1.5,
              }}
            >
              💡 Можно выбрать несколько вариантов
            </motion.div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
