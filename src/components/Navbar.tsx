import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="nav">
      <div className="nav-container">
          <Link to="/" className="nav-brand">
            <span className="gdg-logo">GDGC</span>
            <span className="brand-text">MLRIT</span>
          </Link>
        <div className="nav-links">
          <Link
            to="/"
            className={isActive("/") ? "active" : ""}
          >
            Home
          </Link>
          <Link
            to="/events"
            className={isActive("/events") ? "active" : ""}
          >
            Events
          </Link>
          <Link
            to="/team"
            className={isActive("/team") ? "active" : ""}
          >
            Team
          </Link>
          <Link
            to="/blogs"
            className={isActive("/blogs") || isActive("/blog") ? "active" : ""}
          >
            Blogs & Articles
          </Link>
          <Link
            to="/community/submit"
            className={isActive("/community/submit") ? "active" : ""}
          >
            Write
          </Link>
          <Link
            to="/resources"
            className={isActive("/resources") ? "active" : ""}
          >
            Resources
          </Link>
          <Link
            to="/faq"
            className={isActive("/faq") ? "active" : ""}
          >
            FAQ
          </Link>
          <button
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

