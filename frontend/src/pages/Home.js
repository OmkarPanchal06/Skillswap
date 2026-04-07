import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: "🎯",
    color: "rgba(99,102,241,0.15)",
    title: "Smart Skill Matching",
    desc: "Our bidirectional matching algorithm pairs you with people who teach what you want to learn — and want what you can teach.",
  },
  {
    icon: "🌱",
    color: "rgba(34,197,94,0.12)",
    title: "Grow Together",
    desc: "No money exchanges hands. Trade skills 1-to-1 and unlock knowledge that used to cost thousands of dollars.",
  },
  {
    icon: "🌍",
    color: "rgba(139,92,246,0.15)",
    title: "Global Community",
    desc: "Connect with developers, designers, data scientists, and creatives from around the world.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">
          <span>🔥</span> The Future of Learning is Collaborative
        </div>

        <h1>
          Exchange Skills.
          <br />
          <span className="gradient-text">Grow Together.</span>
        </h1>

        <p>
          SkillSwap connects you with people who have what you want to learn —
          and want what you already know. No courses. No fees. Just people
          helping people.
        </p>

        <div className="hero-cta">
          <button
            id="hero-join-btn"
            className="btn btn-primary btn-lg"
            onClick={() => navigate("/register")}
          >
            ✨ Start Swapping Skills
          </button>
          <button
            id="hero-explore-btn"
            className="btn btn-secondary btn-lg"
            onClick={() => navigate("/users")}
          >
            👥 Explore Community
          </button>
        </div>

        {/* Stats */}
        <div className="stats-bar">
          {[
            { value: "1,200+", label: "Active Swappers" },
            { value: "350+",   label: "Skills Listed"   },
            { value: "4,800+", label: "Sessions Done"   },
            { value: "98%",    label: "Satisfaction"    },
          ].map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="container" style={{ paddingBottom: "4rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.9rem", letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
            Why SkillSwap?
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Everything you need to start learning and teaching — for free.
          </p>
        </div>

        <div className="grid-3">
          {features.map((f) => (
            <div className="card card-glow" key={f.title}>
              <div
                className="feature-icon"
                style={{ background: f.color }}
              >
                {f.icon}
              </div>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="container"
        style={{ paddingBottom: "5rem" }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.12))",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "var(--radius-xl)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "1.7rem", marginBottom: "0.75rem" }}>
            Ready to swap your first skill?
          </h2>
          <p style={{ marginBottom: "1.75rem", maxWidth: "480px", margin: "0 auto 1.75rem" }}>
            Create your free profile in under 2 minutes and start connecting
            with skill partners today.
          </p>
          <button
            id="cta-join-btn"
            className="btn btn-primary btn-lg"
            onClick={() => navigate("/register")}
          >
            🚀 Join SkillSwap Free
          </button>
        </div>
      </section>
    </div>
  );
}
