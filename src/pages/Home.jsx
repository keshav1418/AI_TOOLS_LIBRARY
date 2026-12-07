import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

const tools = [
  {
    name: "ChatGPT",
    category: "AI assistant",
    desc: "A versatile assistant for writing, research, coding, and everyday tasks.",
    url: "https://chatgpt.com/",
  },
  {
    name: "Claude",
    category: "AI assistant",
    desc: "An AI assistant for writing, analysis, coding, and working with documents.",
    url: "https://claude.ai/",
  },
  {
    name: "Google Gemini",
    category: "AI assistant",
    desc: "Google's AI assistant for multimodal questions and creative work.",
    url: "https://gemini.google.com/",
  },
  {
    name: "Perplexity",
    category: "Research",
    desc: "AI-powered web research with linked sources.",
    url: "https://www.perplexity.ai/",
  },
  {
    name: "GitHub Copilot",
    category: "Development",
    desc: "Coding assistance integrated with developer tools.",
    url: "https://github.com/features/copilot",
  },
  {
    name: "Midjourney",
    category: "Image generation",
    desc: "An image-generation platform for visual concepts and artwork.",
    url: "https://www.midjourney.com/",
  },
  {
    name: "Canva Magic Studio",
    category: "Design",
    desc: "AI features for creating and editing visual content.",
    url: "https://www.canva.com/magic-studio/",
  },
  {
    name: "NotebookLM",
    category: "Research",
    desc: "A research assistant that works with your source documents.",
    url: "https://notebooklm.google.com/",
  },
  {
    name: "ElevenLabs",
    category: "Audio",
    desc: "AI voice tools for speech, narration, and audio production.",
    url: "https://elevenlabs.io/",
  },
  {
    name: "Runway",
    category: "Video",
    desc: "Creative AI tools for generating and editing video.",
    url: "https://runwayml.com/",
  },
];

const featuredTools = [
  {
    name: "Perplexity",
    category: "Research",
    url: "https://www.perplexity.ai/",
  },
  {
    name: "GitHub Copilot",
    category: "Development",
    url: "https://github.com/features/copilot",
  },
  {
    name: "Midjourney",
    category: "Creative",
    url: "https://www.midjourney.com/",
  },
];

const Home = () => {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="home-eyebrow">
            <span aria-hidden="true" />
            AI TOOLS, CURATED FOR YOU
          </p>
          <h1>
            Find the right AI tool for <span>what’s next.</span>
          </h1>
          <p className="home-hero__description">
            Explore useful tools, practical learning resources, and a community
            of people building with AI.
          </p>

          <div className="home-actions">
            <Link to="/resources" className="home-cta home-cta--explore">
              <span>Explore resources</span>
              <span
                className="home-cta-icon bi bi-journal-bookmark-fill"
                aria-hidden="true"
              />
            </Link>
            <Link to="/community" className="home-cta home-cta--community">
              <span>Join the community</span>
              <span
                className="home-cta-icon bi bi-people-fill"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="home-hero__note">
            <span aria-hidden="true">✦</span>
            A clear starting point for your AI journey
          </div>
        </div>

        <aside className="home-spotlight" aria-label="Featured AI tools">
          <div className="home-spotlight__glow" aria-hidden="true" />
          <div className="home-spotlight__header">
            <span className="home-spotlight__spark" aria-hidden="true">
              ✦
            </span>
            <span>YOUR AI TOOLKIT</span>
            <span className="home-spotlight__status">EXPLORE</span>
          </div>
          <h2>One idea. A world of tools.</h2>
          <p className="home-spotlight__description">
            Start with a tool that fits what you want to do.
          </p>
          <div className="home-spotlight__list">
            {featuredTools.map((tool, index) => (
              <a
                className="home-feature"
                href={tool.url}
                key={tool.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="home-feature__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="home-feature__text">
                  <strong>{tool.name}</strong>
                  <span>{tool.category}</span>
                </span>
                <span className="home-feature__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </aside>
      </section>

      <section className="home-tools" id="top-tools">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">THE SHORTLIST</p>
            <h2>Top 10 AI Tools in 2026</h2>
            <p>
              A curated selection across research, development, design, and
              creativity. Features and availability may change.
            </p>
          </div>
          <Link to="/categoriesbar" className="home-all-tools">
            Browse all categories <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-tools-grid">
          {tools.map((tool) => (
            <article className="home-tool-card" key={tool.name}>
              <div className="home-tool-card__topline">
                <span className="home-tool-card__category">{tool.category}</span>
                <span className="home-tool-card__spark" aria-hidden="true">
                  ✦
                </span>
              </div>
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
              <a
                className="home-tool-card__link"
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore tool <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
