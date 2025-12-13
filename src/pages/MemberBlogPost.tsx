import { useParams, Link } from "react-router-dom";
import { getBlogPostById } from "../data/memberBlogs";
import { parseMarkdown } from "../utils/markdown";
import "./MemberBlogPost.css";

export default function MemberBlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = id ? getBlogPostById(id) : undefined;

  if (!post) {
    return (
      <div className="member-blog-post-page">
        <div className="container">
          <h1>Post not found</h1>
          <Link to="/member-blogs">← Back to Member Blogs</Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="member-blog-post-page">
      <div className="container">
        <Link to="/member-blogs" className="back-link">
          ← Back to Member Blogs
        </Link>

        <article className="blog-post">
          <header className="blog-post-header">
            <div className="blog-post-meta">
              <div className="author-info">
                <span className="blog-post-author">{post.author}</span>
                <span className="blog-post-role">{post.authorRole} • {post.authorYear}</span>
              </div>
              <div className="post-stats">
                <span className="post-date">{formatDate(post.date)}</span>
                <span className="post-reading-time">{post.readingTime} min read</span>
                <span className="post-views">👁️ {post.views} views</span>
                <span className="post-likes">❤️ {post.likes} likes</span>
              </div>
            </div>
            <h1 className="blog-post-title">{post.title}</h1>
            {post.tags && (
              <div className="blog-post-tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="blog-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div
            className="blog-post-content"
            dangerouslySetInnerHTML={{
              __html: parseMarkdown(post.content),
            }}
          />
        </article>
      </div>
    </div>
  );
}

