import { Zap } from "lucide-react"

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 7,
          background: "var(--grad-brand)",
          display: "grid", placeItems: "center",
        }}>
          <Zap size={14} color="white" />
        </div>
        <span className="footer__brand">QuizFlow</span>
        <span style={{ color: "var(--muted)", fontSize: 12 }}>© {new Date().getFullYear()}</span>
      </div>
      <nav style={{ display: "flex", gap: 20 }}>
        <a href="/">Главная</a>
        <a href="/dashboard">Панель</a>
        <a href="/live">Live</a>
        <a href="/leaders">Лидеры</a>
      </nav>
    </footer>
  )
}
