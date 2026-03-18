import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Zap, Users, Trophy, Clock, Shield, BarChart3, Layers, ArrowRight } from "lucide-react"
import { seedQuizzes, seedResults } from "../data/seed"
import PageShell from "../components/layout/PageShell"
import StatCard from "../components/shared/StatCard"
import QuizCard from "../components/quiz/quizCard"

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }),
}

const steps = [
  { icon: Layers, title: "Создайте квиз", text: "Добавляйте вопросы, настраивайте время и категории в удобном конструкторе." },
  { icon: Users, title: "Пригласите участников", text: "Поделитесь кодом комнаты — участники подключаются мгновенно." },
  { icon: Trophy, title: "Играйте и побеждайте", text: "Отвечайте в реальном времени, следите за лидербордом и получайте баллы." },
]

const features = [
  { icon: Zap, title: "Реальное время", text: "Вопросы появляются одновременно у всех участников — без задержек." },
  { icon: Clock, title: "Таймер на вопрос", text: "Настраиваемое время ответа и бонус за скорость." },
  { icon: Shield, title: "Разные типы", text: "Одиночный выбор, множественный, вопросы с изображением." },
  { icon: BarChart3, title: "Статистика", text: "Подробные результаты и лидерборд после каждого квиза." },
  { icon: Users, title: "Роли", text: "Организатор создаёт квизы, участники подключаются по коду." },
  { icon: Trophy, title: "Система очков", text: "Баллы за правильные ответы с учётом скорости реакции." },
]

export default function HomePage() {
  const navigate = useNavigate()
  const liveRooms = seedQuizzes.filter((q) => q.status === "live").length

  return (
    <>
      {/* ── HERO ── */}
      <PageShell>
        <div className="hero__content" style={{ paddingTop: 48, paddingBottom: 64 }}>

          {/* Left */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="section-title__badge">
              <Zap size={10} /> Квиз-платформа нового уровня
            </span>

            <h1 className="hero__headline">
              Проводите квизы<br />
              <span className="grad">легко и красиво</span>
            </h1>

            <p className="hero-text" style={{ maxWidth: 460 }}>
              Создавайте интерактивные квизы, приглашайте участников по коду комнаты
              и определяйте победителей в реальном времени.
            </p>

            <div className="hero__actions">
              <motion.div
                style={{ position: "relative", display: "inline-flex" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  className="primary-btn"
                  onClick={() => navigate("/dashboard/quizzes/new")}
                  style={{ height: 52, padding: "0 28px", fontSize: 15 }}
                >
                  <Zap size={16} /> Создать квиз <ArrowRight size={14} />
                </button>
              </motion.div>

              <motion.button
                className="secondary-btn"
                onClick={() => navigate("/live")}
                style={{ height: 52, padding: "0 24px", fontSize: 15 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Users size={16} /> Подключиться
              </motion.button>
            </div>

            {/* Stats inline */}
            <motion.div
              className="stats-grid"
              style={{ marginTop: 48, maxWidth: 400 }}
              initial="hidden" animate="visible"
            >
              {[
                { value: seedQuizzes.length, label: "Квизов" },
                { value: liveRooms, label: "Live комнат" },
                { value: seedQuizzes.reduce((s, q) => s + q.questions.length, 0), label: "Вопросов" },
                { value: seedResults.length, label: "Игроков" },
              ].map((stat, i) => (
                <motion.div key={stat.label} variants={fadeUp} custom={i + 1}>
                  <StatCard value={stat.value} label={stat.label} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — mock UI */}
          <motion.div
            className="hero__mock"
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="mock-bar">
              <span /><span /><span />
              <span style={{
                marginLeft: 8, fontSize: 11, color: "var(--muted)", fontWeight: 500,
                fontFamily: "'Outfit', sans-serif", letterSpacing: "0.03em",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                quizflow.app/room/TOP777
              </span>
            </div>
            <div className="mock-body">
              <div className="mock-live-tag">Live — TOP777</div>
              <div className="mock-q-title" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
                Какой язык используют с React?
              </div>
              <div className="mock-progress">
                <div className="mock-progress-fill" />
              </div>
              <div className="mock-options">
                <div className="mock-opt" style={{ fontFamily: "'Outfit', sans-serif" }}>Python</div>
                <div className="mock-opt highlighted" style={{ fontFamily: "'Outfit', sans-serif" }}>JavaScript</div>
                <div className="mock-opt" style={{ fontFamily: "'Outfit', sans-serif" }}>Go</div>
                <div className="mock-opt" style={{ fontFamily: "'Outfit', sans-serif" }}>Rust</div>
              </div>
              <div className="mock-timer-row">
                <span className="mock-timer-num">12</span>
                <span className="mock-players">👥 28 участников</span>
              </div>
            </div>
          </motion.div>
        </div>
      </PageShell>

      {/* ── HOW IT WORKS ── */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Как это работает</span>
            <h2>Три простых шага</h2>
            <p>От создания квиза до определения победителя — всё просто и быстро.</p>
          </motion.div>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <motion.div key={step.title} variants={fadeUp} custom={i + 1} className="step-card">
                <div className="step-card__number">{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>

      {/* ── FEATURES ── */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Возможности</span>
            <h2>Всё для идеального квиза</h2>
            <p>Полный набор инструментов для организаторов и участников.</p>
          </motion.div>
          <div className="feature-grid">
            {features.map((feature, i) => (
              <motion.div key={feature.title} variants={fadeUp} custom={i + 1} className="feature-card">
                <div className="feature-card__icon"><feature.icon size={20} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>

      {/* ── QUIZ PREVIEW ── */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Превью</span>
            <h2>Готовые квизы</h2>
            <p>Примеры квизов, которые можно запустить прямо сейчас.</p>
          </motion.div>
          <div className="quiz-grid">
            {seedQuizzes.map((quiz, i) => (
              <motion.div key={quiz.id} variants={fadeUp} custom={i + 1}>
                <QuizCard quiz={quiz} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>

      {/* ── CTA BANNER ── */}
      <PageShell>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.15) 100%)",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: 24,
            padding: "48px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 12 }}>
            Готовы начать?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, marginBottom: 28, maxWidth: 480, margin: "0 auto 28px" }}>
            Создайте свой первый квиз бесплатно. Никакой регистрации — просто начните.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/dashboard/quizzes/new")}
            style={{ height: 52, padding: "0 32px", fontSize: 16, margin: "0 auto" }}
          >
            <Zap size={16} /> Создать квиз сейчас
          </button>
        </motion.div>
      </PageShell>
    </>
  )
}