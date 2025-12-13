import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forumCategories } from "../data/forum";
import type { ForumCategory } from "../data/forum";
import "./ForumNew.css";

export default function ForumNew() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ForumCategory>("web");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    console.log("Thread created:", { title, category, tags, content });
    alert("Thread created! (This is a demo - threads are not persisted)");
    navigate("/forum");
  };

  return (
    <div className="forum-new-page">
      <div className="container">
        <h1 className="page-title">
          Create New Thread
          <span className="accent-blue">.</span>
        </h1>
        <p className="page-description">
          Start a new discussion in the community forum.
        </p>

        <form className="create-thread-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Thread Title *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., How to get started with React?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ForumCategory)}
              required
            >
              {forumCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <p className="form-help">
              {forumCategories.find((c) => c.id === category)?.description}
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated)</label>
            <input
              type="text"
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., React, JavaScript, Beginner"
            />
            <p className="form-help">
              Add relevant tags to help others find your thread
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your question or discussion topic here... (Markdown supported)"
              rows={12}
              required
            />
            <p className="form-help">
              You can use Markdown for formatting (headers, code blocks, lists, etc.)
            </p>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Create Thread
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/forum")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

