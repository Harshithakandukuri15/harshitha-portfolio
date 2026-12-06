
import { useEffect, useState } from "react";
import "./App.css";

const LINKEDIN =
  "https://www.linkedin.com/in/kandukuri-harshitha-031a3b25a/";

const RESUME = "/Harshitha_Kandukuri_RESUME.pdf";

const FORMSPREE_ENDPOINT =
  "https://formspree.io/f/YOUR_FORM_ID";

const projects = [
  {
    number: "01",
    category: "COMPUTER VISION · HEALTHCARE",
    title: "AI-Based Clinical Pre-Diagnosis",
    description:
      "Exploring computer vision for tooth identification and pathology recognition from intraoral videos using a multi-stage AI pipeline.",
    overview:
      "An ongoing academic project at ESILV exploring how computer vision can assist in identifying teeth and recognizing potential dental pathologies from intraoral video.",
    problem:
      "Intraoral videos contain changing viewpoints, lighting conditions, movement, and partial views of teeth, making reliable tooth identification and pathology analysis challenging.",
    approach: [
      "Study existing research on tooth identification and dental pathology recognition.",
      "Explore video preprocessing and frame extraction.",
      "Investigate tooth localization, identification, and annotation workflows.",
      "Examine computer vision models and evaluation approaches for a multi-stage pipeline.",
    ],
    learning:
      "Developing an understanding of computer vision pipelines, dataset preparation, medical image analysis, and reliable evaluation.",
    tags: [
      "Python",
      "Computer Vision",
      "Deep Learning",
      "Video Processing",
    ],
    status: "Academic Project · Ongoing",
  },
  {
    number: "02",
    category: "GENERATIVE AI · INTELLIGENT SYSTEMS",
    title: "LLM Inference Optimization",
    description:
      "Investigating how batching and scheduling strategies affect large language model inference latency, throughput, and resource efficiency.",
    overview:
      "An academic exploration of techniques for making large language model inference more efficient through request batching and scheduling.",
    problem:
      "Serving multiple LLM requests efficiently requires balancing response latency, throughput, and limited GPU memory.",
    approach: [
      "Study LLM inference workflows and performance factors.",
      "Explore prefix-aware batching and shared prompt prefixes.",
      "Investigate local-search scheduling strategies using synthetic workloads.",
      "Compare latency, throughput, and memory-efficiency trade-offs.",
    ],
    learning:
      "Building knowledge of LLM serving, inference optimization, batching algorithms, scheduling, and performance evaluation.",
    tags: [
      "Python",
      "LLMs",
      "Optimization",
      "Scheduling",
    ],
    status: "Academic Project",
  },
];

const skills = [
  {
    title: "Programming & Data",
    description:
      "Building analytical workflows and transforming raw data into meaningful insights.",
    category: "DATA SYSTEMS",
    tags: ["Python", "SQL", "Pandas", "NumPy"],
  },
  {
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems through machine learning and applied AI.",
    category: "INTELLIGENT MODELS",
    tags: [
      "Machine Learning",
      "Computer Vision",
      "Scikit-learn",
      "LLMs",
    ],
  },
  {
    title: "Cloud & Data Engineering",
    description:
      "Working with data pipelines, validation, and cloud technologies.",
    category: "CLOUD INFRASTRUCTURE",
    tags: ["Google Cloud", "BigQuery", "ETL", "Git"],
  },
  {
    title: "Analytics & Visualization",
    description:
      "Communicating insights through analysis and interactive dashboards.",
    category: "VISUAL INTELLIGENCE",
    tags: ["Data Analysis", "Power BI", "Tableau"],
  },
];

