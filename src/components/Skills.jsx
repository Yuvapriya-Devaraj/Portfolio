function Skills() {
  const skills = {
    Programming: ["Python", "JavaScript", "Java", "SQL"],

    Frontend: ["React.js", "HTML", "CSS", "Tailwind CSS"],

    Backend: ["Node.js", "Express.js", "FastAPI", "Flask"],

    Databases: ["MySQL", "MongoDB", "PostgreSQL"],

    Tools: ["Git", "GitHub", "Socket.IO"],

    AI_ML: ["Scikit-learn", "PyTorch", "NLP", "FAISS"],
  };

  return (
    <section
      id="skills"
      className="px-6 py-20 "
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#530000]">
          Skills
        </h1>

        <p className="font-sans text-[#5c1818] mt-4">
          Technologies and tools I work with.
        </p>
      </div>

      {/* Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

        {Object.entries(skills).map(([category, items], index) => (
          <div
            key={index}
            className="bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl p-6 shadow-lg"
          >
            <h2 className="text-2xl font-semibold font-heading text-[#530000] mb-4">
              {category.replace("_", " & ")}
            </h2>

            <div className="flex flex-wrap font-sans gap-3">
              {items.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-[#530000] text-white rounded-xl text-sm hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;