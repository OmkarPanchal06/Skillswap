import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { getUsers, deleteUser } from "../api";
import UserCard from "../components/UserCard";
import RegisterModal from "../components/RegisterModal";

export default function UsersPage() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");
  const [showReg, setShowReg] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch {
      toast.error("Could not load users. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this user?")) return;
    try {
      await deleteUser(id);
      toast.success("User removed.");
      load();
    } catch {
      toast.error("Delete failed.");
    }
  };

  const handleEdit = (user) => {
    setEditTarget(user);
    setShowReg(true);
  };

  const closeModal = () => {
    setShowReg(false);
    setEditTarget(null);
  };

  // Filter by name, email, or any skill
  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.skillsOffered?.toLowerCase().includes(q) ||
      u.skillsWanted?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      {/* Header */}
      <div className="section-header">
        <div>
          <h1 className="section-title">
            Explore <span>Community</span>
          </h1>
          <p className="section-subtitle">
            {users.length} members sharing their expertise
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {/* Search */}
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              id="search-input"
              className="form-input"
              placeholder="Search name or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            id="add-user-btn"
            className="btn btn-primary"
            onClick={() => setShowReg(true)}
          >
            ✨ Add User
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="loading-center">
          <div className="spinner" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3>{search ? "No users match your search" : "No users yet"}</h3>
          <p>
            {search
              ? "Try a different keyword or skill name."
              : "Be the first to join SkillSwap!"}
          </p>
          {!search && (
            <button
              className="btn btn-primary"
              style={{ marginTop: "1rem" }}
              onClick={() => setShowReg(true)}
            >
              ✨ Create First User
            </button>
          )}
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((u) => (
            <UserCard
              key={u.id}
              user={u}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      {showReg && (
        <RegisterModal
          onClose={closeModal}
          onSuccess={load}
          editUser={editTarget}
        />
      )}
    </div>
  );
}
