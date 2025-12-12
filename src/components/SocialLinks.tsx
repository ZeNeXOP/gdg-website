import "./SocialLinks.css";

interface SocialLink {
  name: string;
  icon: string;
  url: string;
  color: string;
}

interface SocialLinksProps {
  links: SocialLink[];
}

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="social-links">
      <h3 className="social-title">Follow Us For More Updates</h3>
      <p className="social-subtitle">
        Let's get connected so that we can reach out to each other via a simple
        notification.
      </p>
      <div className="social-icons">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{ "--icon-color": link.color } as React.CSSProperties}
          >
            <span className="social-icon-emoji">{link.icon}</span>
            <span className="social-icon-name">@{link.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

