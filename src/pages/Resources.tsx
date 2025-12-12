import { resources } from "../data/resources";
import "./Resources.css";

export default function Resources() {
  const categories = {
    community: resources.filter((r) => r.category === "community"),
    learning: resources.filter((r) => r.category === "learning"),
    tools: resources.filter((r) => r.category === "tools"),
  };

  return (
    <div className="resources-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            Resources
            <span className="accent-blue">.</span>
          </h1>
          <p className="page-description">
            Everything you need to get started and stay connected with our
            community.
          </p>
        </div>

        <div className="resources-sections">
          {Object.entries(categories).map(([category, items]) => (
            <section key={category} className="resource-section">
              <h2 className="resource-section-title">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h2>
              <div className="resources-grid">
                {items.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-card"
                  >
                    <div className="resource-icon">{resource.icon}</div>
                    <h3 className="resource-title">{resource.title}</h3>
                    <p className="resource-description">
                      {resource.description}
                    </p>
                    <span className="resource-link">Visit →</span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

