import { getAllResources, getResourcesByCategory, searchResources } from "../data/resources";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./Resources.css";

const resourceCategories = [
  { id: "all", name: "All Resources" },
  { id: "web", name: "Web Development" },
  { id: "android", name: "Android" },
  { id: "cloud", name: "Cloud / DevOps" },
  { id: "ml", name: "Machine Learning / AI" },
  { id: "dsa", name: "Competitive Programming / DSA" },
  { id: "career", name: "Career / Interviews" },
];

const typeLabels: { [key: string]: string } = {
  course: "📚 Course",
  playlist: "🎬 Playlist",
  article: "📄 Article",
  doc: "📖 Documentation",
  tool: "🛠️ Tool",
  community: "👥 Community",
};

export default function Resources() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const allResources = getAllResources();

  const sections = resourceCategories.map((cat) => ({
    id: cat.id,
    title: cat.name,
  }));

  const getFilteredResources = () => {
    let resources = allResources;

    if (currentCategory !== "all") {
      resources = getResourcesByCategory(currentCategory);
    }

    if (searchQuery) {
      resources = searchResources(searchQuery);
    }

    return resources;
  };

  const filteredResources = getFilteredResources();

  return (
    <div className="resources-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentCategory}
          onSectionClick={setCurrentCategory}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Resource Library
              <span className="accent-blue">.</span>
            </h1>
            <p className="page-description">
              Curated learning resources to help you grow as a developer.
            </p>
          </div>

          <div className="resources-search">
            <input
              type="text"
              placeholder="Search resources by title, description, or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="resources-grid">
            {filteredResources.length > 0 ? (
              filteredResources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-card"
                >
                  <div className="resource-header">
                    <div className="resource-type-badge">
                      {typeLabels[resource.type] || resource.type}
                    </div>
                    <div className="resource-category-badge">
                      {resourceCategories.find((c) => c.id === resource.category)?.name || resource.category}
                    </div>
                  </div>
                  <h3 className="resource-title">{resource.title}</h3>
                  <p className="resource-description">{resource.description}</p>
                  <span className="resource-link">Visit →</span>
                </a>
              ))
            ) : (
              <div className="no-resources">
                <p>No resources found.</p>
                {searchQuery && (
                  <p>Try adjusting your search query.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
