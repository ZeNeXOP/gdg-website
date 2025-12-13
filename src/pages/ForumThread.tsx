import { useParams, Link } from "react-router-dom";
import { getThreadById, forumCategories } from "../data/forum";
import { parseMarkdown } from "../utils/markdown";
import { useState } from "react";
import "./ForumThread.css";

export default function ForumThread() {
  const { id } = useParams<{ id: string }>();
  const thread = id ? getThreadById(id) : undefined;
  const [replyContent, setReplyContent] = useState("");
  const [showReplyForm, setShowReplyForm] = useState(false);

  if (!thread) {
    return (
      <div className="forum-thread-page">
        <div className="container">
          <h1>Thread not found</h1>
          <Link to="/forum">← Back to Forum</Link>
        </div>
      </div>
    );
  }

  const categoryInfo = forumCategories.find((cat) => cat.id === thread.category);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    console.log("Reply submitted:", replyContent);
    setReplyContent("");
    setShowReplyForm(false);
    alert("Reply submitted! (This is a demo - replies are not persisted)");
  };

  const handleUpvote = (replyId?: string) => {
    // In a real app, this would update the backend
    console.log("Upvoted:", replyId || "thread");
  };

  const handleMarkAsSolution = (replyId: string) => {
    // In a real app, this would update the backend
    console.log("Marked as solution:", replyId);
    alert("Marked as solution! (This is a demo)");
  };

  return (
    <div className="forum-thread-page">
      <div className="container">
        <Link to="/forum" className="back-link">
          ← Back to Forum
        </Link>

        <article className="thread-post">
          <div className="thread-post-header">
            <div className="thread-post-meta">
              <span className="category-badge">{categoryInfo?.name}</span>
              {thread.isAnswered && (
                <span className="answered-badge">✓ Answered</span>
              )}
            </div>
            <h1 className="thread-post-title">{thread.title}</h1>
            <div className="thread-post-author-info">
              <span className="author-name">{thread.author}</span>
              <span className="post-date">{formatDate(thread.createdAt)}</span>
            </div>
            <div className="thread-post-tags">
              {thread.tags.map((tag) => (
                <span key={tag} className="thread-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className="thread-post-content"
            dangerouslySetInnerHTML={{
              __html: parseMarkdown(thread.content),
            }}
          />

          <div className="thread-post-actions">
            <button
              className="action-btn upvote-btn"
              onClick={() => handleUpvote()}
            >
              ▲ {thread.upvotes}
            </button>
            <button
              className="action-btn reply-btn"
              onClick={() => setShowReplyForm(!showReplyForm)}
            >
              💬 Reply
            </button>
          </div>
        </article>

        {showReplyForm && (
          <form className="reply-form" onSubmit={handleReplySubmit}>
            <h3>Write a Reply</h3>
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write your reply here... (Markdown supported)"
              rows={6}
              required
            />
            <div className="reply-form-actions">
              <button type="submit" className="submit-btn">
                Post Reply
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setShowReplyForm(false);
                  setReplyContent("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="replies-section">
          <h2 className="replies-title">
            Replies ({thread.replies.length})
          </h2>
          {thread.replies.length > 0 ? (
            <div className="replies-list">
              {thread.replies.map((reply) => (
                <div
                  key={reply.id}
                  className={`reply-item ${reply.isSolution ? "solution" : ""}`}
                >
                  {reply.isSolution && (
                    <div className="solution-badge">✓ Solution</div>
                  )}
                  <div className="reply-content">
                    <div
                      className="reply-text"
                      dangerouslySetInnerHTML={{
                        __html: parseMarkdown(reply.content),
                      }}
                    />
                    <div className="reply-meta">
                      <span className="reply-author">{reply.author}</span>
                      <span className="reply-date">{formatDate(reply.createdAt)}</span>
                    </div>
                  </div>
                  <div className="reply-actions">
                    <button
                      className="action-btn upvote-btn"
                      onClick={() => handleUpvote(reply.id)}
                    >
                      ▲ {reply.upvotes}
                    </button>
                    {!thread.isAnswered && (
                      <button
                        className="action-btn solution-btn"
                        onClick={() => handleMarkAsSolution(reply.id)}
                      >
                        Mark as Solution
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-replies">
              <p>No replies yet. Be the first to help!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

