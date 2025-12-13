import { Link } from "react-router-dom";
import { getAllPosts, getFeaturedPosts, getPostsByTag, searchPosts } from "../data/memberBlogs";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./MemberBlogs.css";

const allTags = ["Web", "ML", "Career", "DevOps", "Open Source", "Event Recap", "Android", "React", "TensorFlow", "Learning"];

export default function MemberBlogs() {
  const [currentSection, setCurrentSection] = useState("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const allPosts = getAllPosts();
  const featuredPosts = getFeaturedPosts();

  const sections = [
    { id: "all", title: "All Posts" },
    { id: "featured", title: "Featured" },
  ];

  const getFilteredPosts = () => {
    let posts = allPosts;

    if (currentSection === "featured") {
      posts = featuredPosts;
    }

    if (selectedTag) {
      posts = getPostsByTag(selectedTag);
    }

    if (searchQuery) {
      posts = searchPosts(searchQuery);
    }

    return posts;
  };

  const filteredPosts = getFilteredPosts();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="member-blogs-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Member Blogs
              <span className="accent-green">.</span>
            </h1>
            <p className="page-description">
              Stories, experiences, and insights from our community members.
            </p>
            <Link to="/community/submit" className="write-post-btn">
              ✍️ Write a Post
            </Link>
          </div>

          {currentSection === "all" && featuredPosts.length > 0 && (
            <div className="featured-section">
              <h2 className="section-title">Featured Posts</h2>
              <div className="featured-posts">
                {featuredPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    to={`/member-blogs/${post.id}`}
                    className="featured-post-card"
                  >
                    <div className="featured-badge">⭐ Featured</div>
                    <h3 className="featured-title">{post.title}</h3>
                    <div className="featured-meta">
                      <span className="featured-author">{post.author}</span>
                      <span className="featured-date">{formatDate(post.date)}</span>
                      <span className="featured-reading-time">{post.readingTime} min read</span>
                    </div>
                    <p className="featured-excerpt">{post.excerpt}</p>
                    <div className="featured-stats">
                      <span>👁️ {post.views} views</span>
                      <span>❤️ {post.likes} likes</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="filters-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search posts by title, author, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="tags-filter">
              <span className="filter-label">Filter by tags:</span>
              <div className="tags-list">
                <button
                  className={`tag-btn ${selectedTag === null ? "active" : ""}`}
                  onClick={() => setSelectedTag(null)}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    className={`tag-btn ${selectedTag === tag ? "active" : ""}`}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="blogs-list">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/member-blogs/${post.id}`}
                  className="blog-list-item"
                >
                  <div className="blog-list-content">
                    <div className="blog-list-meta">
                      <span className="blog-list-author">{post.author}</span>
                      <span className="blog-list-role">{post.authorRole} • {post.authorYear}</span>
                      <span className="blog-list-date">{formatDate(post.date)}</span>
                      <span className="blog-list-reading-time">{post.readingTime} min read</span>
                    </div>
                    <h2 className="blog-list-title">{post.title}</h2>
                    <p className="blog-list-excerpt">{post.excerpt}</p>
                    <div className="blog-list-footer">
                      <div className="blog-list-tags">
                        {post.tags.map((tag) => (
                          <span key={tag} className="blog-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="blog-list-stats">
                        <span>👁️ {post.views}</span>
                        <span>❤️ {post.likes}</span>
                      </div>
                    </div>
                  </div>
                  <div className="blog-list-arrow">→</div>
                </Link>
              ))
            ) : (
              <div className="no-posts">
                <p>No posts found.</p>
                {searchQuery && (
                  <p>Try adjusting your search or filters.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

