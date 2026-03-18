import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Home, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <PageShell>
      <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", maxWidth: 440 }}
        >
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(80px, 15vw, 140px)",
            fontWeight: 800,
            letterSpacing: "-0.06em",
            lineHeight: 1,
            background: "var(--grad-brand)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 16,
          }}>
            404
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 10, letterSpacing: "-0.03em" }}>
            Страница не найдена
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 28, lineHeight: 1.6 }}>
            Кажется, такой страницы не существует. Возможно, она была удалена или вы ввели неверный адрес.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="primary-btn" onClick={() => navigate("/")}>
              <Home size={15} /> На главную
            </button>
            <button className="secondary-btn" onClick={() => navigate("/live")}>
              <Zap size={15} /> Подключиться к игре
            </button>
          </div>
        </motion.div>
      </div>
    </PageShell>
  )
}
