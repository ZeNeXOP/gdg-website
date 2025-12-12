import { Link } from "react-router-dom";
import { getAllBlogPosts, getBlogPostsByType } from "../data/blog";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./Blog.css";

export default function Blog() {
  const allPosts = getAllBlogPosts();
  const [currentSection, setCurrentSection] = useState("all");

  const sections = [
    { id: "all", title: "All Posts" },
    { id: "blog", title: "Blogs" },
    { id: "article", title: "Articles" },
    { id: "news", title: "News" },
    { id: "community", title: "Community" },
  ];

  const getFilteredPosts = () => {
    if (currentSection === "all") {
      return allPosts;
    }
    return getBlogPostsByType(
      currentSection as "blog" | "article" | "news" | "community"
    );
  };

  const posts = getFilteredPosts();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "blog":
        return "var(--google-blue)";
      case "article":
        return "var(--google-green)";
      case "news":
        return "var(--google-yellow)";
      case "community":
        return "var(--google-red)";
      default:
        return "var(--text-secondary)";
    }
  };

  return (
    <div className="blog-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Blogs & Articles
              <span className="accent-red">.</span>
            </h1>
            <p className="page-description">
              Tech articles, tutorials, news, and insights from the GDGC MLRIT
              community.
            </p>
            <Link to="/community/submit" className="submit-cta">
              ✍️ Write for GDGC MLRIT
            </Link>
          </div>

          <div className="blog-list">
            {posts.length > 0 ? (
              posts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blogs/${post.id}`}
                  className="blog-list-item"
                >
                  <div className="blog-type-badge" style={{ backgroundColor: getTypeColor(post.type) }}>
                    {post.type.toUpperCase()}
                  </div>
                  <div className="blog-list-content">
                    <div className="blog-list-meta">
                      <span className="blog-list-author">{post.author}</span>
                      <span className="blog-list-date">{formatDate(post.date)}</span>
                    </div>
                    <h2 className="blog-list-title">{post.title}</h2>
                    <p className="blog-list-excerpt">{post.excerpt}</p>
                    {post.tags && (
                      <div className="blog-list-tags">
                        {post.tags.map((tag) => (
                          <span key={tag} className="blog-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="blog-list-arrow">→</div>
                </Link>
              ))
            ) : (
              <div className="no-posts">
                <p>No posts found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
