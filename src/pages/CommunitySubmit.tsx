import { useState } from "react";
import "./CommunitySubmit.css";

export default function CommunitySubmit() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    email: "",
    type: "blog" as "blog" | "article" | "news",
    content: "",
    excerpt: "",
    tags: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    console.log("Submitting:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: "",
        author: "",
        email: "",
        type: "blog",
        content: "",
        excerpt: "",
        tags: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="community-submit-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            Share Your Story
            <span className="accent-yellow">.</span>
          </h1>
          <p className="page-description">
            Write a blog, article, or share tech news with the GDGC MLRIT
            community. Your voice matters!
          </p>
        </div>

        {submitted ? (
          <div className="submit-success">
            <div className="success-icon">✓</div>
            <h2>Thank you for your submission!</h2>
            <p>
              Your content has been submitted for review. We'll get back to you
              soon!
            </p>
          </div>
        ) : (
          <form className="submit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="type">Content Type *</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="blog">Blog Post</option>
                <option value="article">Technical Article</option>
                <option value="news">Tech News</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter a compelling title"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="author">Your Name *</label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="excerpt">Excerpt/Summary *</label>
              <textarea
                id="excerpt"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                required
                rows={3}
                placeholder="A brief summary of your content (2-3 sentences)"
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Content *</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={15}
                placeholder="Write your blog/article here. You can use Markdown formatting."
              />
            </div>

            <div className="form-group">
              <label htmlFor="tags">Tags (comma-separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g., React, JavaScript, Web Development"
              />
            </div>

            <div className="form-note">
              <p>
                <strong>Note:</strong> All submissions are reviewed by the GDGC
                MLRIT team before publishing. We'll notify you via email once
                your content is approved.
              </p>
            </div>

            <button type="submit" className="submit-btn">
              Submit for Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

