import { getAllRepos, getAllIssues, getReposByDifficulty, getIssuesByDifficulty } from "../data/openSource";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./OpenSource.css";

export default function OpenSource() {
  const [currentSection, setCurrentSection] = useState("repos");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | "Beginner" | "Intermediate" | "Advanced">("all");
  const allRepos = getAllRepos();
  const allIssues = getAllIssues();

  const sections = [
    { id: "repos", title: "Featured Repos" },
    { id: "issues", title: "Good First Issues" },
    { id: "guide", title: "How to Get Started" },
  ];

  const getFilteredRepos = () => {
    if (difficultyFilter === "all") {
      return allRepos;
    }
    return getReposByDifficulty(difficultyFilter);
  };

  const getFilteredIssues = () => {
    if (difficultyFilter === "all") {
      return allIssues;
    }
    return getIssuesByDifficulty(difficultyFilter);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "var(--google-green)";
      case "Intermediate":
        return "var(--google-yellow)";
      case "Advanced":
        return "var(--google-red)";
      default:
        return "var(--text-secondary)";
    }
  };

  return (
    <div className="open-source-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Open Source Hub
              <span className="accent-red">.</span>
            </h1>
            <p className="page-description">
              Discover projects, find good first issues, and start contributing to open source.
            </p>
          </div>

          {currentSection === "repos" && (
            <div className="repos-section">
              <div className="section-header">
                <h2 className="section-title">Featured Repositories</h2>
                <div className="difficulty-filter">
                  <span className="filter-label">Filter by difficulty:</span>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value as any)}
                    className="filter-select"
                  >
                    <option value="all">All</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>
              <div className="repos-grid">
                {getFilteredRepos().map((repo) => (
                  <div key={repo.id} className="repo-card">
                    <div className="repo-header">
                      <h3 className="repo-name">{repo.name}</h3>
                      {repo.isClubProject && (
                        <span className="club-badge">GDGC Project</span>
                      )}
                    </div>
                    <p className="repo-description">{repo.description}</p>
                    <div className="repo-tech-stack">
                      {repo.techStack.map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="repo-footer">
                      <div className="repo-stats">
                        <span className="repo-stat">⭐ {repo.stars}</span>
                        <span className="repo-stat">👥 {repo.contributors}</span>
                        <span
                          className="repo-difficulty"
                          style={{ color: getDifficultyColor(repo.difficulty) }}
                        >
                          {repo.difficulty}
                        </span>
                      </div>
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repo-link"
                      >
                        View on GitHub →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSection === "issues" && (
            <div className="issues-section">
              <div className="section-header">
                <h2 className="section-title">Good First Issues</h2>
                <div className="difficulty-filter">
                  <span className="filter-label">Filter by difficulty:</span>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value as any)}
                    className="filter-select"
                  >
                    <option value="all">All</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>
              <div className="issues-list">
                {getFilteredIssues().map((issue) => (
                  <div key={issue.id} className="issue-item">
                    <div className="issue-header">
                      <h3 className="issue-title">{issue.title}</h3>
                      <span
                        className="issue-difficulty"
                        style={{ backgroundColor: getDifficultyColor(issue.difficulty) + "20", color: getDifficultyColor(issue.difficulty) }}
                      >
                        {issue.difficulty}
                      </span>
                    </div>
                    <div className="issue-meta">
                      <span className="issue-repo">
                        📦 {issue.repoName}
                      </span>
                    </div>
                    <p className="issue-description">{issue.description}</p>
                    <div className="issue-footer">
                      <div className="issue-tags">
                        {issue.tags.map((tag) => (
                          <span key={tag} className="issue-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={issue.issueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="issue-link"
                      >
                        View Issue →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSection === "guide" && (
            <div className="guide-section">
              <h2 className="section-title">How to Get Started with Open Source</h2>
              <div className="guide-steps">
                <div className="guide-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Fork the Repository</h3>
                    <p>Click the "Fork" button on the GitHub repository page to create your own copy.</p>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Clone Your Fork</h3>
                    <p>Clone the repository to your local machine:</p>
                    <pre><code>git clone https://github.com/YOUR_USERNAME/REPO_NAME.git</code></pre>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Create a Branch</h3>
                    <p>Create a new branch for your changes:</p>
                    <pre><code>git checkout -b feature/your-feature-name</code></pre>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Make Your Changes</h3>
                    <p>Make the necessary changes to fix the issue or add the feature. Test your changes thoroughly.</p>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h3>Commit and Push</h3>
                    <p>Commit your changes and push to your fork:</p>
                    <pre><code>git add .<br />git commit -m "Description of your changes"<br />git push origin feature/your-feature-name</code></pre>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-number">6</div>
                  <div className="step-content">
                    <h3>Open a Pull Request</h3>
                    <p>Go to the original repository on GitHub and click "New Pull Request". Describe your changes clearly and reference the issue if applicable.</p>
                  </div>
                </div>
              </div>
              <div className="guide-tips">
                <h3>💡 Tips for Success</h3>
                <ul>
                  <li>Read the project's CONTRIBUTING.md file for guidelines</li>
                  <li>Start with small, well-defined issues</li>
                  <li>Ask questions if you're unsure about anything</li>
                  <li>Be patient and respectful in your interactions</li>
                  <li>Follow the project's code style and conventions</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

