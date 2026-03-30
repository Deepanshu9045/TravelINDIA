import { NavLink } from "react-router-dom";
import { destinations } from "../data/destinations";

export function DestinationPage({ destination }) {
  return (
    <article className="destination-page">
      <section className="destination-hero card">
        <div>
          <p className="eyebrow">{destination.welcomeLabel}</p>
          <h1>{destination.title}</h1>
          <p className="lead">{destination.intro}</p>
        </div>
        <img
          src={destination.heroImage.src}
          alt={destination.heroImage.alt}
          className="destination-hero-image"
        />
      </section>

      <section className="destination-content-grid">
        <div className="card content-card">
          <h2>Why visit {destination.name}?</h2>
          {destination.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="card content-card">
          <h2>Highlights</h2>
          <ul className="highlights-list">
            {destination.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="destination-gallery">
        {destination.gallery.map((image) => (
          <figure key={image.src} className="card gallery-card">
            <img src={image.src} alt={image.alt} />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="card content-card">
        <h2>Tourism snapshot</h2>
        {destination.tourism.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="card footer-nav-card">
        <p className="eyebrow">Keep exploring</p>
        <div className="footer-nav-links">
          <NavLink to="/" className="footer-link">
            Home
          </NavLink>
          {destinations.map((item) => (
            <NavLink key={item.slug} to={`/${item.slug}`} className="footer-link">
              {item.shortName}
            </NavLink>
          ))}
        </div>
      </section>
    </article>
  );
}