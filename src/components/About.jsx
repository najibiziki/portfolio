import { Link } from "react-router-dom";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-gray-100 text-gray-900 min-h-screen flex items-center justify-center"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-center mb-8 lg:mb-12 animate-pulse-in tracking-wide">
          About Me
        </h2>
        <div className="w-full transition-all duration-500 ease-out animate-slide-up">
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
            I'm Najib Iziki, a passionate and dedicated web developer with a
            flair for crafting responsive, high-performance applications that
            breathe life into ideas. My expertise lies in modern web
            technologies, specializing in seamless user experiences with React,
            React Native, and Vue.js, complemented by robust server-side
            solutions using Node.js and Django.
            <br />
            <br />
            My coding journey sparked from curiosity and grew into a passion for
            solving complex challenges and delivering impactful projects. With
            multiple live demos deployed on Vercel, I blend creativity with
            technical precision. Beyond coding, I’m driven by continuous
            learning, diving into tools like TensorFlow for machine learning and
            Kubernetes for scalable deployments.
            <br />
            <br />
            From intuitive frontends to optimized backend systems and DevOps, I
            thrive on transforming concepts into reality and am eager to
            contribute to innovative, game-changing projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
