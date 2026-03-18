import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LayoutDashboard, LogIn, LogOut, Menu, PlayCircle, PlusSquare, Zap, Trophy, X } from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"

export default function Header() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { to: "/", label: "Главная", icon: Zap },
    { to: "/dashboard", label: "Панель", icon: LayoutDashboard },
    { to: "/dashboard/quizzes/new", label: "Создать", icon: PlusSquare },
    { to: "/live", label: "Live", icon: PlayCircle },
    { to: "/leaders", label: "Лидеры", icon: Trophy },
  ]

  const handleLogout = () => {
    logout()
    navigate("/")
    setMobileOpen(false)
  }

  const navLinks = links.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
      onClick={() => setMobileOpen(false)}
      end={to === "/"}
    >
      <Icon size={14} />
      {label}
    </NavLink>
  ))

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="header"
      >
        <NavLink to="/" className="brand">
          <div className="brand__logo">Q</div>
          <div>
            <div className="brand__title">QuizFlow</div>
            <div className="brand__subtitle">Квиз-платформа</div>
          </div>
        </NavLink>

        <nav className="nav">{navLinks}</nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {user ? (
            <div className="header__user">
              <div className="header__avatar">{user.name.charAt(0).toUpperCase()}</div>
              <span style={{ fontWeight: 500 }}>{user.name}</span>
              <button
                className="ghost-btn"
                onClick={handleLogout}
                style={{ height: 34, padding: "0 12px", fontSize: 12 }}
              >
                <LogOut size={13} /> Выйти
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
              style={{ background: "var(--violet-subtle)", borderColor: "rgba(124,58,237,0.3)", color: "#c4b5fd" }}
            >
              <LogIn size={14} /> Войти
            </NavLink>
          )}
          <button className="burger" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="mobile-nav__panel"
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="mobile-nav__close" onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>

              <div style={{ marginBottom: 8, padding: "8px 16px" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, letterSpacing: "-0.03em", background: "var(--grad-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  QuizFlow
                </div>
              </div>

              {navLinks}

              <div style={{ marginTop: 12, borderTop: "1px solid var(--border)", paddingTop: 12 }}>
                {user ? (
                  <>
                    <div style={{ padding: "10px 16px", fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="header__avatar" style={{ width: 28, height: 28, fontSize: 11 }}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text)" }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>
                          {user.role === "organizer" ? "Организатор" : "Участник"}
                        </div>
                      </div>
                    </div>
                    <button className="nav__link" style={{ width: "100%", justifyContent: "flex-start" }} onClick={handleLogout}>
                      <LogOut size={15} /> Выйти
                    </button>
                  </>
                ) : (
                  <NavLink to="/login" className="nav__link" style={{ width: "100%", justifyContent: "flex-start" }} onClick={() => setMobileOpen(false)}>
                    <LogIn size={15} /> Войти
                  </NavLink>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
