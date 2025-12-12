import { useParams, Link } from "react-router-dom";
import { getBlogPostById } from "../data/blog";
import "./BlogPost.css";

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = id ? getBlogPostById(id) : undefined;

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="container">
          <h1>Post not found</h1>
          <Link to="/blog">← Back to Blog</Link>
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
    <div className="blog-post-page">
      <div className="container">
        <Link to="/blogs" className="back-link">
          ← Back to Blogs & Articles
        </Link>

        <article className="blog-post">
          <header className="blog-post-header">
            <div className="blog-post-meta">
              <span className="blog-post-author">{post.author}</span>
              <span className="blog-post-date">{formatDate(post.date)}</span>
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
              __html: post.content
                .split("\n")
                .map((line) => {
                  if (line.startsWith("# ")) {
                    return `<h1>${line.substring(2)}</h1>`;
                  }
                  if (line.startsWith("## ")) {
                    return `<h2>${line.substring(3)}</h2>`;
                  }
                  if (line.startsWith("### ")) {
                    return `<h3>${line.substring(4)}</h3>`;
                  }
                  if (line.startsWith("```")) {
                    return line.includes("bash")
                      ? `<pre><code class="language-bash">`
                      : `<pre><code>`;
                  }
                  if (line.trim() === "```") {
                    return `</code></pre>`;
                  }
                  if (line.trim().startsWith("`") && line.trim().endsWith("`")) {
                    return `<code>${line.trim().slice(1, -1)}</code>`;
                  }
                  if (line.trim() === "") {
                    return "<br>";
                  }
                  return `<p>${line}</p>`;
                })
                .join(""),
            }}
          />
        </article>
      </div>
    </div>
  );
}

