import { CodeBracketIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

const projects = [
  {
    title: "Book Store",
    description:
      "An AI-powered e-commerce platform for managing and purchasing books. Features include React/Redux UI, Express/MongoDB backend, LangChain AI chatbot, and Firebase integration.",
    github: "https://github.com/najibiziki/book-store-frontend-",
    live: "https://book-store-frontend-red-ten.vercel.app/",
    image: "/book_store.png",
  },
  {
    title: "Image Studio",
    description:
      "A React-based app powered by Vite, offering AI tools like generative fill and element removal. Built with Tailwind CSS, React Router, and Heroicons.",
    github: "https://github.com/najibiziki/image-ai",
    live: "https://image-ai-taupe.vercel.app/",
    image: "/image_studio.png",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-r from-indigo-600 to-blue-500 text-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-blue-600 bg-opacity-30 backdrop-blur-sm rounded-lg p-6 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
              <div className="w-full h-64 sm:h-72 lg:h-80 overflow-hidden rounded-md shadow-md mb-4">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover object-top opacity-90"
                />
              </div>

              <p className="text-gray-200 mb-6">{project.description}</p>
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-3 py-1.5 rounded bg-gray-100 text-blue-600 font-medium hover:bg-white transition"
                >
                  <CodeBracketIcon className="h-5 w-5 mr-2" />
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-3 py-1.5 rounded bg-green-400 text-white font-medium hover:bg-green-300 transition"
                >
                  <GlobeAltIcon className="h-5 w-5 mr-2" />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
