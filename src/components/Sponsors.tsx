import { getSponsorsByCategory } from "../data/sponsors";
import "./Sponsors.css";

export default function Sponsors() {
  const goldSponsors = getSponsorsByCategory("gold");
  const silverSponsors = getSponsorsByCategory("silver");
  const partners = getSponsorsByCategory("partner");
  const mediaPartners = getSponsorsByCategory("media");

  return (
    <div className="sponsors-section">
      <div className="container">
        <div className="sponsors-header">
          <h2 className="sponsors-title">
            Sponsors & Partners
            <span className="accent-yellow">.</span>
          </h2>
          <p className="sponsors-description">
            We extend our heartfelt gratitude to all our sponsors and partners
            who contribute to making GDGC MLRIT an unforgettable experience.
          </p>
        </div>

        {goldSponsors.length > 0 && (
          <div className="sponsor-category">
            <h3 className="sponsor-category-title">Gold Sponsors</h3>
            <div className="sponsor-grid">
              {goldSponsors.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.url || "#"}
                  className="sponsor-card gold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="sponsor-logo">{sponsor.name}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        {silverSponsors.length > 0 && (
          <div className="sponsor-category">
            <h3 className="sponsor-category-title">Silver Sponsors</h3>
            <div className="sponsor-grid">
              {silverSponsors.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.url || "#"}
                  className="sponsor-card silver"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="sponsor-logo">{sponsor.name}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        {partners.length > 0 && (
          <div className="sponsor-category">
            <h3 className="sponsor-category-title">Community Partners</h3>
            <div className="sponsor-grid">
              {partners.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.url || "#"}
                  className="sponsor-card partner"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="sponsor-logo">{sponsor.name}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        {mediaPartners.length > 0 && (
          <div className="sponsor-category">
            <h3 className="sponsor-category-title">Media Partners</h3>
            <div className="sponsor-grid">
              {mediaPartners.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.url || "#"}
                  className="sponsor-card media"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="sponsor-logo">{sponsor.name}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="sponsor-cta">
          <p>Interested in becoming a sponsor?</p>
          <a href="mailto:sponsors@gdgc-mlrit.com" className="sponsor-contact-btn">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}

