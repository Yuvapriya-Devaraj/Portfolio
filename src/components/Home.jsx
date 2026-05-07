
function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-[#ffe093] text-center ">

      {/* Name */}
      <h1 className="text-4xl md:text-6xl font-heading text-[#5c1818] mb-4">
        Hi, I'm Yuva 👋
      </h1>

      {/* Role */}
      <h2 className="text-xl md:text-2xl font-sans text-[#5c1818] mb-6">
        Full Stack Developer | AI & Data Enthusiast
      </h2>

      {/* Description */}
      <p className="max-w-xl font-sans text-[#5c1818] mb-8">
        I build data-driven applications and interactive web solutions.
        Passionate about solving real-world problems using data analysis
        and modern web technologies.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <a
          href="#projects"
          className="px-6 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 shadow-lg text-gray-800 hover:bg-white/40 transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="px-6 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 shadow-lg text-gray-800 hover:bg-white/40 transition"
        >
          Contact Me
        </a>
      </div>

    </div>
  );
}

export default Home;