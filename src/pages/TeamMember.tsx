import { useParams, Link } from "react-router-dom";
import { getTeamMemberById } from "../data/team";
import "./TeamMember.css";

export default function TeamMember() {
  const { id } = useParams<{ id: string }>();
  const member = id ? getTeamMemberById(id) : undefined;

  if (!member) {
    return (
      <div className="team-member-page">
        <div className="container">
          <h1>Member not found</h1>
          <Link to="/team">← Back to Team</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="team-member-page">
      <div className="container">
        <Link to="/team" className="back-link">
          ← Back to Team
        </Link>

        <div className="member-header">
          <div className="member-avatar-large">
            {member.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="member-info">
            <h1 className="member-name">{member.name}</h1>
            <p className="member-role">{member.role}</p>
            {member.bio && <p className="member-bio">{member.bio}</p>}
          </div>
        </div>

        <div className="member-details">
          <div className="member-contact">
            <h2>Contact</h2>
            {member.email && (
              <a href={`mailto:${member.email}`} className="contact-link">
                📧 {member.email}
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                💼 LinkedIn
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                💻 GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

