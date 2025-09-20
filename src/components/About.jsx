import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-gray-950 flex items-center justify-center px-4 py-16 scroll-mt-28">
      <div className="max-w-3xl w-full bg-gray-900 rounded-2xl shadow-lg p-10" data-aos="fade-up" data-aos-duration="1200">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          About Me
        </h1>
        <div className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-pink-500 h-1 rounded mb-8"></div>
        <p className="text-gray-300 text-lg leading-relaxed text-center">
          Hi, I’m <span className="font-semibold text-white">Avneesh Kumar</span> — a passionate web developer focused on building responsive and interactive web experiences.
        </p>
        <p className="text-gray-400 mt-5 leading-relaxed text-center">
          I specialize in front-end technologies like <span className="text-indigo-400 font-medium">React</span>, <span className="text-cyan-400 font-medium">Vite</span>, and <span className="text-pink-400 font-medium">Tailwind CSS</span>.
        </p>
        <p className="text-gray-400 mt-5 leading-relaxed text-center">
          Beyond coding, I love exploring new frameworks, learning animation techniques, and collaborating with other developers. 
        </p>
         <p className="text-gray-400 mt-5 leading-relaxed text-center">
          "Designed and built with Canva, this portfolio site showcases my design taste, skills, and growing expertise in web development. All pages are SEO-optimized and fully responsive."
         </p>
      </div>
    </section>
  );
};

export default About;
