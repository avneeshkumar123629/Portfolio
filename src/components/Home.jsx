import React from 'react';
import About from './About';
import Skills from './Skills';
import Project from './Project';
import Resume from '../assets/Resume.pdf';
const Home = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen relative">
      <div id="home" className="container mx-auto py-10 pt-28 px-4 md:px-0 scroll-mt-28">
        {/* Removed typed text span */}
        <header
          className="mb-12 text-center"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h1 className="text-5xl font-extrabold">Welcome to My Portfolio</h1>
          <p className="text-xl mt-3 text-gray-300">Explore my work and download my resume</p>
        </header>
        <div
          className="flex flex-col md:flex-row items-center justify-center gap-12"
          data-aos="fade-up"
          data-aos-duration="1200"
        >
          <div className="md:w-1/2 flex justify-center" data-aos="fade-right" data-aos-duration="1200">
            <img
              src="https://as2.ftcdn.net/v2/jpg/16/58/76/21/1000_F_1658762160_KcuTbLYK6Ho0VF4nRGBnW8kapHad9nQY.jpg"
              alt="Portfolio Sample"
              className="rounded-lg shadow-lg max-h-96 w-auto"
            />
          </div>
          <div className="md:w-1/2 flex flex-col items-center text-center" data-aos="fade-left" data-aos-duration="1200">
            <h2 className="text-3xl font-semibold mb-3">Download My Resume</h2>
            <p className="mb-6 text-gray-300">
              You can download my latest resume.
            </p>
            <a
              href={Resume}
              download="Resume.pdf"
              className="bg-blue-600 hover:bg-blue-700 transition duration-300 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow"
              aria-label="Download Resume"
            >
              Download Resume
            </a>
          </div>
        </div>
        <section id="about" className="scroll-mt-28 pt-20" data-aos="fade-up" data-aos-duration="1000">
          <About />
        </section>

        <section id="skills" className="scroll-mt-28 pt-20" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
          <Skills />
        </section>

        <section id="projects" className="scroll-mt-28 pt-20" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
          <Project />
        </section>
      </div>
    </div>
  );
};

export default Home;
