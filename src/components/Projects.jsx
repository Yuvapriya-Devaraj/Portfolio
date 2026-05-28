function Projects() {
  const projectData = [
  {
    title: "MedAgent - AI Clinical Assistant",
    desc: "AI-powered healthcare assistant using Hybrid RAG, BioBERT, and FastAPI for intelligent medical support and risk prediction.",
    tech: "FastAPI • PyTorch • FAISS • Redis",
    git: "https://github.com/nola0218/MedAgent.git"
  },

  {
    title: "Real-Time Chat Application",
    desc: "Full-stack chat application with real-time messaging, media sharing, and responsive UI using Socket.IO.",
    tech: "React • Node.js • MongoDB • Socket.IO",
    git:"https://github.com/Yuvapriya-Devaraj/CHAT_APP",
  },

  {
    title: "Sentiment Analysis System",
    desc: "Machine learning model for analyzing social media sentiment using TF-IDF and NLP preprocessing techniques.",
    tech: "Python • Scikit-learn • NLTK",
    git:"https://github.com/Yuvapriya-Devaraj/Sentiment_Analysis",
  },
];

  return (
    <section
      id="projects"
      className="px-6 py-20"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#530000]">
          Projects
        </h1>
        <p className="font-sans text-[#5c1818] mt-4">
          Some of the works I’ve built and explored.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300"
          >
            <h2 className="text-2xl font-heading font-semibold text-[#530000] mb-4">
              {project.title}
            </h2>

            <p className="font-sans text-[#5c1818] mb-4">
              {project.desc}
            </p>

            <p className="text-sm font-sans text-[#7a2e2e] font-medium mb-6">
              {project.tech}
            </p>

            <a
  href={project.git}
  target="_blank"
  rel="noopener noreferrer"
>
            <button className="px-5 py-2 rounded-lg bg-[#530000] text-white hover:opacity-90 transition">
              View Project
            </button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;