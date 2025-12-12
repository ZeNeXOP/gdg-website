import { useEffect, useState } from "react";
import "./SidebarNav.css";

interface SidebarNavProps {
  sections: { id: string; title: string }[];
  currentSection: string;
  onSectionClick: (id: string) => void;
  scrollContainer?: React.RefObject<HTMLElement>;
}

export default function SidebarNav({
  sections,
  currentSection,
  onSectionClick,
  scrollContainer,
}: SidebarNavProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const container = scrollContainer?.current || window;
    
    const handleScroll = () => {
      // This can be enhanced to detect which section is in view
      // For now, it just maintains the current section
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [scrollContainer]);

  return (
    <aside className={`sidebar-nav ${isVisible ? "visible" : ""}`}>
      <div className="sidebar-content">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`sidebar-item ${
              currentSection === section.id ? "active" : ""
            }`}
            onClick={() => onSectionClick(section.id)}
          >
            {section.title}
          </button>
        ))}
      </div>
    </aside>
  );
}

