import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Home, RotateCcw, Trophy, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import { seedResults } from "../data/seed"

const medals = ["🥇", "🥈", "🥉"]
const placeClass = ["gold", "silver", "bronze"]
const podiumOrder = [1, 0, 2]

function Confetti() {
  const colors = ["#7c3aed", "#06b6d4", "#f59e0b", "#10b981", "#ec4899", "#3b82f6"]
  const pieces = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2.5,
    color: colors[i % colors.length],
    size: 5 + Math.random() * 9,
    rotation: Math.random() * 360,
  }))
  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            backgroundColor: p.color,
            width: p.size, height: p.size,
            borderRadius: p.size > 11 ? "50%" : 2,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default function ResultsPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 4500)
    return () => clearTimeout(t)
  }, [])

  const sorted = [...seedResults].sort((a, b) => b.score - a.score)
  const top3 = sorted.slice(0, 3)

  return (
    <PageShell>
      <AnimatePresence>{showConfetti && <Confetti />}</AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <motion.span
            className="section-title__badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            style={{ display: "inline-flex" }}
          >
            <Trophy size={10} /> Результаты · {code}
          </motion.span>
          <motion.h2
            style={{
              fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px,4vw,44px)",
              fontWeight: 800, letterSpacing: "-0.04em", marginTop: 14, marginBottom: 8
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Квиз завершён!
          </motion.h2>
          <motion.p
            style={{ color: "var(--text-secondary)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Вот как распределились места. Поздравляем победителей!
          </motion.p>
        </div>

        {/* Podium */}
        <div className="podium">
          {podiumOrder.map((placeIndex, visualPos) => {
            const player = top3[placeIndex]
            if (!player) return null
            const classes = ["second", "first", "third"] as const
            return (
              <motion.div
                key={player.id}
                className={`podium__place ${classes[visualPos]}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + placeIndex * 0.15, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <span className="podium__medal" style={{ fontSize: 36 }}>{medals[placeIndex]}</span>
                <span className="podium__name">{player.name}</span>
                <span className="podium__score">{player.score} очков</span>
                <span style={{ fontSize: 11, color: "var(--muted)" }}>серия ×{player.streak}</span>
              </motion.div>
            )
          })}
        </div>

        {/* Full leaderboard */}
        <motion.div
          className="leaderboard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <h3>
            <Trophy size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: 8, color: "#c4b5fd" }} />
            Все участники
          </h3>
          {sorted.map((player, i) => (
            <motion.div
              className="leader-row"
              key={player.id}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
            >
              <div className="leader-row__left">
                <div className={`leader-place ${i < 3 ? placeClass[i] : ""}`}>
                  {i < 3 ? medals[i] : i + 1}
                </div>
                <div>
                  <div className="leader-name">{player.name}</div>
                  <div className="leader-streak">
                    <Zap size={10} style={{ display: "inline", verticalAlign: "middle", marginRight: 3, color: "#fcd34d" }} />
                    Серия: {player.streak}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 80, height: 4, background: "var(--border)", borderRadius: 999, overflow: "hidden" }}>
                  <motion.div
                    style={{ height: "100%", borderRadius: 999, background: "linear-gradient(90deg,#7c3aed,#06b6d4)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(player.score / sorted[0].score) * 100}%` }}
                    transition={{ delay: 0.65 + i * 0.08, duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                <div className="leader-score">{player.score}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Actions */}
        <motion.div
          style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button className="secondary-btn" onClick={() => navigate("/")}>
            <Home size={14} /> На главную
          </button>
          <button className="primary-btn" onClick={() => navigate("/live")}>
            <RotateCcw size={14} /> Играть снова
          </button>
        </motion.div>
      </motion.div>
    </PageShell>
  )
}
