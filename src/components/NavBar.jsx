import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-indigo-600 to-blue-500 shadow-lg z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link
          to="#home"
          onClick={() => handleScroll("home")}
          className="flex items-center"
          aria-label="Go to homepage"
        >
          <img
            src="/ico.png"
            alt="Najib's Logo"
            className="h-10 w-10 md:h-12 md:w-12 object-contain rounded-full transition-transform duration-300 hover:scale-105"
          />
        </Link>
        <ul
          className={`md:flex md:space-x-8 md:items-center md:static md:bg-transparent md:shadow-none md:p-0 ${
            isOpen
              ? "flex flex-col absolute top-full left-0 right-0 bg-gradient-to-r from-indigo-600 to-blue-500 shadow-lg p-4"
              : "hidden"
          }`}
        >
          {["about", "projects", "skills", "contact"].map((item) => (
            <li key={item} className="w-full">
              <Link
                to={`#${item}`}
                onClick={() => handleScroll(item)}
                className="block text-white text-base font-medium uppercase tracking-wide transition-all duration-300 ease-in-out hover:text-indigo-100 group relative py-2 md:py-0"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 ease-in-out group-hover:w-full md:bottom-[-4px]"></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="md:hidden">
          <button
            type="button"
            className="text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 rounded-md p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
