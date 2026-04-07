import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { getUsers, getMatches } from "../api";
import UserCard from "../components/UserCard";

export default function MatchesPage() {
  const [users,   setUsers]   = useState([]);
  const [matches, setMatches] = useState([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading]  = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [searched, setSearched] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch {
      toast.error("Could not load users. Is the backend running?");
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const findMatches = async () => {
    if (!selected) { toast.error("Please select a user first."); return; }
    setLoading(true);
    setSearched(true);
    try {
      const res = await getMatches(selected);
      setMatches(res.data);
      if (res.data.length === 0) {
        toast("No matches found yet — invite more people!", { icon: "💡" });
      } else {
        toast.success(`Found ${res.data.length} match${res.data.length > 1 ? "es" : ""}! 🎉`);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "Could not load matches.");
    } finally {
      setLoading(false);
    }
  };

  const selectedUser = users.find((u) => String(u.id) === String(selected));

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">🤝 Find Your Matches</h1>
        <p className="page-desc">
          Discover people who can teach you something — and want to learn what
          you already know.
        </p>
      </div>

      {/* Selector Card */}
      <div
        className="card"
        style={{
          marginBottom: "2rem",
          background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.06))",
          border: "1px solid rgba(99,102,241,0.2)",
        }}
      >
        <h3 style={{ marginBottom: "1rem", fontSize: "1rem" }}>
          Select a member to find their skill matches:
        </h3>

        {loadingUsers ? (
          <div className="loading-center" style={{ padding: "1rem" }}>
            <div className="spinner" />
          </div>
        ) : (
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <select
              id="user-select"
              className="form-input"
              style={{ flex: 1, minWidth: "220px" }}
              value={selected}
              onChange={(e) => { setSelected(e.target.value); setSearched(false); setMatches([]); }}
            >
              <option value="">— Choose a user —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
            <button
              id="find-matches-btn"
              className="btn btn-primary"
              onClick={findMatches}
              disabled={loading || !selected}
            >
              {loading ? "⏳ Searching..." : "🔍 Find Matches"}
            </button>
          </div>
        )}

        {/* Selected user preview */}
        {selectedUser && (
          <div
            style={{
              marginTop: "1rem",
              paddingTop: "1rem",
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
              Offers:
            </span>
            {(selectedUser.skillsOffered || "—")
              .split(",").map((s) => s.trim()).filter(Boolean).map((s) => (
                <span key={s} className="badge badge-offered">{s}</span>
              ))}
            <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginLeft: "0.5rem" }}>
              Wants:
            </span>
            {(selectedUser.skillsWanted || "—")
              .split(",").map((s) => s.trim()).filter(Boolean).map((s) => (
                <span key={s} className="badge badge-wanted">{s}</span>
              ))}
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="loading-center">
          <div className="spinner" />
        </div>
      ) : searched ? (
        matches.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🌐</div>
            <h3>No Matches Found</h3>
            <p>
              Nobody matched the skills yet. Try adding more members with
              complementary skills!
            </p>
          </div>
        ) : (
          <>
            <div className="section-header">
              <div>
                <h2 className="section-title">
                  <span>{matches.length}</span> Match{matches.length > 1 ? "es" : ""} Found
                </h2>
                <p className="section-subtitle">
                  Sorted by compatibility score
                </p>
              </div>
            </div>
            <div className="grid-3">
              {matches.map((u) => (
                <UserCard key={u.id} user={u} showMatchBadge />
              ))}
            </div>
          </>
        )
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>Select a User to Begin</h3>
          <p>Choose a community member above and click "Find Matches".</p>
        </div>
      )}
    </div>
  );
}
