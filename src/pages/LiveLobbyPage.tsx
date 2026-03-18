import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Play, User, ArrowLeft, Zap } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import { useRoomStore } from "../store/roomStore"
import { toast } from "sonner"

export default function LiveLobbyPage() {
  const navigate = useNavigate()
  const { playerName, roomCode, setPlayerName, setRoomCode, join } = useRoomStore()
  const [step, setStep] = useState<"name" | "code">("name")

  const submitName = (e: React.FormEvent) => {
    e.preventDefault()
    if (!playerName.trim()) { toast.error("Введите имя"); return }
    setStep("code")
  }

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!roomCode.trim()) { toast.error("Введите код комнаты"); return }
    join()
    navigate(`/room/${roomCode}`)
  }

  return (
    <PageShell>
      <div className="auth-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="join-card"
            initial={{ opacity: 0, x: step === "code" ? 30 : -30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: step === "code" ? -30 : 30, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ textAlign: "center" }}
          >
            <div style={{ margin: "0 auto", width: 56, height: 56, borderRadius: 14,
              background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))",
              border: "1px solid rgba(124,58,237,0.3)",
              display: "grid", placeItems: "center",
              boxShadow: "0 0 30px rgba(124,58,237,0.2)"
            }}>
              {step === "name"
                ? <User size={24} color="#c4b5fd" />
                : <Play size={24} color="#c4b5fd" />
              }
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 16 }}>
              {["name", "code"].map((s, i) => (
                <div key={s} style={{
                  width: s === step ? 24 : 8, height: 8, borderRadius: 999,
                  background: s === step ? "linear-gradient(90deg,#7c3aed,#06b6d4)" : "rgba(255,255,255,0.12)",
                  transition: "all 0.3s ease"
                }} />
              ))}
            </div>

            <div style={{ marginTop: 16 }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 6 }}>
                {step === "name" ? "Как вас зовут?" : "Код комнаты"}
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
                {step === "name"
                  ? "Введите имя — оно будет отображаться в лидерборде"
                  : "Введите код от организатора"
                }
              </p>
            </div>

            {step === "name" ? (
              <form onSubmit={submitName} style={{ display: "grid", gap: 12, marginTop: 20 }}>
                <input
                  className="join-card__code-input"
                  placeholder="Ваше имя"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  style={{ fontSize: 20, letterSpacing: "normal", textTransform: "none", fontWeight: 600 }}
                  autoFocus
                />
                <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center", height: 50 }}>
                  <User size={15} /> Продолжить →
                </button>
              </form>
            ) : (
              <form onSubmit={submitCode} style={{ display: "grid", gap: 12, marginTop: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%", background: "var(--grad-brand)",
                    display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, color: "white"
                  }}>
                    {playerName.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{playerName}</span>
                </div>
                <input
                  className="join-card__code-input"
                  placeholder="КОД"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  maxLength={8}
                  autoFocus
                />
                <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center", height: 50 }}>
                  <Play size={15} /> Войти в комнату
                </button>
                <button type="button" className="ghost-btn" onClick={() => setStep("name")} style={{ width: "100%", justifyContent: "center" }}>
                  <ArrowLeft size={14} /> Назад
                </button>
              </form>
            )}

            <div style={{ marginTop: 16, padding: "10px 14px", borderRadius: "var(--radius)", background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.18)", fontSize: 12, color: "rgba(6,182,212,0.8)" }}>
              <Zap size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: 5 }} />
              Попробуйте код <strong>TOP777</strong> для тестовой игры
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageShell>
  )
}
