import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { registerUser, updateUser } from "../api";

const INITIAL = {
  name: "", email: "", password: "",
  skillsOffered: "", skillsWanted: "", bio: "", avatarUrl: "",
};

export default function RegisterModal({ onClose, onSuccess, editUser = null }) {
  const [form, setForm]       = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const isEdit = !!editUser;

  useEffect(() => {
    if (editUser) {
      setForm({
        name:          editUser.name          || "",
        email:         editUser.email         || "",
        password:      "",
        skillsOffered: editUser.skillsOffered || "",
        skillsWanted:  editUser.skillsWanted  || "",
        bio:           editUser.bio           || "",
        avatarUrl:     editUser.avatarUrl     || "",
      });
    }
  }, [editUser]);

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    if (!isEdit && !form.password.trim()) {
      toast.error("Password is required.");
      return;
    }

    setLoading(true);
    try {
      if (isEdit) {
        await updateUser(editUser.id, form);
        toast.success("Profile updated! 🎉");
      } else {
        await registerUser(form);
        toast.success("Welcome to SkillSwap! 🚀");
      }
      onSuccess();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Something went wrong.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {isEdit ? "✏️ Edit Profile" : "✨ Join SkillSwap"}
          </h2>
          <button id="modal-close-btn" className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={submit} id="register-form">
          {/* Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-name">Full Name *</label>
            <input
              id="reg-name" className="form-input"
              name="name" value={form.name}
              onChange={handle} placeholder="e.g. Alice Chen"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">Email *</label>
            <input
              id="reg-email" className="form-input" type="email"
              name="email" value={form.email}
              onChange={handle} placeholder="alice@example.com"
              required disabled={isEdit}
            />
          </div>

          {/* Password – hide when editing */}
          {!isEdit && (
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">Password *</label>
              <input
                id="reg-password" className="form-input" type="password"
                name="password" value={form.password}
                onChange={handle} placeholder="Min. 6 characters"
                required
              />
            </div>
          )}

          {/* Skills Offered */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-offered">
              Skills I Can Teach (comma-separated)
            </label>
            <input
              id="reg-offered" className="form-input"
              name="skillsOffered" value={form.skillsOffered}
              onChange={handle} placeholder="e.g. Java, React, Python"
            />
          </div>

          {/* Skills Wanted */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-wanted">
              Skills I Want to Learn (comma-separated)
            </label>
            <input
              id="reg-wanted" className="form-input"
              name="skillsWanted" value={form.skillsWanted}
              onChange={handle} placeholder="e.g. Docker, Machine Learning"
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-bio">Short Bio</label>
            <textarea
              id="reg-bio" className="form-textarea"
              name="bio" value={form.bio}
              onChange={handle} rows={3}
              placeholder="Tell the community a bit about yourself..."
            />
          </div>

          {/* Avatar URL */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-avatar">Avatar URL (optional)</label>
            <input
              id="reg-avatar" className="form-input"
              name="avatarUrl" value={form.avatarUrl}
              onChange={handle} placeholder="https://..."
            />
          </div>

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <button
              id="modal-submit-btn"
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading
                ? "⏳ Saving..."
                : isEdit ? "💾 Save Changes" : "🚀 Create Account"}
            </button>
            <button
              id="modal-cancel-btn"
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
