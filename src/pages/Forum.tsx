import { Link } from "react-router-dom";
import { forumCategories, getAllThreads } from "../data/forum";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./Forum.css";

export default function Forum() {
  const [currentCategory, setCurrentCategory] = useState<string>("all");
  const allThreads = getAllThreads();

  const sections = [
    { id: "all", title: "All Threads" },
    ...forumCategories.map((cat) => ({ id: cat.id, title: cat.name })),
  ];

  const getFilteredThreads = () => {
    if (currentCategory === "all") {
      return allThreads;
    }
    return allThreads.filter((thread) => thread.category === currentCategory);
  };

  const filteredThreads = getFilteredThreads();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  };

  const getCategoryInfo = (categoryId: string) => {
    return forumCategories.find((cat) => cat.id === categoryId);
  };

  return (
    <div className="forum-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentCategory}
          onSectionClick={setCurrentCategory}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Forum
              <span className="accent-blue">.</span>
            </h1>
            <p className="page-description">
              Ask questions, share knowledge, and connect with the GDGC MLRIT community.
            </p>
            <Link to="/forum/new" className="create-thread-btn">
              💬 Start a Discussion
            </Link>
          </div>

          {currentCategory !== "all" && (
            <div className="category-info">
              <h2>{getCategoryInfo(currentCategory)?.name}</h2>
              <p>{getCategoryInfo(currentCategory)?.description}</p>
            </div>
          )}

          <div className="forum-threads">
            {filteredThreads.length > 0 ? (
              filteredThreads.map((thread) => (
                <Link
                  key={thread.id}
                  to={`/forum/thread/${thread.id}`}
                  className="forum-thread-item"
                >
                  <div className="thread-category-badge">
                    {getCategoryInfo(thread.category)?.name}
                  </div>
                  <div className="thread-content">
                    <div className="thread-header">
                      <h3 className="thread-title">
                        {thread.title}
                        {thread.isAnswered && (
                          <span className="answered-badge">✓ Answered</span>
                        )}
                      </h3>
                    </div>
                    <div className="thread-meta">
                      <span className="thread-author">{thread.author}</span>
                      <span className="thread-activity">
                        {formatDate(thread.lastActivity)}
                      </span>
                    </div>
                    <div className="thread-tags">
                      {thread.tags.map((tag) => (
                        <span key={tag} className="thread-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="thread-stats">
                    <div className="stat-item">
                      <span className="stat-value">{thread.replies.length}</span>
                      <span className="stat-label">replies</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{thread.upvotes}</span>
                      <span className="stat-label">upvotes</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{thread.views}</span>
                      <span className="stat-label">views</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="no-threads">
                <p>No threads found in this category.</p>
                <Link to="/forum/new" className="create-thread-link">
                  Be the first to start a discussion!
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

