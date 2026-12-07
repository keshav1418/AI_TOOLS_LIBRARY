import React from "react";
import { Link } from "react-router-dom";
import "./directory-pages.css";

const communities = [
  {
    title: "OpenAI Developer Forum",
    description:
      "Ask questions, discuss APIs, and share projects with developers using OpenAI tools.",
    url: "https://community.openai.com/",
  },
  {
    title: "Hugging Face Discussions",
    description:
      "Connect with people working on open models, datasets, and machine learning demos.",
    url: "https://huggingface.co/discussions",
  },
  {
    title: "Kaggle Discussions",
    description:
      "Take part in data science discussions, competitions, and community projects.",
    url: "https://www.kaggle.com/discussions",
  },
  {
    title: "fast.ai Forums",
    description:
      "Get help and exchange ideas with learners and practitioners in the fast.ai community.",
    url: "https://forums.fast.ai/",
  },
];

function Community() {
  return (
    <main className="directory-page">
      <header className="directory-hero">
        <p className="directory-eyebrow">AI-ZONE COMMUNITY</p>
        <h1>Join the AI Community</h1>
        <p>
          Meet learners, researchers, and builders. Choose a community to ask
          questions, share projects, and learn together.
        </p>
      </header>

      <section className="directory-grid" aria-label="AI communities">
        {communities.map((community) => (
          <article className="directory-card" key={community.title}>
            <p className="directory-category">COMMUNITY</p>
            <h2>{community.title}</h2>
            <p>{community.description}</p>
            <a
              href={community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="directory-link"
            >
              Visit community <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </section>

      <aside className="directory-cta">
        <h2>Looking for something to learn?</h2>
        <p>Browse courses, documentation, and AI research resources.</p>
        <Link to="/resources" className="directory-button">
          Explore resources
        </Link>
      </aside>
    </main>
  );
}

export default Community;
