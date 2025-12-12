import { getUpcomingEvents, getPastEvents } from "../data/events";
import SidebarNav from "../components/SidebarNav";
import { useState } from "react";
import "./Events.css";

export default function Events() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();
  const [currentSection, setCurrentSection] = useState("upcoming");

  const sections = [
    { id: "upcoming", title: "Upcoming" },
    { id: "past", title: "Past Events" },
  ];

  const displayedEvents =
    currentSection === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <div className="events-page">
      <div className="page-layout">
        <SidebarNav
          sections={sections}
          currentSection={currentSection}
          onSectionClick={setCurrentSection}
        />
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">
              Events
              <span className="accent-yellow">.</span>
            </h1>
            <p className="page-description">
              Join us for workshops, tech talks, and hackathons.
            </p>
          </div>

          <div className="events-list">
            {displayedEvents.length > 0 ? (
              displayedEvents.map((event) => (
                <div key={event.id} className="event-list-item">
                  <div className="event-list-date">
                    <div className="event-date-day">
                      {new Date(event.date).getDate()}
                    </div>
                    <div className="event-date-month">
                      {new Date(event.date).toLocaleDateString("en-IN", {
                        month: "short",
                      })}
                    </div>
                  </div>
                  <div className="event-list-content">
                    <h3 className="event-list-title">{event.title}</h3>
                    <p className="event-list-description">{event.description}</p>
                    {event.location && (
                      <p className="event-list-location">📍 {event.location}</p>
                    )}
                    <div className="event-list-actions">
                      {event.type === "upcoming" && event.registrationLink && (
                        <a
                          href={event.registrationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="event-action-btn primary"
                        >
                          Register
                        </a>
                      )}
                      {event.type === "past" && (
                        <>
                          {event.slidesLink && (
                            <a
                              href={event.slidesLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="event-action-btn"
                            >
                              View Slides
                            </a>
                          )}
                          {event.recordingLink && (
                            <a
                              href={event.recordingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="event-action-btn"
                            >
                              Watch Recording
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-events">
                <p>No {currentSection} events at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

