import { motion } from "framer-motion"
import { Trophy, Medal, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import { seedResults } from "../data/seed"

const placeClass = ["gold", "silver", "bronze"]
const placeEmoji = ["🥇", "🥈", "🥉"]

export default function LeaderboardPage() {
  const sorted = [...seedResults].sort((a, b) => b.score - a.score)
  const top3 = sorted.slice(0, 3)
  const rest = sorted.slice(3)

  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>

        {/* Header */}
        <div className="section-title">
          <span className="section-title__badge"><Trophy size={10} /> Лидерборд</span>
          <h2>Лучшие игроки</h2>
          <p>Общий рейтинг участников по всем квизам.</p>
        </div>

        {/* Podium */}
        <div className="podium" style={{ marginBottom: 32 }}>
          {[1, 0, 2].map((placeIndex, i) => {
            const player = top3[placeIndex]
            if (!player) return null
            const heightMap = ["first", "second", "third"] as const
            const h = heightMap[i]
            return (
              <motion.div
                key={player.id}
                className={`podium__place ${h}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + placeIndex * 0.1, duration: 0.5 }}
              >
                <span className="podium__medal">{placeEmoji[placeIndex]}</span>
                <span className="podium__name">{player.name}</span>
                <span className="podium__score">{player.score} очков</span>
                <span style={{ fontSize: 11, color: "var(--muted)", marginTop: -4 }}>
                  <Zap size={10} style={{ display: "inline", verticalAlign: "middle", marginRight: 3 }} />
                  серия ×{player.streak}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* Full leaderboard */}
        <motion.div
          className="leaderboard"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>
            <Medal size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: 8, color: "#c4b5fd" }} />
            Все участники
          </h3>

          {sorted.map((player, i) => (
            <motion.div
              className="leader-row"
              key={player.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.07 }}
            >
              <div className="leader-row__left">
                <div className={`leader-place ${i < 3 ? placeClass[i] : ""}`}>
                  {i < 3 ? placeEmoji[i] : i + 1}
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
                {/* Mini bar */}
                <div style={{ width: 80, height: 4, background: "var(--border)", borderRadius: 999, overflow: "hidden" }}>
                  <motion.div
                    style={{
                      height: "100%", borderRadius: 999,
                      background: "linear-gradient(90deg,#7c3aed,#06b6d4)"
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(player.score / sorted[0].score) * 100}%` }}
                    transition={{ delay: 0.4 + i * 0.07, duration: 0.6, ease: "easeOut" }}
                  />
                </div>
                <div className="leader-score">{player.score}</div>
                {i === 0 && <Trophy size={15} style={{ color: "var(--gold)" }} />}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </PageShell>
  )
}
