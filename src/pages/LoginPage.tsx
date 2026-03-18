import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { LogIn, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import TextField from "../components/shared/TextField"
import { authService } from "../services/authService"
import { useAuthStore } from "../store/authStore"

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "")
    const role = String(form.get("role") ?? "participant") as "organizer" | "participant"
    login(authService.login(email, role))
    toast.success("Добро пожаловать!")
    navigate("/dashboard")
  }

  return (
    <PageShell>
      <div className="auth-center">
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Logo badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: "var(--grad-brand)", display: "grid", placeItems: "center",
              boxShadow: "var(--glow)"
            }}>
              <Zap size={18} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, letterSpacing: "-0.03em", background: "var(--grad-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                QuizFlow
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Квиз-платформа
              </div>
            </div>
          </div>

          <div className="auth-card__icon">
            <LogIn size={22} />
          </div>
          <h2>Вход в систему</h2>
          <p>Войдите как организатор или участник квизов.</p>

          <form className="form-grid" onSubmit={submit}>
            <TextField label="Email" name="email" type="email" placeholder="you@example.com" required />
            <TextField label="Пароль" name="password" type="password" placeholder="••••••••" />
            <label className="field">
              <span className="field__label">Роль</span>
              <select name="role" className="field__input" style={{ cursor: "pointer" }}>
                <option value="organizer">🎯 Организатор</option>
                <option value="participant">🎮 Участник</option>
              </select>
            </label>
            <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
              <LogIn size={15} /> Войти в QuizFlow
            </button>
          </form>

          <div className="auth-card__footer">
            Нет аккаунта?{" "}
            <Link to="/register">Зарегистрируйтесь</Link>
          </div>
        </motion.div>
      </div>
    </PageShell>
  )
}
