import { Link } from "react-router-dom";
import { teamMembers } from "../data/team";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./Team.css";

export default function Team() {
  const [currentSection, setCurrentSection] = useState("all");
  const sections = [
    { id: "all", title: "All Members" },
    { id: "leadership", title: "Leadership" },
    { id: "tech-team", title: "Tech Team" },
  ];

  const leadershipRoles = ["Lead Organizer", "Co Lead"];
  const techTeamRoles = ["Tech Team"];

  const getFilteredMembers = () => {
    if (currentSection === "leadership") {
      return teamMembers.filter((member) =>
        leadershipRoles.includes(member.role)
      );
    }
    if (currentSection === "tech-team") {
      return teamMembers.filter((member) => techTeamRoles.includes(member.role));
    }
    return teamMembers;
  };

  const filteredMembers = getFilteredMembers();

  return (
    <div className="team-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Our Team
              <span className="accent-green">.</span>
            </h1>
            <p className="page-description">
              Meet the passionate individuals driving our community forward.
            </p>
          </div>

          <div className="team-list">
            {filteredMembers.map((member) => (
              <Link
                key={member.id}
                to={`/team/${member.id}`}
                className="team-list-item"
              >
                <div className="team-list-avatar">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="team-list-info">
                  <h3 className="team-list-name">{member.name}</h3>
                  <p className="team-list-role">{member.role}</p>
                  {member.bio && (
                    <p className="team-list-bio">{member.bio}</p>
                  )}
                </div>
                <div className="team-list-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