function SectionTitle({
  number,
  eyebrow,
  title,
  highlight,
  subtitle,
}) {
  return (
    <div className="section-title reveal">
      <div className="section-kicker">
        <span>{number}</span>
        <span className="kicker-slash">/</span>
        {eyebrow}
      </div>

      <h2>
        {title}{" "}
        <span className="gradient-text">
          {highlight}
        </span>
      </h2>

      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Starfield() {
  const stars = Array.from({ length: 75 }, (_, i) => ({
    x: (i * 73.79 + 11) % 100,
    y: (i * 41.37 + 7) % 100,
    size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
    delay: (i % 11) * -0.5,
  }));

  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <div className="nebula nebula-three" />
      <div className="cosmic-wave cosmic-wave-one" />
      <div className="cosmic-wave cosmic-wave-two" />
    </div>
  );
}

function HeroOrb() {
  return (
    <div className="hero-visual">
      <div className="orb-scene">
        <div className="orb-glow" />
        <div className="orb-ring orb-ring-one" />
        <div className="orb-ring orb-ring-two" />
        <div className="orb-ring orb-ring-three" />
        <div className="hero-orb" />
        <div className="orb-spark orb-spark-one" />
        <div className="orb-spark orb-spark-two" />
      </div>

      <div className="floating-label floating-label-ai">
        <span className="floating-symbol">✳</span>
        <span>
          <strong>ARTIFICIAL INTELLIGENCE</strong>
          <small>Learning & reasoning</small>
        </span>
      </div>

      <div className="floating-label floating-label-data">
        <span className="floating-symbol">⌘</span>
        <span>
          <strong>DATA ENGINEERING</strong>
          <small>From data to insight</small>
        </span>
      </div>

      <div className="floating-label floating-label-cloud">
        <span className="floating-symbol">☁</span>
        <span>
          <strong>CLOUD & ANALYTICS</strong>
          <small>Scalable thinking</small>
        </span>
      </div>
    </div>
  );
}

function DentalArtwork() {
  return (
    <div className="project-art dental-art">
      <div className="dental-orbit dental-orbit-one" />
      <div className="dental-orbit dental-orbit-two" />

      <svg
        className="tooth-illustration"
        viewBox="0 0 220 260"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="toothGradient"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#aaf8ff" />
            <stop offset="100%" stopColor="#60cfff" />
          </linearGradient>
        </defs>

        <path
          d="M110 32 C65 1 17 30 26 91
             C33 136 59 171 70 217
             C77 250 98 243 103 211
             L110 171 L117 211
             C122 243 143 250 150 217
             C161 171 187 136 194 91
             C203 30 155 1 110 32 Z"
          fill="url(#toothGradient)"
          stroke="#c7ffff"
          strokeWidth="3"
        />

        <path
          d="M50 83 Q80 110 110 89 Q140 110 170 83"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          opacity=".6"
        />
      </svg>

      <div className="dental-scan-frame">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="dental-monitor">
        <small>◆ DENTAL IMAGING</small>

        <div className="monitor-teeth">
          ◖ ◖ ◖ ◖ ◖ ◖ ◖
        </div>

        <small>IMAGE ANALYSIS</small>

        <div className="monitor-bars">
          {Array.from({ length: 13 }, (_, i) => (
            <i
              key={i}
              style={{
                height: `${20 + ((i * 17) % 75)}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="art-category">
        VISUAL INTELLIGENCE
      </div>
    </div>
  );
}

function LLMArtwork() {
  return (
    <div className="project-art llm-art">
      <div className="llm-circuit llm-circuit-one" />
      <div className="llm-circuit llm-circuit-two" />

      <div className="llm-chip">
        <div className="llm-chip-top">LLM</div>
        <div className="llm-chip-bottom" />
      </div>

      <div className="llm-float llm-float-one">☷</div>
      <div className="llm-float llm-float-two">◇</div>
      <div className="llm-float llm-float-three">⌘</div>

      <div className="art-category">
        INTELLIGENT SYSTEMS
      </div>
    </div>
  );
}

function NeonSkillVisual({ type }) {
  if (type === 0) {
    return (
      <div className="nsv nsv-code">
        <div className="nsv-window">
          <div className="nsv-dots">
            <b />
            <b />
            <b />
          </div>

          <div className="nsv-code-line">
            <em>import</em>{" "}
            <strong>data</strong>{" "}
            <span>as insight</span>
          </div>

          <div className="nsv-code-line">
            <em>def</em>{" "}
            <strong>transform</strong>
            <span>(raw):</span>
          </div>

          <div className="nsv-code-line indent">
            <span>return</span>{" "}
            <strong>intelligence</strong>
          </div>

          <div className="nsv-code-line nsv-cursor">
            ▌
          </div>
        </div>

        <div className="nsv-orbit-label">
          {"{ }"}
        </div>
      </div>
    );
  }

  if (type === 1) {
    const nodes = [
      [56, 96],
      [118, 44],
      [179, 93],
      [240, 44],
      [302, 96],
      [240, 147],
      [118, 147],
    ];

    return (
      <div className="nsv nsv-ai">
        <svg viewBox="0 0 360 190" aria-hidden="true">
          <g
            className="nsv-edges"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          >
            <path
              d="M56 96L118 44 179 93 240 44
                 302 96 240 147 179 93 118 147
                 56 96M118 44L118 147M240 44L240 147
                 M56 96L179 93 302 96
                 M118 44L240 147M240 44L118 147"
            />
          </g>

          {nodes.map(([x, y], i) => (
            <circle
              className="nsv-node"
              key={i}
              cx={x}
              cy={y}
              r={i === 2 ? 13 : 7}
            />
          ))}

          <circle
            cx="179"
            cy="93"
            r="32"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 7"
            className="nsv-ai-ring"
          />
        </svg>

        <div className="nsv-ai-label">
          NEURAL NETWORK / ONLINE
        </div>
      </div>
    );
  }

  if (type === 2) {
    return (
      <div className="nsv nsv-cloud">
        <div className="nsv-cloud-icon">☁</div>
        <div className="nsv-cloud-line" />

        <div className="nsv-cloud-nodes">
          <span>DB</span>
          <span>ETL</span>
          <span>API</span>
        </div>

        <div className="nsv-cloud-caption">
          DATA FLOW ESTABLISHED
        </div>
      </div>
    );
  }

  return (
    <div className="nsv nsv-analytics">
      <div className="nsv-chart-grid" />

      <div className="nsv-chart-bars">
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} />
        ))}
      </div>

      <svg
        viewBox="0 0 330 155"
        preserveAspectRatio="none"
        className="nsv-chart-line"
        aria-hidden="true"
      >
        <polyline
          points="0,110 45,90 90,100 135,50
                  180,68 230,24 280,44 330,8"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="nsv-analytics-caption">
        INSIGHTS / LIVE
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>

        <div className="modal-eyebrow">
          PROJECT {project.number} / CASE STUDY
        </div>

        <h2>{project.title}</h2>

        <div className="modal-category">
          {project.category}
        </div>

        <div className="modal-divider" />

        <div className="modal-section">
          <h3>◇ Project Overview</h3>
          <p>{project.overview}</p>
        </div>

        <div className="modal-section">
          <h3>◇ Problem Statement</h3>
          <p>{project.problem}</p>
        </div>

        <div className="modal-section">
          <h3>◇ Technical Approach</h3>
          <ol>
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="modal-section">
          <h3>◇ Technologies & Concepts</h3>

          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <h3>◇ Key Learning</h3>
          <p>{project.learning}</p>
        </div>

        <div className="modal-status">
          <small>PROJECT STATUS</small>
          <p>● {project.status}</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   CONTACT FORM WITH FORMSPREE
========================================= */

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status === "success" || status === "error") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "sending") return;

    if (
      FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")
    ) {
      setErrorMessage(
        "Please configure your Formspree endpoint first."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(
        FORMSPREE_ENDPOINT,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            subject: form.subject,
            message: form.message,
          }),
        }
      );

      if (!response.ok) {
        const result = await response
          .json()
          .catch(() => null);

        const message =
          result?.errors
            ?.map((error) => error.message)
            .join(", ") ||
          "Your message could not be sent. Please try again.";

        throw new Error(message);
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  };

  return (
    <div className="contact-form-panel">
      <div className="contact-form-top">
        <span className="contact-form-symbol">
          ✉
        </span>

        <div>
          <span className="contact-form-eyebrow">
            DIRECT CONNECTION
          </span>

          <h3>Send me a message</h3>
        </div>

        <span className="contact-form-indicator">
          <i />
          OPEN
        </span>
      </div>

      <p className="contact-form-intro">
        Have an internship opportunity, a collaboration
        idea, or a question? Fill out the form and
        I'll be happy to hear from you.
      </p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-name">
              Full name *
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your full name"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">
              Email address *
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              maxLength={254}
              required
            />
          </div>
        </div>

        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-phone">
              Phone number{" "}
              <span>(optional)</span>
            </label>

            <input
              id="contact-phone"
              type="tel"
              name="phone"
              placeholder="+33 6 XX XX XX XX"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              maxLength={40}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">
              Subject *
            </label>

            <select
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
            >
              <option value="">
                Select a subject
              </option>

              <option value="Internship Opportunity">
                Internship Opportunity
              </option>

              <option value="Job Opportunity">
                Job Opportunity
              </option>

              <option value="Project Collaboration">
                Project Collaboration
              </option>

              <option value="General Inquiry">
                General Inquiry
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-message">
            Your message *
          </label>

          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your opportunity, project, or question..."
            rows={6}
            value={form.message}
            onChange={handleChange}
            maxLength={5000}
            required
          />
        </div>

        <div className="contact-form-footer">
          <p>
            Your details will be shared with Formspree
            to deliver your message and used to
            respond to your inquiry.
          </p>

          <button
            className="contact-submit-button"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending"
              ? "Sending..."
              : "Send Message ↗"}
          </button>
        </div>

        {status === "success" && (
          <p
            className="contact-feedback contact-feedback-success"
            role="status"
          >
            ✓ Your message has been submitted
            successfully! Thank you for reaching out.
          </p>
        )}

        {status === "error" && (
          <p
            className="contact-feedback contact-feedback-error"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </form>
    </div>
  );
}

/* =========================================
   MAIN PORTFOLIO
========================================= */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [
    selectedProject,
    setSelectedProject,
  ] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <Starfield />

      <header className="navbar">
        <a
          className="nav-logo"
          href="#home"
          onClick={closeMenu}
        >
          HK<span>.</span>
        </a>

        <nav
          className={
            menuOpen
              ? "nav-links open"
              : "nav-links"
          }
        >
          {[
            ["About", "#about"],
            ["Projects", "#projects"],
            ["Skills", "#skills"],
            ["Journey", "#journey"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </header>

      <main>
        {/* ================= HERO ================= */}

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              AVAILABLE FOR 6-MONTH INTERNSHIP · FEB 2027
            </div>

            <div className="hero-eyebrow">
              WELCOME TO MY DIGITAL UNIVERSE ✦
            </div>

            <h1 className="hero-heading">
              Hi, I'm
              <br />
              <span className="gradient-text">
                Harshitha.
              </span>
            </h1>

            <h2 className="hero-tagline">
              Turning Data into
              <br />
              <span className="gradient-text">
                Intelligence.
              </span>
            </h2>

            <p className="hero-description">
              Master's student in Data Engineering and
              Artificial Intelligence at ESILV, Paris,
              with practical experience in Python,
              SQL, data analysis, and AI projects.
              Currently seeking a six-month internship
              in AI, Machine Learning, or Data Engineering
              starting February 2027.
            </p>

            <div className="hero-actions">
              <a
                className="primary-button"
                href="#projects"
              >
                Explore my work ↗
              </a>

              <a
                className="outline-button"
                href="#contact"
              >
                Let's connect ↗
              </a>

              <a
                className="text-button"
                href={RESUME}
                download
              >
                Download CV ↓
              </a>
            </div>
          </div>

          <HeroOrb />
        </section>

        {/* ================= ABOUT ================= */}

        <section
          className="section about-section"
          id="about"
        >
          <SectionTitle
            number="01"
            eyebrow="ABOUT ME"
            title="Curiosity meets"
            highlight="intelligence."
          />

          <div className="about-layout reveal">
            <figure className="neon-about-photo">
              <div className="neon-about-photo-frame">
                <img
                  src="/harshitha-profile.jpg.jpeg"
                  alt="Harshitha Kandukuri portrait"
                />
              </div>

              <figcaption>
                <strong>
                  HARSHITHA KANDUKURI
                </strong>

                <span>
                  DATA ENGINEERING · ARTIFICIAL INTELLIGENCE
                </span>
              </figcaption>
            </figure>

            <div className="about-copy">
              <p className="about-lead">
                I'm Harshitha, a Master's student
                in Data Engineering and Artificial
                Intelligence at ESILV in Paris.
              </p>

              <p>
                I enjoy discovering how data,
                engineering, and AI can come together
                to solve meaningful problems.
                My experience as a Data Analyst Intern
                strengthened my skills in Python,
                SQL, data processing, and visualization.
              </p>

              <p>
                I'm particularly interested in
                machine learning, computer vision,
                efficient AI systems, and building
                reliable data pipelines.
              </p>
            </div>

            <div className="about-feature">
              <div className="about-feature-icon">
                ✳
              </div>

              <h3>Driven by curiosity.</h3>

              <p>
                Exploring the intersection of
                intelligent systems, data engineering,
                and emerging technologies through
                hands-on academic and professional work.
              </p>

              <small>
                ALWAYS LEARNING · ALWAYS BUILDING
              </small>
            </div>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}

        <section
          className="section projects-section"
          id="projects"
        >
          <SectionTitle
            number="02"
            eyebrow="SELECTED PROJECTS"
            title="Ideas made"
            highlight="tangible."
            subtitle="A closer look at the questions, systems, and technologies I'm exploring."
          />

          <div className="projects-grid">
            {projects.map((project, i) => (
              <article
                className="project-card reveal"
                key={project.number}
              >
                <div className="project-art-wrapper">
                  {i === 0 ? (
                    <DentalArtwork />
                  ) : (
                    <LLMArtwork />
                  )}

                  <span className="project-number">
                    {project.number} / 02
                  </span>
                </div>

                <div className="project-content">
                  <div className="project-category">
                    {project.category}
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags
                      .slice(0, 3)
                      .map((tag) => (
                        <span key={tag}>
                          {tag}
                        </span>
                      ))}
                  </div>

                  <button
                    className="project-link"
                    onClick={() =>
                      setSelectedProject(project)
                    }
                  >
                    Explore project ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= SKILLS ================= */}

        <section
          className="section skills-section"
          id="skills"
        >
          <SectionTitle
            number="03"
            eyebrow="MY TOOLKIT"
            title="Skills that"
            highlight="connect."
            subtitle="Technologies and concepts I use and continue to develop."
          />

          <div className="neon-command-grid">
            {skills.map((skill, i) => (
              <article
                className={`neon-command-card neon-command-card--${i + 1} reveal`}
                key={skill.title}
              >
                <div className="neon-command-header">
                  <span className="neon-command-index">
                    SYS / 0{i + 1}
                  </span>

                  <span className="neon-command-live">
                    <i />
                    ACTIVE MODULE
                  </span>
                </div>

                <div
                  className="neon-command-art"
                  aria-hidden="true"
                >
                  <NeonSkillVisual type={i} />
                </div>

                <div className="neon-command-content">
                  <span className="neon-command-category">
                    {skill.category}
                  </span>

                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>

                  <div className="neon-command-tags">
                    {skill.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="neon-command-bottom">
                  <span>TECHNOLOGY STACK</span>
                  <span>✦</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= JOURNEY ================= */}

        <section
          className="section journey-section"
          id="journey"
        >
          <SectionTitle
            number="04"
            eyebrow="MY JOURNEY"
            title="The path"
            highlight="so far."
            subtitle="The education, experience, and opportunities shaping my career."
          />

          <div className="journey-grid">
            <article className="journey-card reveal">
              <h3>◇ Education</h3>

              <div className="timeline-item">
                <small>
                  2025 – 2027 · PARIS, FRANCE
                </small>

                <h4>
                  Master's in Data Engineering
                  & Artificial Intelligence
                </h4>

                <p>
                  ESILV — École Supérieure
                  d'Ingénieurs Léonard de Vinci
                </p>
              </div>

              <div className="timeline-item">
                <small>
                  2020 – 2024
                </small>

                <h4>
                  Bachelor's in Information Technology
                </h4>

                <p>
                  Keshav Memorial Institute
                  of Technology (KMIT)
                </p>
              </div>

              {/* Illustrated education artwork — added without changing the timeline */}
              <div className="education-artwork">
                <img
                  src="/education-ai-workspace.png"
                  alt="Futuristic laptop with an AI visualization, data dashboards, books and graduation cap"
                  loading="lazy"
                />
                <p className="education-artwork-caption">From Learning to Real-World Impact</p>
              </div>
            </article>

            <article className="journey-card reveal">
              <h3>✳ Professional Experience</h3>

              <div className="timeline-item">
                <small>MAY 2026 – AUGUST 2026</small>
                <h4>Data Analyst Intern</h4>
                <p>Ojus Consulting</p>
                <p>
                  Cleaned, standardized, and validated data from multiple sources
                  using Python and SQL. Performed exploratory analysis and
                  developed Power BI and Tableau dashboards for reporting.
                </p>
              </div>

              <div className="timeline-item">
                <small>DECEMBER 2024 – MAY 2025 · REMOTE</small>
                <h4>Subject Matter Expert</h4>
                <p>GoAskNow Technology Private Limited</p>
                <p>
                  Solved mathematics and occasional computer science questions,
                  applying analytical reasoning and explaining technical and
                  programming concepts clearly.
                </p>
              </div>

              <div className="timeline-item">
                <small>SEPTEMBER 2024 – NOVEMBER 2024 · REMOTE</small>
                <h4>Freelance Quality Analyst</h4>
                <p>TELUS International</p>
                <p>
                  Evaluated information against quality guidelines, checked
                  accuracy and consistency, and applied analytical judgment
                  to identify errors and improve evaluation quality.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section
          className="section contact-section"
          id="contact"
        >
          <div className="contact-content reveal">
            <div className="section-kicker">
              <span>05</span>
              <span className="kicker-slash">/</span>
              LET'S CONNECT
            </div>

            <h2>
              Have an idea?
              <br />
              <span className="gradient-text">
                Let's make it real.
              </span>
            </h2>

            <p>
              I'm open to six-month internship
              opportunities starting February 2027
              in AI, Machine Learning, and
              Data Engineering. Have an opportunity
              or project in mind? I'd love to
              hear from you.
            </p>

            <div className="contact-actions">
              <a
                className="outline-button"
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn ↗
              </a>

              <a
                className="outline-button"
                href={RESUME}
                download
              >
                Download CV ↓
              </a>
            </div>
          </div>

          <ContactForm />
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <a
          href="#home"
          className="footer-logo"
        >
          HK<span>.</span>
        </a>

        <p>
          Designed & built with curiosity.
        </p>

        <span>
          © {new Date().getFullYear()} Harshitha Kandukuri
        </span>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
