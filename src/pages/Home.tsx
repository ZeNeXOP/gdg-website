import { Link } from "react-router-dom";
import { getUpcomingEvents } from "../data/events";
import { getAllBlogPosts } from "../data/blog";
import { teamMembers } from "../data/team";
import HashtagSeparator from "../components/HashtagSeparator";
import SocialLinks from "../components/SocialLinks";
import Sponsors from "../components/Sponsors";
import { socialLinks } from "../data/social";
import "./Home.css";

export default function Home() {
  const upcomingEvents = getUpcomingEvents().slice(0, 2);
  const recentBlogs = getAllBlogPosts().slice(0, 3);
  const featuredTeam = teamMembers.slice(0, 6);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            GDGC MLRIT
            <span className="accent-blue">.</span>
          </h1>
          <p className="hero-subtitle">
            Google Developer Groups Chapter at MLRIT. Fostering a strong coding
            and tech community on campus.
          </p>
          <div className="hero-buttons">
            <Link to="/events" className="btn btn-primary">
              Explore Events
            </Link>
            <Link to="/resources" className="btn btn-secondary">
              Resources
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-gradient"></div>
        </div>
      </section>

      <section className="section mission">
        <div className="container">
          <h2 className="section-title">
            Our Mission
            <span className="accent-red">.</span>
          </h2>
          <div className="mission-content">
            <p className="mission-text">
              We are a community of developers, designers, and tech
              enthusiasts passionate about learning and sharing knowledge. Our
              mission is to foster innovation, collaboration, and growth
              within our campus community through workshops, hackathons, and
              tech talks.
            </p>
            <div className="mission-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Members</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Events</div>
              </div>
              <div className="stat">
                <div className="stat-number">20+</div>
                <div className="stat-label">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {upcomingEvents.length > 0 && (
        <section className="section events-preview">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                Upcoming Events
                <span className="accent-yellow">.</span>
              </h2>
              <Link to="/events" className="section-link">
                View All →
              </Link>
            </div>
            <div className="events-grid">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="event-card">
                  <div className="event-date">{formatDate(event.date)}</div>
                  <h4 className="event-title">{event.title}</h4>
                  <p className="event-description">{event.description}</p>
                  <Link to={`/events#${event.id}`} className="event-btn">
                    Learn More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section team-preview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Core Team
              <span className="accent-green">.</span>
            </h2>
            <Link to="/team" className="section-link">
              View All →
            </Link>
          </div>
          <div className="team-grid">
            {featuredTeam.map((member) => (
              <Link
                key={member.id}
                to={`/team/${member.id}`}
                className="team-card"
              >
                <div className="team-avatar">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h4 className="team-name">{member.name}</h4>
                <p className="team-role">{member.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section blog-preview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Latest Blogs & Articles
              <span className="accent-blue">.</span>
            </h2>
            <Link to="/blogs" className="section-link">
              View All →
            </Link>
          </div>
          <div className="blog-grid">
            {recentBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blogs/${post.id}`}
                className="blog-card"
              >
                <div className="blog-meta">
                  <span className="blog-author">{post.author}</span>
                  <span className="blog-date">{formatDate(post.date)}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <span className="blog-link">Read More →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HashtagSeparator tags={["Learn", "Code", "Connect", "GDGC", "MLRIT", "Grow", "Innovate"]} />

      <Sponsors />

      <HashtagSeparator tags={["Learn", "Code", "Connect", "GDGC", "MLRIT", "Grow", "Innovate"]} />

      <SocialLinks links={socialLinks} />
    </div>
  );
}

