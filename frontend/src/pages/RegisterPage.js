import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../api";

const INITIAL = {
  name: "", email: "", password: "",
  skillsOffered: "", skillsWanted: "", bio: "", avatarUrl: "",
};

export default function RegisterPage() {
  const [form,    setForm]    = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await registerUser(form);
      toast.success("Account created! Welcome to SkillSwap 🎉");
      navigate("/users");
    } catch (err) {
      const msg = err.response?.data?.error || "Registration failed.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ maxWidth: 600 }}>
      {/* Header */}
      <div className="page-header" style={{ textAlign: "center", paddingTop: "2rem" }}>
        <div style={{
          width: 64, height: 64,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          borderRadius: "var(--radius-lg)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem", margin: "0 auto 1.25rem",
        }}>
          ✨
        </div>
        <h1 className="page-title">Create Your Profile</h1>
        <p className="page-desc">
          Join thousands of people trading skills every day.
        </p>
      </div>

      {/* Form Card */}
      <div className="card" style={{ marginTop: "2rem" }}>
        <form onSubmit={submit} id="full-register-form">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
            <div className="form-group">
              <label className="form-label" htmlFor="rp-name">Full Name *</label>
              <input id="rp-name" className="form-input" name="name"
                value={form.name} onChange={handle} placeholder="Alice Chen" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="rp-email">Email *</label>
              <input id="rp-email" className="form-input" type="email" name="email"
                value={form.email} onChange={handle} placeholder="alice@example.com" required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rp-password">Password *</label>
            <input id="rp-password" className="form-input" type="password" name="password"
              value={form.password} onChange={handle} placeholder="Min. 6 characters" required />
          </div>

          <div className="divider" />

          <div className="form-group">
            <label className="form-label" htmlFor="rp-offered">
              🎯 Skills I Can Teach
            </label>
            <input id="rp-offered" className="form-input" name="skillsOffered"
              value={form.skillsOffered} onChange={handle}
              placeholder="Java, React, Machine Learning, ..." />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Separate with commas
            </span>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rp-wanted">
              🌱 Skills I Want to Learn
            </label>
            <input id="rp-wanted" className="form-input" name="skillsWanted"
              value={form.skillsWanted} onChange={handle}
              placeholder="Docker, Kubernetes, GraphQL, ..." />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Separate with commas
            </span>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rp-bio">Short Bio</label>
            <textarea id="rp-bio" className="form-textarea" name="bio"
              value={form.bio} onChange={handle} rows={3}
              placeholder="Tell people who you are and what you're passionate about..." />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rp-avatar">Avatar URL (optional)</label>
            <input id="rp-avatar" className="form-input" name="avatarUrl"
              value={form.avatarUrl} onChange={handle}
              placeholder="https://example.com/my-photo.jpg" />
          </div>

          <button
            id="register-submit-btn"
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "0.5rem" }}
            disabled={loading}
          >
            {loading ? "⏳ Creating Account..." : "🚀 Join SkillSwap"}
          </button>
        </form>
      </div>

      <p style={{
        textAlign: "center",
        marginTop: "1.25rem",
        color: "var(--text-muted)",
        fontSize: "0.85rem",
      }}>
        Already a member?{" "}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate("/users")}
        >
          Browse the community →
        </button>
      </p>
    </div>
  );
}
