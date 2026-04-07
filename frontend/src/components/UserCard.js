/** Split a comma-separated skill string into an array */
function splitSkills(raw) {
  if (!raw) return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

/** Initials from a name */
function initials(name) {
  return name
    ? name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()
    : "?";
}

export default function UserCard({
  user,
  showMatchBadge = false,
  onViewMatches,
  onEdit,
  onDelete,
  compact = false,
}) {
  const offered = splitSkills(user.skillsOffered);
  const wanted  = splitSkills(user.skillsWanted);
  const size    = compact ? 40 : 52;

  return (
    <div className="card user-card card-glow">
      {/* Header */}
      <div className="user-card-header">
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="avatar"
            width={size}
            height={size}
            style={{ width: size, height: size }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
        ) : (
          <div
            className="avatar-fallback"
            style={{ width: size, height: size, fontSize: size * 0.36 }}
          >
            {initials(user.name)}
          </div>
        )}

        <div className="user-card-info">
          <div className="user-card-name">{user.name}</div>
          <div className="user-card-email">{user.email}</div>
          {showMatchBadge && (
            <div className="match-badge" style={{ marginTop: "0.3rem", display: "inline-flex" }}>
              ✦ Great Match
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      {user.bio && <p className="user-card-bio">{user.bio}</p>}

      {/* Skills Offered */}
      {offered.length > 0 && (
        <div className="user-card-skills">
          <div className="skill-section-label">🎯 Offers</div>
          <div className="badge-group">
            {offered.slice(0, 5).map((s) => (
              <span key={s} className="badge badge-offered">{s}</span>
            ))}
            {offered.length > 5 && (
              <span className="badge badge-offered">+{offered.length - 5}</span>
            )}
          </div>
        </div>
      )}

      {/* Skills Wanted */}
      {wanted.length > 0 && (
        <div className="user-card-skills">
          <div className="skill-section-label">🌱 Wants to Learn</div>
          <div className="badge-group">
            {wanted.slice(0, 5).map((s) => (
              <span key={s} className="badge badge-wanted">{s}</span>
            ))}
            {wanted.length > 5 && (
              <span className="badge badge-wanted">+{wanted.length - 5}</span>
            )}
          </div>
        </div>
      )}

      {/* Footer actions */}
      <div className="user-card-footer">
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          ID #{user.id}
        </span>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {onViewMatches && (
            <button
              id={`view-matches-${user.id}`}
              className="btn btn-primary btn-sm"
              onClick={() => onViewMatches(user)}
            >
              🤝 Find Matches
            </button>
          )}
          {onEdit && (
            <button
              id={`edit-user-${user.id}`}
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(user)}
            >
              ✏️ Edit
            </button>
          )}
          {onDelete && (
            <button
              id={`delete-user-${user.id}`}
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(user.id)}
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
