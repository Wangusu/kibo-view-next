"use client";

import { useState } from "react";

const experiences = [
  {
    title: "Day Trips",
    description: "Discover the beauty beyond the ordinary.",
    image: "/daytrips.jpg",
    alt: "Sunset over the sea and distant islands, seen from a car window on a winding coastal road",
    href: "#day-trips",
  },
  {
    title: "Weddings",
    description: "Celebrate your moments in a remarkable setting.",
    image: "/weddings.jpg",
    alt: "Wedding rings on a leather-bound book beside white roses, with a couple holding hands in a garden behind",
    href: "#weddings",
  },
  {
    title: "Stay",
    description: "Slow down, settle in and feel at home.",
    image: "/stay.jpg",
    alt: "Olive-green glamping tent among pine trees, with a camp table, kettle and folding chairs outside",
    href: "#stay",
  },
  {
    title: "Dining",
    description: "Make every meal part of the experience.",
    image: "/dining.jpg",
    alt: "Shaded outdoor lounge under tropical trees with pallet sofas, a hammock and a bar",
    href: "#dining",
  },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`icon-svg arrow-icon arrow-${direction}`}
      fill="none"
    >
      <path d="M4.5 12h14M12.5 5.5 19 12l-6.5 6.5" />
    </svg>
  );
}


function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-svg" fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.7" cy="6.7" r=".8" className="social-dot" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-svg" fill="currentColor">
      <path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.8v8h3.4Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-svg" fill="currentColor">
      <path d="M21 6.1a7.4 7.4 0 0 1-2.1.6 3.7 3.7 0 0 0 1.6-2 7.3 7.3 0 0 1-2.3.9 3.7 3.7 0 0 0-6.4 2.5c0 .3 0 .6.1.8a10.5 10.5 0 0 1-7.6-3.9 3.7 3.7 0 0 0 1.1 4.9 3.7 3.7 0 0 1-1.7-.5v.1c0 1.8 1.3 3.3 3 3.6a3.8 3.8 0 0 1-1.7.1 3.7 3.7 0 0 0 3.5 2.6A7.4 7.4 0 0 1 3 17.3a10.4 10.4 0 0 0 5.7 1.7c6.8 0 10.5-5.7 10.5-10.5v-.5A7.5 7.5 0 0 0 21 6.1Z" />
    </svg>
  );
}

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [experiencesOpen, setExperiencesOpen] = useState(false);

  const visibleExperiences = [
    {
      experience: experiences[(activeIndex - 1 + experiences.length) % experiences.length],
      position: "prev",
    },
    { experience: experiences[activeIndex], position: "active" },
    {
      experience: experiences[(activeIndex + 1) % experiences.length],
      position: "next",
    },
  ];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + experiences.length) % experiences.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % experiences.length);
  };

  return (
    <div className="hero-shell">
      <div className="hero-shade" />

      <section className="hero-frame" aria-label="Kibo View introduction">
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Kibo View home">
            <span className="brand-mark">
              <img
                src="/logo.png"
                alt=""
                onLoad={(event) => {
                  const fallback = event.currentTarget.nextElementSibling;
                  if (fallback) fallback.style.display = "none";
                }}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span className="brand-fallback">K</span>
            </span>
            <span className="brand-name">KIBO VIEW</span>
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Home</a>
            <div className={`nav-dropdown ${experiencesOpen ? "dropdown-open" : ""}`}>
              <button
                className="nav-dropdown-trigger"
                type="button"
                aria-expanded={experiencesOpen}
                onClick={() => setExperiencesOpen((open) => !open)}
              >
                Experiences <span className="dropdown-chevron">⌄</span>
              </button>
              <div className="dropdown-menu">
                <a href="#day-trips" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Day Trips</a>
                <a href="#weddings" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Weddings</a>
                <a href="#stay" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Stay</a>
                <a href="#dining" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Dining</a>
              </div>
            </div>
            <a href="#contact" onClick={() => { setMenuOpen(false); setExperiencesOpen(false); }}>Contact</a>
          </nav>

          <div className="header-actions">
            <a className="header-book-link" href="#contact">Book a stay <span>↗</span></a>
          </div>
        </header>

        <div className="hero-content" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> YOUR NEXT ESCAPE STARTS HERE</p>
            <h1><span>Experience Life</span><em>Around Kilimanjaro</em></h1>
            <p className="hero-description">
              A working farm lodge where guests stay in glamping tents, enjoy food from the garden, and discover the rhythms of countryside life around Kilimanjaro.
            </p>
            <a className="text-link" href="#experiences">
              Explore Kibo View <ArrowIcon />
            </a>
          </div>

          <div className="experience-showcase" id="experiences">
            <div className="carousel-controls">
              <button type="button" className="carousel-arrow" onClick={showPrevious} aria-label="Previous experiences">
                <ArrowIcon direction="left" />
              </button>
              <div className="experience-cards" aria-live="polite" aria-label="Featured experiences">
                {visibleExperiences.map(({ experience, position }) => (
                  <a
                    className={`experience-card card-${position}`}
                    href={experience.href}
                    key={experience.title}
                    aria-label={`${experience.title} experience`}
                    aria-hidden={position !== "active"}
                    tabIndex={position === "active" ? 0 : -1}
                  >
                    <img src={experience.image} alt={experience.alt} />
                    <span className="card-caption">
                      <strong>{experience.title}</strong>
                      <small>Explore experience</small>
                    </span>
                  </a>
                ))}
              </div>
              <button type="button" className="carousel-arrow" onClick={showNext} aria-label="Next experiences">
                <ArrowIcon />
              </button>
            </div>
            <p className="carousel-counter">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span> / {String(experiences.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <footer className="frame-footer">
          <div className="social-links" aria-label="Social media">
            <a href="#facebook" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#instagram" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#twitter" aria-label="Twitter"><TwitterIcon /></a>
          </div>
           <a
          className="discover-button"
          href="https://wa.me/255717385304?text=Hello%20Kibo%20View%2C%20I%27d%20like%20to%20know%20more%20about%20your%20experiences."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
        >
          <span>Chat on WhatsApp</span>

          <svg
            className="icon-svg"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M20.2 11.5a8.2 8.2 0 0 1-12.5 7L3 20l1.5-4.5a8.2 8.2 0 1 1 15.7-4Z" />
            <path d="M8.5 8.2c.3-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.7c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.5-.1.5-.3 1.2-.8 1.5-.5.4-1.1.5-1.7.4-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.4-2.3-3.5-.2-.7 0-1.4.4-1.9Z" />
          </svg>
        </a>
        </footer>
      </section>

      <div className="page-note">KIBO VIEW <span>·</span> FIND YOUR MOMENT</div>
    </div>
  );
}
