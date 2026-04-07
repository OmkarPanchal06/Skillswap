import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/",         icon: "🏠", label: "Home"      },
  { to: "/users",    icon: "👥", label: "Explore"   },
  { to: "/matches",  icon: "🤝", label: "Matches"   },
  { to: "/register", icon: "✨", label: "Join Now"  },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <NavLink to="/" className="logo" style={{ textDecoration: "none" }}>
          <div className="logo-icon">🔄</div>
          <span className="logo-text">
            Skill<span>Swap</span>
          </span>
        </NavLink>

        {/* Links */}
        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
