import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaVuejs,
  FaJsSquare,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";
import {
  SiRedux,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiDjango,
  SiKubernetes,
  SiJenkins,
  SiMocha,
  SiChai,
  SiTensorflow,
} from "react-icons/si";
import { useEffect, useState } from "react";

const allSkills = [
  { name: "HTML", icon: FaHtml5, color: "bg-[#e34c26] text-white" },
  { name: "CSS", icon: FaCss3Alt, color: "bg-[#264de4] text-white" },
  { name: "JavaScript", icon: FaJsSquare, color: "bg-[#f0db4f] text-black" },
  { name: "React", icon: FaReact, color: "bg-[#61dafb] text-black" },
  { name: "React Native", icon: FaReact, color: "bg-[#2b6fa6] text-white" },
  { name: "Redux", icon: SiRedux, color: "bg-[#764abc] text-white" },
  { name: "Vue.js", icon: FaVuejs, color: "bg-[#41b883] text-white" },
  { name: "TypeScript", icon: SiTypescript, color: "bg-[#007acc] text-white" },
  { name: "Node.js", icon: FaNodeJs, color: "bg-[#3c873a] text-white" },
  { name: "Django", icon: SiDjango, color: "bg-[#092e20] text-white" },
  { name: "Python", icon: FaPython, color: "bg-[#3572a5] text-white" },
  { name: "MongoDB", icon: SiMongodb, color: "bg-[#4db33d] text-white" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "bg-[#336791] text-white" },
  { name: "SQL", icon: FaDatabase, color: "bg-[#f29111] text-white" },
  { name: "Docker", icon: FaDocker, color: "bg-[#0db7ed] text-white" },
  { name: "Kubernetes", icon: SiKubernetes, color: "bg-[#326ce5] text-white" },
  { name: "Jenkins", icon: SiJenkins, color: "bg-[#d24939] text-white" },
  { name: "Mocha", icon: SiMocha, color: "bg-[#8d5524] text-white" },
  { name: "Chai", icon: SiChai, color: "bg-[#a30701] text-white" },
  { name: "TensorFlow", icon: SiTensorflow, color: "bg-[#ff6f00] text-white" },
  { name: "Git", icon: FaGitAlt, color: "bg-[#f05033] text-white" },
];

const Skills = () => {
  const [visible, setVisible] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible((prev) => {
        if (prev < allSkills.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (visible < allSkills.length) return;
    const loop = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % allSkills.length);
    }, 2500);
    return () => clearInterval(loop);
  }, [visible]);

  return (
    <section
      id="skills"
      className="py-12 bg-gray-100 text-gray-800 min-h-[60vh] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-center mb-8 lg:mb-12 animate-pulse-in tracking-wide">
          My Skills
        </h2>
        <div className="flex flex-wrap gap-4 justify-center">
          {allSkills.map((skill, index) => {
            const Icon = skill.icon;
            const isVisible = index < visible;
            const isActive = index === activeIndex;
            return (
              <div
                key={skill.name}
                className={`flex items-center space-x-2 rounded-full shadow-lg whitespace-nowrap cursor-default
                  transition-all duration-700 ease-in-out
                  ${skill.color}
                  ${isVisible ? "opacity-100" : "opacity-0"}
                  ${isActive ? "active-skill" : "opacity-70 scale-90"}
                  hover:opacity-100 hover:scale-105 hover:shadow-xl
                  px-3 py-1 sm:px-4 sm:py-2 md:px-5 md:py-3`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                <span className="text-xs sm:text-sm md:text-base font-semibold">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .active-skill {
          animation: pulseRotate 2.5s ease-in-out infinite forwards;
          opacity: 1 !important;
          transform-origin: center;
        }

        @keyframes pulseRotate {
          0% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.8);
            transform: scale(1) rotate(0deg);
            filter: brightness(100%);
          }
          50% {
            box-shadow: 0 0 15px 8px rgba(59, 130, 246, 0.5);
            transform: scale(1.12) rotate(10deg);
            filter: brightness(120%);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.8);
            transform: scale(1) rotate(0deg);
            filter: brightness(100%);
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
