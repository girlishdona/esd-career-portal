import { useEffect, useState } from "react";
import {
  careerItems,
  quizQuestions,
  govtSchemes,
  pillars,
  teamMembers,
  references,
} from "./data";
import "./App.css";

const filters = ["All", "Key Sector", "Emerging Trend"];
const FEEDBACK_KEY = "esd_portal_feedback_v1";
const THEME_KEY = "esd_portal_theme_v1";

const stripLabels = [
  "Skill India",
  "Make in India",
  "NSDC",
  "WEF Jobs",
  "Digital India",
];

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function loadFeedback() {
  try {
    const raw = localStorage.getItem(FEEDBACK_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function CategoryIcon({ code }) {
  switch (code) {
    case "HC":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          <rect x="3" y="3" width="18" height="18" rx="4" />
        </svg>
      );
    case "ED":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M2 10l10-5 10 5-10 5-10-5z" strokeLinejoin="round" />
          <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </svg>
      );
    case "MF":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M3 20V10l6 4v-4l6 4V6h6v14H3z" strokeLinejoin="round" />
        </svg>
      );
    case "DS":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M4 19h16M7 16v-5M12 16V7M17 16v-3" strokeLinecap="round" />
        </svg>
      );
    case "AI":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="3" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1z" strokeLinejoin="round" />
          <path d="M16.5 8.5a5 5 0 010 7" strokeLinecap="round" />
        </svg>
      );
  }
}

