import React, { useEffect } from "react";
import "./about.css";

const About = () => {
  useEffect(() => {
    const year = new Date().getFullYear();
    const yearText = document.getElementById("yearText");

    if (yearText) {
      yearText.innerText = `© ${year} AIZONE. All Rights Reserved.`;
    }
  }, []);

  return (
    <>
      {/* Header */}
      <header>
        <h1>About AIZONE</h1>
        <p>
          Full details about AIZONE platform and its mission to provide AI tools
          and resources for everyone.
        </p>
      </header>

      {/* About Section */}
      <section className="about-section">
        <h2>About AIZONE</h2>

        <p>
          AIZONE is a modern platform created to simplify the way people
          discover and use Artificial Intelligence tools. In today’s
          fast-growing digital world, AI is transforming industries, improving
          productivity, and helping individuals complete tasks faster and
          smarter. However, finding the right AI tools for specific needs can be
          difficult and time-consuming. AIZONE solves this problem by providing
          a single platform where users can explore, learn, and access the best
          AI tools available.
        </p>

        <p>
          Our mission is to make Artificial Intelligence accessible to everyone
          — students, developers, content creators, marketers, business owners,
          and professionals from all fields. Whether you want to generate
          content, design graphics, edit videos, automate tasks, analyze data,
          or build applications, AIZONE helps you discover the right tools
          quickly and easily.
        </p>

        <p>
          AIZONE organizes AI tools into multiple categories such as Writing,
          Image Generation, Video Editing, Audio Tools, Coding Assistants,
          Chatbots, Productivity Tools, Marketing Solutions, Education
          Platforms, Research Tools, Automation Systems, and many more. Each
          category is carefully structured so users can browse and find the
          tools that match their requirements without confusion.
        </p>

        <p>
          In addition to tool discovery, AIZONE also provides educational
          resources and video courses to help users understand how to use AI
          effectively. Our learning section is designed for beginners as well as
          advanced users who want to improve their skills and stay updated with
          the latest AI trends.
        </p>

        <p>
          We believe that Artificial Intelligence is not just for experts or
          large companies. It is a powerful technology that anyone can use to
          improve creativity, save time, increase efficiency, and grow
          professionally. AIZONE aims to bridge the gap between AI technology
          and everyday users by making information simple, organized, and easy
          to access.
        </p>

        <p>
          Our vision is to become a trusted hub for AI resources where users can
          explore new tools, compare options, learn practical applications, and
          stay informed about the latest innovations in the AI world.
        </p>

        <p>
          Whether you are a student learning new skills, a developer building
          applications, a creator producing content, or a business owner looking
          for automation solutions, AIZONE is your one-stop destination for
          everything related to Artificial Intelligence.
        </p>
      </section>
    </>
  );
};

export default About;
