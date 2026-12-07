import React from "react";
import "./about.css";

const About = () => {
  return (
    <>
      {/* Header */}
      <header>
        <h1>About AI-ZONE</h1>
        <p>
          A practical place to discover AI tools, build useful skills, and find
          people exploring what AI can do.
        </p>
      </header>

      {/* About Section */}
      <section className="about-section">
        <h2>Making AI easier to explore</h2>

        <p>
          AI-ZONE brings AI tool discovery and learning resources together in
          one easy-to-navigate website. With new products and features appearing
          all the time, finding a useful tool for a specific task can take
          research. Our goal is to make that first step simpler.
        </p>

        <h2>What you can do here</h2>
        <p>
          Browse a searchable directory organized by category, explore a
          curated selection of featured tools, and follow links to providers'
          websites for current details. You can also find tutorials, learning
          materials, research links, and communities where people share ideas
          and ask questions.
        </p>

        <p>
          Like and save controls help you mark tools while browsing the
          directory. Availability, pricing, and features can change, so check a
          tool's official site before relying on it.
        </p>

        <h2>Built for curious people</h2>
        <p>
          AI-ZONE is for students, developers, creators, educators, and
          professionals who want to understand where AI may fit into their work
          or interests. You do not need to be an expert to start exploring.
        </p>

        <h2>Our approach to ratings</h2>
        <p>
          Ratings on AI-ZONE are editorial estimates intended as a starting
          point, not independent benchmark results or guarantees of
          performance. We encourage you to try tools for your own needs and
          review their providers' terms and privacy information.
        </p>
      </section>
    </>
  );
};

export default About;
