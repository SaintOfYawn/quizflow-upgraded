import { useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, BarChart3, Radio, FileText, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import QuizCard from "../components/quiz/quizCard"
import EmptyState from "../components/shared/EmptyState"
import { useQuizStore } from "../store/quizStore"
import { useAuthStore } from "../store/authStore"

const filters = [
  { key: "all", label: "Все" },
  { key: "draft", label: "Черновики" },
  { key: "live", label: "Live" },
  { key: "completed", label: "Завершённые" },
] as const

type FilterKey = (typeof filters)[number]["key"]

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.4 } }),
}

export default function DashboardPage() {
  const quizzes = useQuizStore((s) => s.quizzes)
  const user = useAuthStore((s) => s.user)
  const [filter, setFilter] = useState<FilterKey>("all")

  const filtered = filter === "all" ? quizzes : quizzes.filter((q) => q.status === filter)
  const liveCount = quizzes.filter((q) => q.status === "live").length
  const draftCount = quizzes.filter((q) => q.status === "draft").length
  const completedCount = quizzes.filter((q) => q.status === "completed").length

  const hour = new Date().getHours()
  const greeting = hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер"

  return (
    <PageShell>
      <motion.div initial="hidden" animate="visible">

        {/* ── Welcome ── */}
        <motion.div variants={fadeUp} custom={0} style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em" }}>
                {greeting}{user ? `, ${user.name}` : ""} 👋
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 6 }}>
                Управляйте квизами, запускайте игры и следите за результатами.
              </p>
            </div>
            <Link to="/dashboard/quizzes/new" className="primary-btn" style={{ height: 42, fontSize: 13 }}>
              <Plus size={15} /> Создать квиз
            </Link>
          </div>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          variants={fadeUp}
          custom={1}
          style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 28 }}
        >
          {[
            { icon: FileText, value: quizzes.length, label: "Всего квизов", color: "#c4b5fd" },
            { icon: Radio,    value: liveCount,       label: "Live",          color: "#6ee7b7" },
            { icon: Zap,      value: draftCount,      label: "Черновики",     color: "#fcd34d" },
            { icon: BarChart3,value: completedCount,  label: "Завершённые",   color: "#9898b8" },
          ].map(({ icon: Icon, value, label, color }) => (
            <motion.div
              key={label}
              className="stat-card"
              whileHover={{ y: -2 }}
              style={{ cursor: "default" }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: "var(--radius)",
                background: "rgba(255,255,255,0.06)", display: "grid", placeItems: "center", marginBottom: 12
              }}>
                <Icon size={16} color={color} />
              </div>
              <div className="stat-card__value">{value}</div>
              <div className="stat-card__label">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Filters ── */}
        <motion.div variants={fadeUp} custom={2} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <div className="filter-tabs" style={{ margin: 0 }}>
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
                {f.key !== "all" && (
                  <span style={{
                    marginLeft: 6, padding: "1px 6px", borderRadius: 999, fontSize: 10, fontWeight: 700,
                    background: "rgba(255,255,255,0.1)", color: "var(--text-secondary)"
                  }}>
                    {f.key === "live" ? liveCount : f.key === "draft" ? draftCount : completedCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Quiz grid ── */}
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              <EmptyState
                title="Квизов пока нет"
                text={
                  filter === "all"
                    ? "Создайте свой первый квиз, чтобы начать."
                    : `Нет квизов со статусом «${filters.find((f) => f.key === filter)?.label}».`
                }
              />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              variants={fadeUp}
              custom={3}
              className="quiz-grid"
            >
              {filtered.map((quiz) => (
                <QuizCard key={quiz.id} quiz={quiz} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </PageShell>
  )
}
