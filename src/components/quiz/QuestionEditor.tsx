import { useState } from "react"
import { Plus, Trash2, CheckSquare, Square, Zap, Image } from "lucide-react"
import type { Question, QuestionType } from "../../types/quiz"

interface QuestionEditorProps {
  onAdd: (question: Question) => void
}

const typeOptions: { value: QuestionType; label: string; icon: string }[] = [
  { value: "single",  label: "Одиночный выбор",     icon: "🔘" },
  { value: "multi",   label: "Множественный выбор", icon: "☑️" },
  { value: "image",   label: "С изображением",      icon: "🖼️" },
]

const optionColors = [
  "rgba(239,68,68,0.12)",
  "rgba(59,130,246,0.12)",
  "rgba(245,158,11,0.12)",
  "rgba(16,185,129,0.12)",
]
const optionBorders = [
  "rgba(239,68,68,0.25)",
  "rgba(59,130,246,0.25)",
  "rgba(245,158,11,0.25)",
  "rgba(16,185,129,0.25)",
]
const optionLabels = ["A", "B", "C", "D"]

export default function QuestionEditor({ onAdd }: QuestionEditorProps) {
  const [title,    setTitle]    = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [type,     setType]     = useState<QuestionType>("single")
  const [options,  setOptions]  = useState(["", "", "", ""])
  const [correct,  setCorrect]  = useState<number[]>([])
  const [points,   setPoints]   = useState(100)
  const [time,     setTime]     = useState(20)
  const [imageUrl, setImageUrl] = useState("")

  const updateOption = (i: number, val: string) =>
    setOptions((prev) => prev.map((o, idx) => idx === i ? val : o))

  const toggleCorrect = (i: number) => {
    if (type === "single" || type === "image") {
      setCorrect([i])
    } else {
      setCorrect((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])
    }
  }

  const reset = () => {
    setTitle(""); setSubtitle(""); setOptions(["", "", "", ""])
    setCorrect([]); setPoints(100); setTime(20); setImageUrl("")
  }

  const canSubmit = title.trim() && options.every((o) => o.trim()) && correct.length > 0

  const submit = () => {
    if (!canSubmit) return
    onAdd({
      id: crypto.randomUUID(),
      type, title,
      subtitle: subtitle || (type === "multi" ? "Можно выбрать несколько" : "Один правильный ответ"),
      options, correct, points, time,
      ...(type === "image" && imageUrl ? { image: imageUrl } : {}),
    })
    reset()
  }

  return (
    <div className="editor-card">
      <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          width: 22, height: 22, borderRadius: 6,
          background: "var(--violet-subtle)", display: "grid", placeItems: "center",
          fontSize: 11, color: "#c4b5fd", fontWeight: 700
        }}>+</span>
        Добавить вопрос
      </h3>

      {/* Type selector */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {typeOptions.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => { setType(t.value); setCorrect([]) }}
            style={{
              padding: "10px 8px", borderRadius: "var(--radius)", cursor: "pointer",
              border: `1px solid ${type === t.value ? "rgba(124,58,237,0.5)" : "var(--border)"}`,
              background: type === t.value ? "var(--violet-subtle)" : "transparent",
              color: type === t.value ? "#c4b5fd" : "var(--text-secondary)",
              fontSize: 12, fontWeight: 600, textAlign: "center", transition: "all 0.2s",
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 4 }}>{t.icon}</div>
            {t.label}
          </button>
        ))}
      </div>

      {/* Question text */}
      <label className="field">
        <span className="field__label">Вопрос</span>
        <input
          className="field__input"
          placeholder="Текст вопроса"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label className="field">
        <span className="field__label" style={{ color: "var(--muted)", fontSize: 12 }}>
          Подзаголовок (необязательно)
        </span>
        <input
          className="field__input"
          placeholder="Уточнение к вопросу..."
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          style={{ fontSize: 13 }}
        />
      </label>

      {/* Image URL */}
      {type === "image" && (
        <label className="field">
          <span className="field__label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Image size={13} /> URL изображения
          </span>
          <input
            className="field__input"
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>
      )}

      {/* Options */}
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="field__label">Варианты ответов</span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            {type === "multi" ? "Отметьте все правильные" : "Отметьте один правильный"}
          </span>
        </div>

        {options.map((option, i) => {
          const isCorrect = correct.includes(i)
          return (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {/* Correct toggle */}
              <button
                type="button"
                onClick={() => toggleCorrect(i)}
                style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: isCorrect ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isCorrect ? "rgba(16,185,129,0.4)" : "var(--border)"}`,
                  color: isCorrect ? "#6ee7b7" : "var(--muted)",
                  cursor: "pointer", transition: "all 0.2s",
                  display: "grid", placeItems: "center",
                }}
                title={isCorrect ? "Правильный ответ" : "Отметить как правильный"}
              >
                {isCorrect ? <CheckSquare size={15} /> : <Square size={15} />}
              </button>

              {/* Letter label */}
              <span style={{
                width: 24, height: 32, display: "grid", placeItems: "center", flexShrink: 0,
                fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 12,
                color: isCorrect ? "#6ee7b7" : "var(--muted)",
              }}>
                {optionLabels[i]}
              </span>

              {/* Input */}
              <input
                className="field__input"
                placeholder={`Вариант ${optionLabels[i]}`}
                value={option}
                onChange={(e) => updateOption(i, e.target.value)}
                style={{
                  flex: 1, height: 42,
                  borderColor: isCorrect ? "rgba(16,185,129,0.4)" : undefined,
                  background: isCorrect ? "rgba(16,185,129,0.06)" : optionColors[i],
                  borderColor: isCorrect ? "rgba(16,185,129,0.4)" : optionBorders[i],
                }}
              />
            </div>
          )
        })}
      </div>

      {/* Points & time */}
      <div className="editor-grid">
        <label className="field">
          <span className="field__label" style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Zap size={12} color="#c4b5fd" /> Очки
          </span>
          <input
            className="field__input" type="number" min={10} max={1000} step={10}
            value={points} onChange={(e) => setPoints(Number(e.target.value))}
          />
        </label>
        <label className="field">
          <span className="field__label">⏱ Время (сек)</span>
          <input
            className="field__input" type="number" min={5} max={120} step={5}
            value={time} onChange={(e) => setTime(Number(e.target.value))}
          />
        </label>
      </div>

      {/* Validation hint */}
      {!canSubmit && (title.trim() || correct.length > 0) && (
        <div style={{
          padding: "8px 12px", borderRadius: "var(--radius-sm)",
          background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)",
          fontSize: 12, color: "rgba(245,158,11,0.9)"
        }}>
          ⚠️ {!title.trim() ? "Введите текст вопроса." : !options.every(o => o.trim()) ? "Заполните все варианты ответов." : "Отметьте правильный ответ."}
        </div>
      )}

      {/* Actions */}
      <div className="row-between">
        <button className="ghost-btn" type="button" onClick={reset} style={{ fontSize: 13, height: 40 }}>
          <Trash2 size={14} /> Очистить
        </button>
        <button
          className="primary-btn"
          type="button"
          onClick={submit}
          style={{ opacity: canSubmit ? 1 : 0.4, pointerEvents: canSubmit ? "auto" : "none", height: 40, fontSize: 13 }}
        >
          <Plus size={14} /> Добавить вопрос
        </button>
      </div>
    </div>
  )
}
