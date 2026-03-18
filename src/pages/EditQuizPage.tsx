import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"
import { Save, AlertCircle, ArrowLeft, Trash2, Check } from "lucide-react"
import QuestionEditor from "../components/quiz/QuestionEditor"
import QuestionPreview from "../components/quiz/QuestionPreview"
import PageShell from "../components/layout/PageShell"
import EmptyState from "../components/shared/EmptyState"
import { useQuizStore } from "../store/quizStore"
import { categories } from "../data/seed"
import type { Question } from "../types/quiz"

export default function EditQuizPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getQuizById, updateQuiz } = useQuizStore()
  const existing = getQuizById(id ?? "")

  const [quiz, setQuiz] = useState(existing ?? null)
  const [saved, setSaved] = useState(false)

  if (!quiz) {
    return (
      <PageShell>
        <EmptyState title="Квиз не найден" text="Такого квиза нет. Проверьте ссылку или создайте новый." />
      </PageShell>
    )
  }

  const addQuestion = (question: Question) => {
    setQuiz((prev) => prev ? { ...prev, questions: [...prev.questions, question] } : prev)
    toast.success("Вопрос добавлен")
  }

  const removeQuestion = (qid: string) => {
    setQuiz((prev) => prev ? { ...prev, questions: prev.questions.filter((q) => q.id !== qid) } : prev)
    toast("Вопрос удалён")
  }

  const canSave = quiz.title.trim().length > 0

  const save = () => {
    if (!canSave) { toast.error("Добавьте название квиза"); return }
    updateQuiz(quiz)
    setSaved(true)
    toast.success("Квиз сохранён!")
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>

        {/* ── Top bar ── */}
        <div className="row-between" style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              className="ghost-btn"
              onClick={() => navigate("/dashboard")}
              style={{ height: 38, padding: "0 14px", fontSize: 13 }}
            >
              <ArrowLeft size={14} /> Назад
            </button>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="section-title__badge" style={{ fontSize: 10, padding: "2px 10px" }}>
                  Редактирование
                </span>
                <span className={`status ${quiz.status}`}>
                  {quiz.status === "live" ? "Live" : quiz.status === "draft" ? "Черновик" : "Завершён"}
                </span>
              </div>
              <h1 style={{
                fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800,
                letterSpacing: "-0.03em", marginTop: 6, lineHeight: 1
              }}>
                {quiz.title || "Без названия"}
              </h1>
            </div>
          </div>

          <motion.button
            className="primary-btn"
            onClick={save}
            style={{ opacity: canSave ? 1 : 0.45, position: "relative", overflow: "hidden" }}
            whileTap={{ scale: 0.97 }}
          >
            <AnimatePresence mode="wait">
              {saved ? (
                <motion.span
                  key="saved"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  style={{ display: "flex", alignItems: "center", gap: 7 }}
                >
                  <Check size={15} /> Сохранено!
                </motion.span>
              ) : (
                <motion.span
                  key="save"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  style={{ display: "flex", alignItems: "center", gap: 7 }}
                >
                  <Save size={15} /> Сохранить
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="builder-layout">
          {/* ── Left: quiz info + question editor ── */}
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>

            {/* Quiz info card */}
            <motion.div
              className="editor-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  width: 22, height: 22, borderRadius: 6,
                  background: "var(--violet-subtle)", display: "grid", placeItems: "center",
                  fontSize: 11, color: "#c4b5fd", fontWeight: 700
                }}>i</span>
                Информация о квизе
              </h3>

              <label className="field">
                <span className="field__label">Название</span>
                <input
                  className="field__input"
                  value={quiz.title}
                  onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                  placeholder="Название квиза"
                />
              </label>

              <label className="field">
                <span className="field__label">Описание</span>
                <textarea
                  className="field__textarea"
                  value={quiz.description}
                  onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                  placeholder="Расскажите о квизе..."
                  style={{ minHeight: 80 }}
                />
              </label>

              <div className="editor-grid">
                <label className="field">
                  <span className="field__label">Категория</span>
                  <select
                    className="field__input"
                    value={quiz.category}
                    onChange={(e) => setQuiz({ ...quiz, category: e.target.value })}
                    style={{ cursor: "pointer" }}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span className="field__label">Статус</span>
                  <select
                    className="field__input"
                    value={quiz.status}
                    onChange={(e) => setQuiz({ ...quiz, status: e.target.value as "draft" | "live" | "completed" })}
                    style={{ cursor: "pointer" }}
                  >
                    <option value="draft">Черновик</option>
                    <option value="live">Live</option>
                    <option value="completed">Завершён</option>
                  </select>
                </label>
              </div>

              <div style={{
                padding: "10px 14px",
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "var(--radius)",
                fontSize: 13, color: "#c4b5fd",
                display: "flex", alignItems: "center", gap: 8
              }}>
                <span style={{ fontSize: 16 }}>🔑</span>
                Код комнаты: <strong style={{ letterSpacing: "0.1em" }}>{quiz.code}</strong>
              </div>
            </motion.div>

            {/* Question editor */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <QuestionEditor onAdd={addQuestion} />
            </motion.div>
          </div>

          {/* ── Right: question preview list ── */}
          <div className="preview-column">
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              marginBottom: 14
            }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14 }}>
                Вопросы
              </span>
              <span style={{
                padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                background: "var(--violet-subtle)", color: "#c4b5fd",
                border: "1px solid rgba(124,58,237,0.25)"
              }}>
                {quiz.questions.length}
              </span>
            </div>

            <AnimatePresence mode="popLayout">
              {quiz.questions.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="empty-state"
                  style={{ padding: "40px 24px" }}
                >
                  <div className="empty-state__icon"><AlertCircle size={22} /></div>
                  <h3>Нет вопросов</h3>
                  <p>Добавьте вопросы через редактор слева.</p>
                </motion.div>
              ) : (
                quiz.questions.map((question, index) => (
                  <motion.div
                    key={question.id}
                    layout
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                  >
                    <QuestionPreview
                      question={question}
                      index={index}
                      onDelete={() => removeQuestion(question.id)}
                    />
                  </motion.div>
                ))
              )}
            </AnimatePresence>

            {quiz.questions.length > 0 && (
              <motion.button
                className="ghost-btn btn-danger"
                style={{ width: "100%", justifyContent: "center", marginTop: 8 }}
                onClick={() => {
                  setQuiz({ ...quiz, questions: [] })
                  toast("Все вопросы удалены")
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Trash2 size={14} /> Удалить все вопросы
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </PageShell>
  )
}
