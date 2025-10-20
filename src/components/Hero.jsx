import { Link } from "react-router-dom";

const Hero = () => {
  // Smooth scroll function for same-page navigation
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-gray-100 min-h-[60vh] flex items-center justify-center pt-16 md:pt-20">
      <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 md:mb-6 animate-fade-in">
          Hi, I'm Najib Iziki
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 opacity-90 animate-slide-up">
          Web Developer | Building modern web apps
        </p>
        <Link
          to="#projects"
          onClick={() => handleScroll("projects")}
          className="inline-block bg-white text-indigo-600 px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 ease-in-out hover:bg-indigo-100 hover:text-indigo-700 hover:shadow-lg"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
};

export default Hero;
