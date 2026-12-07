import React from "react";
import { Link } from "react-router-dom";
import "./directory-pages.css";

const resources = [
  {
    category: "Learn",
    title: "Google Machine Learning Crash Course",
    description:
      "A practical introduction to machine learning concepts, exercises, and real-world examples.",
    url: "https://developers.google.com/machine-learning/crash-course",
  },
  {
    category: "Learn",
    title: "Hugging Face Learn",
    description:
      "Free courses and guides covering language models, datasets, and machine learning tools.",
    url: "https://huggingface.co/learn",
  },
  {
    category: "Build",
    title: "OpenAI API Documentation",
    description:
      "Guides and API references for building applications with OpenAI models.",
    url: "https://platform.openai.com/docs",
  },
  {
    category: "Build",
    title: "Kaggle Learn",
    description:
      "Short, hands-on courses in Python, data science, and machine learning.",
    url: "https://www.kaggle.com/learn",
  },
  {
    category: "Research",
    title: "arXiv: Artificial Intelligence",
    description:
      "Browse recent research papers in artificial intelligence and related fields.",
    url: "https://arxiv.org/list/cs.AI/recent",
  },
  {
    category: "Practice",
    title: "DeepLearning.AI Short Courses",
    description:
      "Focused courses and projects for learning current AI workflows and applications.",
    url: "https://www.deeplearning.ai/short-courses/",
  },
];

function Resources() {
  return (
    <main className="directory-page">
      <header className="directory-hero">
        <p className="directory-eyebrow">AI-ZONE DIRECTORY</p>
        <h1>Explore AI Resources</h1>
        <p>
          Find trusted starting points to learn AI, build with it, and keep up
          with new research.
        </p>
      </header>

      <section className="directory-grid" aria-label="AI learning resources">
        {resources.map((resource) => (
          <article className="directory-card" key={resource.title}>
            <p className="directory-category">{resource.category}</p>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="directory-link"
            >
              Open resource <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </section>

      <aside className="directory-cta">
        <h2>Learn with other AI enthusiasts</h2>
        <p>Share what you are building and learn from the community.</p>
        <Link to="/community" className="directory-button">
          Join the community
        </Link>
      </aside>
    </main>
  );
}

export default Resources;
