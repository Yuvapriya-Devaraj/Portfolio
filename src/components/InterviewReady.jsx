function ProjectExplanationPage() {
  const projects = [
    {
      title: 'Flower Waste Management System',
      category: 'Machine Learning + Full Stack',
      description:
        'A sustainability-focused platform that converts flower waste into useful by-products using machine learning recommendations and intelligent product suggestions.',
    },
    {
      title: 'Blockchain E-Voting System',
      category: 'Blockchain + Security',
      description:
        'A secure electronic voting system using blockchain concepts to improve transparency, decentralization, and vote integrity.',
    },
    {
      title: 'Image Cartoonizer',
      category: 'Image Processing',
      description:
        'An image processing project that converts normal images into cartoon-style outputs using computer vision techniques.',
    },
  ];
  const techStack = [
    {
      name: 'React',
      purpose: 'Used for building a dynamic and responsive user interface.',
    },
    {
      name: 'Tailwind CSS',
      purpose: 'Used for fast and modern UI styling with responsive design.',
    },
    {
      name: 'Flask',
      purpose: 'Used as a lightweight backend framework for API handling.',
    },
    {
      name: 'MySQL',
      purpose: 'Used for storing user and project-related data securely.',
    },
    {
      name: 'TensorFlow',
      purpose: 'Used for image prediction and machine learning integration.',
    },
    {
      name: 'JWT Authentication',
      purpose: 'Used for secure login and authentication.',
    },
  ];

  const features = [
    'User Authentication',
    'Image Prediction',
    'Recommendation System',
    'Responsive UI',
    'Search Functionality',
    'Email Notifications',
  ];

  const interviewQuestions = [
    'Why did you choose Flask instead of Django?',
    'How does your recommendation system work?',
    'Why did you use TensorFlow?',
    'What challenges did you face during development?',
    'How is your database structured?',
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Navigation */}
        <div className="flex flex-wrap gap-4 justify-center bg-white rounded-3xl shadow-md p-4 sticky top-4 z-10">
          {['Overview', 'Architecture', 'Tech Stack', 'Features', 'Interview Q&A'].map((item, index) => (
            <button
              key={index}
              className="px-5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-700 font-medium"
            >
              {item}
            </button>
          ))}
        </div>
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Project Explanation Dashboard
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            A professional page to prepare for technical interviews and explain
            projects confidently with architecture, technologies, features, and
            interview questions.
          </p>
        </div>

        {/* Projects Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-md p-6 hover:-translate-y-2 transition duration-300"
              >
                <div className="mb-4 inline-block px-4 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-600">
                  {project.category}
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                <button className="mt-6 w-full py-3 rounded-2xl bg-gray-800 text-white font-medium hover:bg-black transition">
                  View Full Explanation
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Project Overview */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Project Overview
            </h2>
            <p className="text-gray-600 leading-relaxed">
              This project focuses on converting flower waste into useful
              by-products while using machine learning and recommendation
              systems to improve sustainability and market efficiency.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Problem Statement
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Large quantities of flower waste are discarded daily, leading to
              pollution. This system helps recycle waste into useful products
              and provides intelligent recommendations.
            </p>
          </div>
        </div>

        {/* Architecture */}
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            System Architecture
          </h2>

          <div className="grid md:grid-cols-5 gap-4 text-center">
            {['User', 'Frontend', 'Backend', 'ML Model', 'Database'].map(
              (item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-gray-200 rounded-2xl p-4 font-medium text-gray-700 shadow-sm"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Technologies Used & Why
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl p-5 hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {tech.name}
                </h3>
                <p className="text-gray-600">{tech.purpose}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Key Features
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center font-medium text-gray-700"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Challenges & Learnings */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Challenges Faced
            </h2>

            <ul className="space-y-3 text-gray-600 list-disc pl-5">
              <li>Integrating ML models with Flask backend</li>
              <li>Handling image uploads and predictions</li>
              <li>Managing authentication securely</li>
              <li>Designing recommendation logic</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              What I Learned
            </h2>

            <ul className="space-y-3 text-gray-600 list-disc pl-5">
              <li>Full-stack development workflow</li>
              <li>Machine learning model deployment</li>
              <li>Database management and APIs</li>
              <li>Responsive frontend design</li>
            </ul>
          </div>
        </div>

        {/* Interview Questions */}
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Frequently Asked Interview Questions
          </h2>

          <div className="space-y-4">
            {interviewQuestions.map((question, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl p-4 bg-gray-50"
              >
                <p className="font-medium text-gray-700">
                  {index + 1}. {question}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-6 text-gray-500 text-sm">
          Built for interview preparation and professional portfolio showcase.
        </div>
      </div>
    </div>
  );
}
export default ProjectExplanationPage();
