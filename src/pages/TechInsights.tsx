import { Link } from "react-router-dom";
import { getAllArticles, getFeaturedArticles, getAllNews } from "../data/techInsights";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./TechInsights.css";

export default function TechInsights() {
  const [currentSection, setCurrentSection] = useState("articles");
  const allArticles = getAllArticles();
  const featuredArticles = getFeaturedArticles();
  const allNews = getAllNews();

  const sections = [
    { id: "articles", title: "Deep-dive Articles" },
    { id: "news", title: "Curated Tech News" },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="tech-insights-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Tech Insights
              <span className="accent-yellow">.</span>
            </h1>
            <p className="page-description">
              Deep-dive articles and curated tech news from the GDGC MLRIT community.
            </p>
          </div>

          {currentSection === "articles" && (
            <>
              {featuredArticles.length > 0 && (
                <div className="featured-section">
                  <h2 className="section-title">Featured Articles</h2>
                  <div className="featured-articles">
                    {featuredArticles.map((article) => (
                      <Link
                        key={article.id}
                        to={`/tech-insights/article/${article.id}`}
                        className="featured-article-card"
                      >
                        <div className="featured-badge">⭐ Featured</div>
                        <h3 className="featured-title">{article.title}</h3>
                        <div className="featured-meta">
                          <span className="featured-author">{article.author}</span>
                          <span className="featured-date">{formatDate(article.date)}</span>
                          <span className="featured-reading-time">{article.readingTime} min read</span>
                        </div>
                        <p className="featured-excerpt">{article.excerpt}</p>
                        <div className="featured-tags">
                          {article.tags.map((tag) => (
                            <span key={tag} className="featured-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="articles-section">
                <h2 className="section-title">All Articles</h2>
                <div className="articles-list">
                  {allArticles.map((article) => (
                    <Link
                      key={article.id}
                      to={`/tech-insights/article/${article.id}`}
                      className="article-list-item"
                    >
                      <div className="article-list-content">
                        <h3 className="article-list-title">{article.title}</h3>
                        <div className="article-list-meta">
                          <span className="article-list-author">{article.author}</span>
                          <span className="article-list-date">{formatDate(article.date)}</span>
                          <span className="article-list-reading-time">{article.readingTime} min read</span>
                        </div>
                        <p className="article-list-excerpt">{article.excerpt}</p>
                        <div className="article-list-tags">
                          {article.tags.map((tag) => (
                            <span key={tag} className="article-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="article-list-arrow">→</div>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {currentSection === "news" && (
            <div className="news-section">
              <h2 className="section-title">Curated Tech News</h2>
              <div className="news-list">
                {allNews.map((news) => (
                  <div key={news.id} className="news-item">
                    <div className="news-header">
                      <h3 className="news-title">{news.title}</h3>
                      <a
                        href={news.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="news-source"
                      >
                        {news.source} →
                      </a>
                    </div>
                    <div className="news-meta">
                      <span className="news-date">{formatDate(news.date)}</span>
                      <div className="news-tags">
                        {news.tags.map((tag) => (
                          <span key={tag} className="news-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="news-content">
                      <div className="news-summary">
                        <strong>Summary:</strong> {news.summary}
                      </div>
                      <div className="news-why-matters">
                        <strong>Why it matters for our campus/GDG:</strong> {news.whyItMatters}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

