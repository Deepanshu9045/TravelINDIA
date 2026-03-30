import { NavLink, Route, Routes } from "react-router-dom";
import { destinations, homeContent } from "./data/destinations";
import { DestinationPage } from "./components/DestinationPage";

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero card">
        <div className="hero-copy">
          <p className="eyebrow">TravelINDIA</p>
          <h1>{homeContent.title}</h1>
          <p className="lead">{homeContent.description}</p>
          <p>{homeContent.secondaryDescription}</p>
          <div className="hero-actions">
            <NavLink to={`/${destinations[0].slug}`} className="button button-primary">
              Start exploring
            </NavLink>
            <a href="#journeys" className="button button-secondary">
              View destinations
            </a>
          </div>
        </div>
        <div className="hero-visuals">
          <img
            src={homeContent.heroImages[0].src}
            alt={homeContent.heroImages[0].alt}
            className="hero-image hero-image-primary"
          />
          <img
            src={homeContent.heroImages[1].src}
            alt={homeContent.heroImages[1].alt}
            className="hero-image hero-image-secondary"
          />
        </div>
      </section>

      <section className="journey-strip">
        <div className="journey-card card">
          <p className="eyebrow">Mountain Journeys</p>
          <h3>Himalayan air, temple trails, and alpine towns</h3>
          <p>Himachal and Jammu & Kashmir bring the colder, quieter, cinematic side of the country.</p>
        </div>
        <div className="journey-card card">
          <p className="eyebrow">Royal Heritage</p>
          <h3>Palaces, markets, and food with deep local identity</h3>
          <p>Rajasthan, Delhi, and Madhya Pradesh highlight India’s historical scale and texture.</p>
        </div>
        <div className="journey-card card">
          <p className="eyebrow">City Energy</p>
          <h3>Fast-moving neighborhoods, nightlife, and urban contrast</h3>
          <p>Mumbai and Delhi anchor the collection with nonstop city rhythm and layered culture.</p>
        </div>
      </section>

      <section className="destinations-section" id="journeys">
        <div className="section-heading">
          <p className="eyebrow">Explore More</p>
          <h2>Popular tourist destinations</h2>
          <p>Choose a place to discover highlights, travel themes, and visual inspiration.</p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <NavLink key={destination.slug} to={destination.slug} className="destination-card card">
              <img src={destination.heroImage.src} alt={destination.heroImage.alt} />
              <div>
                <h3>{destination.name}</h3>
                <p>{destination.tagline}</p>
              </div>
            </NavLink>
          ))}
        </div>
      </section>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="card not-found-card">
      <p className="eyebrow">Route not found</p>
      <h1>Let&apos;s get you back on the map.</h1>
      <p>The page you tried to open does not exist in this React version of TravelIndia.</p>
      <NavLink to="/" className="button button-primary">
        Return home
      </NavLink>
    </section>
  );
}

function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand-mark">
          Travel<span>INDIA</span>.com
        </NavLink>
        <nav className="site-nav" aria-label="Destination navigation">
          {destinations.map((destination) => (
            <NavLink
              key={destination.slug}
              to={destination.slug}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {destination.shortName}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-frame">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {destinations.map((destination) => (
            <Route
              key={destination.slug}
              path={`/${destination.slug}`}
              element={<DestinationPage destination={destination} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default AppLayout;
