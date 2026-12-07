import React, { useState } from "react";
import "./AItutorials.css";

const tutorials = [
  {
    title: "ChatGPT Basics",
    desc: "Learn how to use ChatGPT effectively.",
    video: "https://www.youtube.com/embed/2ePf9rue1Ao",
    thumbnail: "https://img.youtube.com/vi/2ePf9rue1Ao/0.jpg",
  },
  {
    title: "Best AI Tools",
    desc: "Top AI tools you should know.",
    video: "https://www.youtube.com/embed/JTxsNm9IdYU",
    thumbnail: "https://img.youtube.com/vi/JTxsNm9IdYU/0.jpg",
  },
  {
    title: "Prompt Engineering",
    desc: "Write better AI prompts.",
    video: "https://www.youtube.com/embed/kCc8FmEb1nY",
    thumbnail: "https://img.youtube.com/vi/kCc8FmEb1nY/0.jpg",
  },
  {
    title: "Machine Learning",
    desc: "Understand machine learning basics.",
    video: "https://www.youtube.com/embed/aircAruvnKk",
    thumbnail: "https://img.youtube.com/vi/aircAruvnKk/0.jpg",
  },
  {
    title: "Deep Learning Explained",
    desc: "Dive into neural networks and deep learning.",
    video: "https://www.youtube.com/embed/ILsA4nyG7I0",
    thumbnail: "https://img.youtube.com/vi/ILsA4nyG7I0/0.jpg",
  },
  {
    title: "AI in Business",
    desc: "How companies use AI to grow.",
    video: "https://www.youtube.com/embed/5q87K1WaoFI",
    thumbnail: "https://img.youtube.com/vi/5q87K1WaoFI/0.jpg",
  },
  {
    title: "Natural Language Processing",
    desc: "Learn how machines understand text.",
    video: "https://www.youtube.com/embed/8dLF3XnJQkY",
    thumbnail: "https://img.youtube.com/vi/8dLF3XnJQkY/0.jpg",
  },
  {
    title: "Computer Vision",
    desc: "How AI sees and interprets images.",
    video: "https://www.youtube.com/embed/1RZpZ6K3f3o",
    thumbnail: "https://img.youtube.com/vi/1RZpZ6K3f3o/0.jpg",
  },
  {
    title: "AI Ethics",
    desc: "Understand the ethical challenges of AI.",
    video: "https://www.youtube.com/embed/0jXTBAGv9ZQ",
    thumbnail: "https://img.youtube.com/vi/0jXTBAGv9ZQ/0.jpg",
  },
  {
    title: "AI for Healthcare",
    desc: "How AI is transforming medicine.",
    video: "https://www.youtube.com/embed/1X8zj5z2t9E",
    thumbnail: "https://img.youtube.com/vi/1X8zj5z2t9E/0.jpg",
  },
  {
    title: "AI for Beginners",
    desc: "A simple introduction to artificial intelligence.",
    video: "https://www.youtube.com/embed/2ePf9rue1Ao",
    thumbnail: "https://img.youtube.com/vi/2ePf9rue1Ao/0.jpg",
  },
  {
    title: "Meshy AI",
    desc: "Generate 3D models from text & images.",
    video: "",
    thumbnail: "https://logo.clearbit.com/meshy.ai",
    website: "https://meshy.ai",
  },
  {
    title: "Luma AI",
    desc: "Photorealistic 3D capture using AI.",
    video: "",
    thumbnail: "https://logo.clearbit.com/lumalabs.ai",
    website: "https://lumalabs.ai",
  },
  {
    title: "Kaedim",
    desc: "Convert 2D images into production-ready 3D.",
    video: "",
    thumbnail: "https://logo.clearbit.com/kaedim3d.com",
    website: "https://kaedim3d.com",
  },
  {
    title: "3DFY.ai",
    desc: "Scalable 3D asset generation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/3dfy.ai",
    website: "https://3dfy.ai",
  },
  {
    title: "Alpha3D",
    desc: "Convert images to 3D assets.",
    video: "",
    thumbnail: "https://logo.clearbit.com/alpha3d.io",
    website: "https://alpha3d.io",
  },
  {
    title: "Masterpiece X",
    desc: "AI-powered 3D content creation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/masterpiecex.com",
    website: "https://masterpiecex.com",
  },
  {
    title: "Spline AI",
    desc: "Browser-based AI 3D design.",
    video: "",
    thumbnail: "https://logo.clearbit.com/spline.design",
    website: "https://spline.design",
  },
  {
    title: "Tripo AI",
    desc: "Instant 3D model generation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/tripo.ai",
    website: "https://tripo.ai",
  },
  {
    title: "Polycam",
    desc: "AI photogrammetry app.",
    video: "",
    thumbnail: "https://logo.clearbit.com/poly.cam",
    website: "https://poly.cam",
  },
  {
    title: "Kiri Engine",
    desc: "Mobile 3D scanning tool.",
    video: "",
    thumbnail: "https://logo.clearbit.com/kiri.engine",
    website: "https://kiri.engine",
  },
  {
    title: "DreamFusion",
    desc: "Google text-to-3D research.",
    video: "",
    thumbnail: "https://logo.clearbit.com/github.io",
    website: "https://dreamfusion3d.github.io",
  },
  {
    title: "Shap-E",
    desc: "Generate 3D assets from prompts.",
    video: "",
    thumbnail: "https://logo.clearbit.com/github.com",
    website: "https://github.com/openai/shap-e",
  },
  {
    title: "Point-E",
    desc: "Point cloud 3D generation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/openai.com",
    website: "https://openai.com",
  },
  {
    title: "Magic3D",
    desc: "High-res 3D from text.",
    video: "",
    thumbnail: "https://logo.clearbit.com/nvidia.com",
    website: "https://research.nvidia.com",
  },
  {
    title: "GET3D",
    desc: "GAN-based 3D generation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/nvidia.com",
    website: "https://research.nvidia.com",
  },
  {
    title: "Rodin AI",
    desc: "Realistic avatars.",
    video: "",
    thumbnail: "https://logo.clearbit.com/rodin.ai",
    website: "https://rodin.ai",
  },
  {
    title: "Avaturn",
    desc: "3D avatars from selfies.",
    video: "",
    thumbnail: "https://logo.clearbit.com/avaturn.me",
    website: "https://avaturn.me",
  },
  {
    title: "DeepMotion",
    desc: "AI motion + 3D.",
    video: "",
    thumbnail: "https://logo.clearbit.com/deepmotion.com",
    website: "https://deepmotion.com",
  },
  {
    title: "Animate 3D",
    desc: "Video to 3D animation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/animate3d.io",
    website: "https://animate3d.io",
  },
  {
    title: "Plask AI",
    desc: "Motion capture AI.",
    video: "",
    thumbnail: "https://logo.clearbit.com/plask.ai",
    website: "https://plask.ai",
  },

  // continue same pattern...

  {
    title: "Blender AI Plugins",
    desc: "AI-powered modeling tools for Blender.",
    video: "",
    thumbnail: "https://logo.clearbit.com/blender.org",
    website: "https://blender.org",
  },
  {
    title: "Autodesk Maya AI",
    desc: "Industry-standard 3D software with AI features.",
    video: "",
    thumbnail: "https://logo.clearbit.com/autodesk.com",
    website: "https://autodesk.com",
  },
  {
    title: "Cinema 4D AI",
    desc: "Motion graphics with AI assistance.",
    video: "",
    thumbnail: "https://logo.clearbit.com/maxon.net",
    website: "https://maxon.net",
  },
  {
    title: "Houdini AI",
    desc: "Procedural AI-based 3D creation.",
    video: "",
    thumbnail: "https://logo.clearbit.com/sidefx.com",
    website: "https://sidefx.com",
  },
  {
    title: "SketchUp AI",
    desc: "AI-powered design workflows.",
    video: "",
    thumbnail: "https://logo.clearbit.com/sketchup.com",
    website: "https://sketchup.com",
  },
  {
    title: "Rhino AI",
    desc: "Parametric modeling with AI.",
    video: "",
    thumbnail: "https://logo.clearbit.com/rhino3d.com",
    website: "https://rhino3d.com",
  },
  {
    title: "Fusion 360 AI",
    desc: "Engineering design with AI assistance.",
    video: "",
    thumbnail: "https://logo.clearbit.com/autodesk.com",
    website: "https://autodesk.com",
  },
  {
    title: "OpenVSP",
    desc: "Aircraft modeling tool.",
    video: "",
    thumbnail: "https://logo.clearbit.com/openvsp.org",
    website: "http://openvsp.org",
  },
  {
    title: "Wings 3D",
    desc: "Simple subdivision 3D modeler.",
    video: "",
    thumbnail: "https://logo.clearbit.com/wings3d.com",
    website: "http://wings3d.com",
  },
];

function AItutorials() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [video, setVideo] = useState(null);

  const handleSearch = () => {
    setQuery(search);
  };

  const filteredTutorials = tutorials.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="containers">
      <header>
        <h1>AI Tutorial Videos</h1>
        <p>Click any tutorial to watch the AI training video.</p>
      </header>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Tutorial"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button className="search-btn" onClick={handleSearch}>
          SEARCH{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-search"
            viewBox="0 0 16 16"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>
        </button>
      </div>

      {/* Tutorial Grid */}
      <div className="grid">
        {filteredTutorials.map((tut, index) => (
          <div key={index} className="card" onClick={() => setVideo(tut.video)}>
            {/* Thumbnail Image */}
            <div className="thumbnail">
              <img src={tut.thumbnail} alt={tut.title} />
            </div>

            <div className="card-content">
              <h3>{tut.title}</h3>
              <p>{tut.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {video && (
        <div className="video-modal">
          <span className="close" onClick={() => setVideo(null)}>
            ×
          </span>

          <iframe src={video} title="AI Tutorial" allowFullScreen></iframe>
        </div>
      )}
    </div>
  );
}

export default AItutorials;