function HeroIllustration() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg className="geo-lines" viewBox="0 0 420 420" fill="none">
        <polygon points="90,45 365,20 390,260 115,285" stroke="#D6DDEB" strokeWidth="2" />
        <polygon points="45,155 315,130 340,375 70,400" stroke="#D6DDEB" strokeWidth="2" />
      </svg>
      <img className="person-photo" src="/hero-man.png" alt="Career guide pointing toward career search" />
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "dark";
    } catch {
      return false;
    }
  });
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCareer, setActiveCareer] = useState(null);
  const [openScheme, setOpenScheme] = useState("skill-india");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [senderName, setSenderName] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackList, setFeedbackList] = useState(loadFeedback);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbackList));
    } catch {
      // Ignore storage errors
    }
  }, [feedbackList]);

  useEffect(() => {
    if (!activeCareer) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setActiveCareer(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCareer]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleCareers = careerItems.filter((item) => {
    const matchesFilter =
      selectedFilter === "All" || item.type === selectedFilter;
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.type.toLowerCase().includes(normalizedQuery) ||
      item.detail.toLowerCase().includes(normalizedQuery) ||
      item.roles.some((r) => r.toLowerCase().includes(normalizedQuery));
    return matchesFilter && matchesQuery;
  });

  const latestRoles = careerItems.flatMap((sector) =>
    sector.roles.slice(0, 1).map((roleTitle) => ({
      roleTitle,
      sector,
    }))
  );

  const answeredCount = Object.keys(quizAnswers).length;
  const quizComplete = answeredCount === quizQuestions.length;
  const emergingScore = Object.values(quizAnswers).filter(
    (v) => v === "Emerging Trend"
  ).length;
  const recommendedTrack =
    emergingScore >= 2 ? "Emerging Trend" : "Key Sector";
  const recommendedItems = careerItems.filter(
    (item) => item.type === recommendedTrack
  );

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const message = feedbackText.trim();
    if (!message) return;
    const author = senderName.trim() || "Anonymous";
    setFeedbackList((prev) => [
      { id: Date.now(), author, message },
      ...prev,
    ]);
    setSenderName("");
    setFeedbackText("");
  }

  return (
    <div className={darkMode ? "page dark" : "page"}>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-group">
            <a href="#top" className="brand">
              <span className="brand-dot" aria-hidden="true">E</span>
              <span>ESD Portal</span>
            </a>
            <nav className="top-nav">
              <a href="#careers">Explore Careers</a>
              <a href="#featured">Featured Roles</a>
              <a href="#quiz">Skill Quiz</a>
              <a href="#team">Team</a>
            </nav>
          </div>
          <div className="top-actions">
            <button
              type="button"
              className="login-link"
              onClick={() => setDarkMode((prev) => !prev)}
            >
              {darkMode ? "Light" : "Dark"}
            </button>
            <span className="nav-divider" aria-hidden="true" />
            <a href="#feedback" className="primary-cta">
              Feedback
            </a>
          </div>
        </div>
      </header>

      <section id="top" className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              Discover
              <br />
              more than
              <br />
              <span className="accent-text">Diverse Careers</span>
            </h1>
            <svg
              className="brush-line"
              viewBox="0 0 340 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 15C96 5 224 4 334 12"
                stroke="#26A4FF"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M16 21C112 13 218 12 310 18"
                stroke="#26A4FF"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
            <p className="subtitle">
              ESD (Skill Development, Employment, and Empowerment) — Techno
              India University, West Bengal guide to India&apos;s key sectors
              and emerging careers.
            </p>
            <div className="hero-search">
              <input
                type="search"
                className="hero-input"
                placeholder="Sector title or keyword"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Sector title or keyword"
              />
              <select
                className="hero-select"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                aria-label="Select track"
              >
                {filters.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </select>
              <a href="#careers" className="hero-submit">
                Search my career
              </a>
            </div>
            <p className="popular-line">
              Popular : Healthcare, Education, Data Science, AI, Marketing
            </p>
          </div>
          <HeroIllustration />
        </div>
      </section>

      <section className="partners-band">
        <div className="container partners-inner">
          <p className="partners-label">Key initiatives &amp; data sources</p>
          <div className="partners-row">
            {stripLabels.map((label) => (
              <span key={label} className="partner-word">
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="container">
        <section id="careers" className="section">
          <div className="section-head">
            <h2>
              Explore by <span className="accent-text">category</span>
            </h2>
            <button
              type="button"
              className="show-all-link"
              onClick={() => {
                setSelectedFilter("All");
                setSearchQuery("");
              }}
            >
              Show all fields →
            </button>
          </div>
          {visibleCareers.length === 0 ? (
            <p className="empty-state">No matching sectors or trends found.</p>
          ) : (
            <div className="cat-grid">
              {visibleCareers.map((item) => {
                const featured = item.name === "Marketing";
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={featured ? "cat-card featured" : "cat-card"}
                    onClick={() => setActiveCareer(item)}
                  >
                    <span className="cat-icon">
                      <CategoryIcon code={item.code} />
                    </span>
                    <h3>{item.name}</h3>
                    <span className="cat-meta">
                      {item.roles.length} sample roles →
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section id="quiz" className="section">
          <div className="cta-banner">
            <div>
              <h2>
                Find your right
                <br />
                career track today
              </h2>
              <p>Answer 3 quick questions to match a sector to your goals.</p>
              {answeredCount > 0 && (
                <button
                  type="button"
                  className="banner-white-btn"
                  onClick={() => setQuizAnswers({})}
                >
                  Reset Quiz
                </button>
              )}
            </div>
          </div>

          <div className="quiz-grid">
            {quizQuestions.map((q, index) => (
              <article key={q.id} className="card">
                <span className="tag">Question {index + 1}</span>
                <h3>{q.question}</h3>
                <div className="quiz-options">
                  {q.options.map((opt) => {
                    const selected = quizAnswers[q.id] === opt.track;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        className={selected ? "quiz-opt selected" : "quiz-opt"}
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt.track,
                          }))
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          {quizComplete && (
            <div className="quiz-result">
              <span className="tag">Suggested Track: {recommendedTrack}</span>
              <h3>
                Start with {recommendedItems.map((i) => i.name).join(", ")}
              </h3>
              <p>
                Click any category card above to view roles, skills, and entry
                paths.
              </p>
            </div>
          )}
        </section>

        <section id="featured" className="section">
          <h2>
            Featured <span className="accent-text">fields</span>
          </h2>
          <div className="featured-grid">
            {careerItems.slice(0, 4).map((item) => (
              <button
                key={item.name}
                type="button"
                className="featured-card"
                onClick={() => setActiveCareer(item)}
              >
                <div className="featured-top">
                  <span className="mini-icon">
                    <CategoryIcon code={item.code} />
                  </span>
                  <span className="outline-pill">{item.type}</span>
                </div>
                <h3>{item.roles[0]}</h3>
                <p className="featured-sub">{item.name} · India</p>
                <p className="featured-desc">{item.detail}</p>
                <div className="chip-row">
                  {item.skills.slice(0, 2).map((skill) => (
                    <span key={skill} className="soft-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section latest-band">
          <h2>
            Latest <span className="accent-text">roles open</span>
          </h2>
          <div className="latest-grid">
            {latestRoles.map(({ roleTitle, sector }) => (
              <button
                key={roleTitle}
                type="button"
                className="latest-row"
                onClick={() => setActiveCareer(sector)}
              >
                <span className="mini-icon">
                  <CategoryIcon code={sector.code} />
                </span>
                <div>
                  <h3>{roleTitle}</h3>
                  <p>{sector.name} · India</p>
                  <div className="chip-row">
                    <span className="mint-pill">{sector.type}</span>
                    <span className="amber-pill">{sector.skills[0]}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="schemes" className="section">
          <h2>
            Government <span className="accent-text">initiatives</span>
          </h2>
          <div className="accordion-list">
            {govtSchemes.map((scheme) => {
              const isOpen = openScheme === scheme.id;
              return (
                <div key={scheme.id} className="card accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenScheme((prev) =>
                        prev === scheme.id ? "" : scheme.id
                      )
                    }
                  >
                    <div>
                      <span className="tag">{scheme.tag}</span>
                      <h3>{scheme.name}</h3>
                    </div>
                    <span className="accordion-sign">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="accordion-body">
                      <p>{scheme.summary}</p>
                      <p>{scheme.howToExplore}</p>
                      <a href={scheme.url} target="_blank" rel="noreferrer">
                        Open official reference →
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section id="insights" className="section">
          <h2>
            Education, startups &amp;{" "}
            <span className="accent-text">outlook</span>
          </h2>
          <div className="quiz-grid">
            {pillars.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="team" className="section">
          <h2>
            Meet our <span className="accent-text">team</span>
          </h2>
          <div className="cat-grid">
            {teamMembers.map((member) => (
              <article key={member.id} className="card team-card">
                <div className="avatar">{getInitials(member.name)}</div>
                <h3>{member.name}</h3>
                <p className="meta">ID: {member.id}</p>
                {member.course && <p className="meta">Course: {member.course}</p>}
                {member.role && <p className="meta">Role: {member.role}</p>}
              </article>
            ))}
          </div>
        </section>

        <section id="references" className="section">
          <h2>References</h2>
          <ul className="ref-list">
            {references.map((ref) => (
              <li key={ref.url}>
                <a href={ref.url} target="_blank" rel="noreferrer">
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="feedback" className="section">
          <h2>
            Share <span className="accent-text">feedback</span>
          </h2>
          <form className="card feedback-form" onSubmit={handleFeedbackSubmit}>
            <input
              type="text"
              className="field"
              placeholder="Your name (optional)"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
            <textarea
              className="field textarea"
              rows="3"
              placeholder="Write your feedback or question about this project..."
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              required
            />
            <button type="submit" className="primary-cta submit-btn">
              Submit Feedback
            </button>
          </form>
          {feedbackList.length > 0 && (
            <div className="feedback-list">
              {feedbackList.map((entry) => (
                <article key={entry.id} className="card">
                  <h3>{entry.author}</h3>
                  <p>{entry.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>
          In conclusion, understanding historical contexts, emerging trends, and
          market challenges helps individuals make informed career choices.
        </p>
      </footer>

      {activeCareer && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveCareer(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="tag">{activeCareer.type}</span>
                <h2 id="modal-title">{activeCareer.name}</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setActiveCareer(null)}
              >
                ×
              </button>
            </div>
            <p className="modal-desc">{activeCareer.detail}</p>
            <div className="modal-block">
              <h4>Typical roles</h4>
              <ul>
                {activeCareer.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
            <div className="modal-block">
              <h4>Key skills</h4>
              <div className="chip-row">
                {activeCareer.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="modal-block">
              <h4>Entry path</h4>
              <p>{activeCareer.entryPath}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
