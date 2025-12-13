import { useParams, Link } from "react-router-dom";
import { getArticleById } from "../data/techInsights";
import { parseMarkdown } from "../utils/markdown";
import "./TechInsightsArticle.css";

export default function TechInsightsArticle() {
  const { id } = useParams<{ id: string }>();
  const article = id ? getArticleById(id) : undefined;

  if (!article) {
    return (
      <div className="tech-insights-article-page">
        <div className="container">
          <h1>Article not found</h1>
          <Link to="/tech-insights">← Back to Tech Insights</Link>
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
    <div className="tech-insights-article-page">
      <div className="container">
        <Link to="/tech-insights" className="back-link">
          ← Back to Tech Insights
        </Link>

        <article className="article-post">
          <header className="article-post-header">
            <div className="article-post-meta">
              <span className="article-post-author">{article.author}</span>
              <span className="article-post-date">{formatDate(article.date)}</span>
              <span className="article-post-reading-time">{article.readingTime} min read</span>
            </div>
            <h1 className="article-post-title">{article.title}</h1>
            {article.tags && (
              <div className="article-post-tags">
                {article.tags.map((tag) => (
                  <span key={tag} className="article-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div
            className="article-post-content"
            dangerouslySetInnerHTML={{
              __html: parseMarkdown(article.content),
            }}
          />
        </article>
      </div>
    </div>
  );
}

