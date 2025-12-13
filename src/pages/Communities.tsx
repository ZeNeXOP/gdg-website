import { getAllSubcommunities } from "../data/communities";
import "./Communities.css";

export default function Communities() {
  const communities = getAllSubcommunities();

  return (
    <div className="communities-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            Communities & Tracks
            <span className="accent-blue">.</span>
          </h1>
          <p className="page-description">
            Join interest-based subcommunities and find your place in the GDGC MLRIT ecosystem.
          </p>
        </div>

        <div className="communities-grid">
          {communities.map((community) => (
            <div key={community.id} className="community-card">
              <div className="community-header">
                <div className="community-icon" style={{ color: community.color }}>
                  {community.icon}
                </div>
                <h2 className="community-name">{community.name}</h2>
              </div>
              <p className="community-description">{community.description}</p>

              <div className="community-activities">
                <h3 className="activities-title">Typical Activities</h3>
                <ul className="activities-list">
                  {community.activities.map((activity, index) => (
                    <li key={index}>{activity}</li>
                  ))}
                </ul>
              </div>

              {community.representativeProjects && community.representativeProjects.length > 0 && (
                <div className="community-projects">
                  <h3 className="projects-title">Representative Projects</h3>
                  <div className="projects-list">
                    {community.representativeProjects.map((project, index) => (
                      <a
                        key={index}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <span className="project-name">{project.name}</span>
                        <span className="project-arrow">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {community.resources && community.resources.length > 0 && (
                <div className="community-resources">
                  <h3 className="resources-title">Resources</h3>
                  <div className="resources-list">
                    {community.resources.map((resource, index) => (
                      <a
                        key={index}
                        href={resource.link}
                        className="resource-link"
                      >
                        {resource.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="community-channels">
                <h3 className="channels-title">Join Us</h3>
                <div className="channels-list">
                  {community.communicationChannels.map((channel, index) => (
                    <a
                      key={index}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="channel-link"
                      style={{ borderColor: community.color }}
                    >
                      <span className="channel-type">{channel.type}</span>
                      <span className="channel-description">{channel.description}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

