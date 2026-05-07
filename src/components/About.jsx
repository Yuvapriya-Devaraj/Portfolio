function About() {
  return (
    <section
  id="about"
  className="bg-[#ffefbf] px-6 py-20"
>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <div>

          <p className="text-[#7a2e2e] font-heading font-semibold mb-3 tracking-wide uppercase">
            About Me
          </p>

          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#530000] leading-tight mb-6">
            Passionate About Building
            Intelligent & Scalable
            Digital Solutions
          </h1>

          <p className="text-[#5c1818] font-sans leading-relaxed mb-5 text-lg">
            I am Yuvapriya, a Computer Science undergraduate at
            CEG, Anna University, with strong interests in
            Artificial Intelligence, Machine Learning,
            Data Analytics, and Full Stack Development.
          </p>

          <p className="text-[#5c1818] font-sans leading-relaxed mb-5 text-lg">
            I enjoy designing and developing real-world
            applications that combine intelligent systems
            with modern web technologies. My experience
            includes building AI-powered healthcare assistants,
            real-time communication platforms, and
            machine learning solutions focused on solving
            practical problems efficiently.
          </p>

          <p className="text-[#5c1818] font-sans leading-relaxed text-lg">
            I am continuously exploring emerging technologies,
            strengthening my problem-solving abilities,
            and improving my development skills through
            hands-on projects and collaborative learning.
          </p>

        </div>

        {/* Right Card */}
        <div className="flex justify-center">

          <div className="bg-white/30 backdrop-blur-md border border-white/40 shadow-2xl rounded-3xl p-10 w-full max-w-md">

            <h2 className="text-2xl font-heading font-bold text-[#530000] mb-8">
              Quick Info
            </h2>

            <div className="space-y-6">

              <div>
                <p className="text-sm font-heading text-[#7a2e2e] mb-1">
                  Education
                </p>

                <h3 className="text-lg font-sans font-semibold text-[#530000]">
                  B.E Computer Science Engineering
                </h3>

                <p className="font-sans text-[#5c1818]">
                  CEG, Anna University
                </p>
              </div>

              <div>
                <p className="text-sm font-heading text-[#7a2e2e] mb-1">
                  Areas of Interest
                </p>

                <p className="font-sans text-[#5c1818]">
                  AI/ML, Full Stack Development,
                  NLP, Data Analytics
                </p>
              </div>

              <div>
                <p className="text-sm font-heading text-[#7a2e2e] mb-1">
                  Technologies
                </p>

                <p className="font-sans text-[#5c1818]">
                  React, FastAPI, Python,
                  MongoDB, PostgreSQL
                </p>
              </div>

              <div>
                <p className="text-sm font-heading text-[#7a2e2e] mb-1">
                  Current Focus
                </p>

                <p className="font-sans text-[#5c1818]">
                  Building AI-powered and
                  scalable web applications
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;