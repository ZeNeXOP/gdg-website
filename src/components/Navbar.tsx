import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const location = useLocation();
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isCommunityActive = () => {
    const communityPaths = [
      "/forum",
      "/member-blogs",
      "/tech-insights",
      "/open-source",
      "/communities",
    ];
    return communityPaths.some((path) => location.pathname.startsWith(path));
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
          <div
            className={`nav-dropdown ${isCommunityActive() ? "active" : ""}`}
            onMouseEnter={() => setShowCommunityDropdown(true)}
            onMouseLeave={() => setShowCommunityDropdown(false)}
          >
            <button className="nav-dropdown-toggle">
              Community
              <span className="dropdown-arrow">▼</span>
            </button>
            {showCommunityDropdown && (
              <div className="nav-dropdown-menu">
                <Link
                  to="/forum"
                  className={location.pathname.startsWith("/forum") ? "active" : ""}
                >
                  💬 Forum
                </Link>
                <Link
                  to="/member-blogs"
                  className={location.pathname.startsWith("/member-blogs") ? "active" : ""}
                >
                  ✍️ Member Blogs
                </Link>
                <Link
                  to="/tech-insights"
                  className={location.pathname.startsWith("/tech-insights") ? "active" : ""}
                >
                  📰 Tech Insights
                </Link>
                <Link
                  to="/open-source"
                  className={location.pathname.startsWith("/open-source") ? "active" : ""}
                >
                  💻 Open Source
                </Link>
                <Link
                  to="/communities"
                  className={location.pathname.startsWith("/communities") ? "active" : ""}
                >
                  👥 Communities
                </Link>
                <Link
                  to="/resources"
                  className={location.pathname.startsWith("/resources") ? "active" : ""}
                >
                  📚 Resources
                </Link>
              </div>
            )}
          </div>
          <Link
            to="/blogs"
            className={isActive("/blogs") || isActive("/blog") ? "active" : ""}
          >
            Blogs & Articles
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
