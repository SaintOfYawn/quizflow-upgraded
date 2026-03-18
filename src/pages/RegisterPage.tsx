import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { UserPlus, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import TextField from "../components/shared/TextField"
import { authService } from "../services/authService"
import { useAuthStore } from "../store/authStore"

export default function RegisterPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "")
    const name = String(form.get("name") ?? "")
    const role = String(form.get("role") ?? "participant") as "organizer" | "participant"
    login(authService.register(email, name, role))
    toast.success("Аккаунт создан!")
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
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--grad-brand)", display: "grid", placeItems: "center", boxShadow: "var(--glow)" }}>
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

          <div className="auth-card__icon"><UserPlus size={22} /></div>
          <h2>Регистрация</h2>
          <p>Создайте аккаунт для доступа ко всем функциям.</p>

          <form className="form-grid" onSubmit={submit}>
            <TextField label="Имя" name="name" type="text" placeholder="Ваше имя" required />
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
              <UserPlus size={15} /> Создать аккаунт
            </button>
          </form>

          <div className="auth-card__footer">
            Уже есть аккаунт?{" "}
            <Link to="/login">Войдите</Link>
          </div>
        </motion.div>
      </div>
    </PageShell>
  )
}
