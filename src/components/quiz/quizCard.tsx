import { motion } from "framer-motion"
import { ArrowRight, FileText, PlayCircle, Users, Edit3 } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import type { Quiz } from "../../types/quiz"

interface QuizCardProps {
  quiz: Quiz
}

export default function QuizCard({ quiz }: QuizCardProps) {
  const navigate = useNavigate()

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="quiz-card"
    >
      {/* Header */}
      <div className="quiz-card__top">
        <span className="tag" style={{ fontSize: 10, padding: "3px 10px" }}>{quiz.category}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className={`quiz-card__status-dot ${quiz.status}`} />
          <span className={`status ${quiz.status}`}>
            {quiz.status === "live" ? "Live" : quiz.status === "draft" ? "Черновик" : "Завершён"}
          </span>
        </div>
      </div>

      {/* Title & description */}
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>

      {/* Meta */}
      <div className="quiz-card__meta">
        <span>
          <span style={{
            width: 20, height: 20, borderRadius: 5, background: "var(--violet-subtle)",
            display: "inline-grid", placeItems: "center", verticalAlign: "middle", marginRight: 6
          }}>
            <FileText size={11} color="#c4b5fd" />
          </span>
          {quiz.questions.length} вопросов
        </span>
        <span>
          <span style={{
            width: 20, height: 20, borderRadius: 5, background: "var(--violet-subtle)",
            display: "inline-grid", placeItems: "center", verticalAlign: "middle", marginRight: 6
          }}>
            <Users size={11} color="#c4b5fd" />
          </span>
          {quiz.players} игроков
        </span>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, color: "var(--text)", letterSpacing: "0.06em" }}>
          🔑 {quiz.code}
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 8 }}>
        {quiz.status === "live" ? (
          <button
            className="primary-btn"
            style={{ flex: 1, justifyContent: "center", height: 38, fontSize: 13 }}
            onClick={() => navigate(`/room/${quiz.code}`)}
          >
            <PlayCircle size={14} /> Войти
          </button>
        ) : (
          <Link
            to={`/dashboard/quizzes/${quiz.id}/edit`}
            className="ghost-btn"
            style={{ flex: 1, justifyContent: "center", height: 38, fontSize: 13 }}
          >
            <Edit3 size={14} /> Редактировать
          </Link>
        )}

        <Link
          to={`/dashboard/quizzes/${quiz.id}/edit`}
          className="ghost-btn"
          style={{
            width: 38, height: 38, padding: 0, justifyContent: "center", flexShrink: 0,
            display: quiz.status === "live" ? "inline-flex" : "none"
          }}
          title="Редактировать"
        >
          <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  )
}
