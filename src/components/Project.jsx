import React from 'react';

const Project = () => {
  const projects = [
    {
      name: "News Monkey",
      description: "A dynamic news app that fetches the latest headlines from multiple sources with category filtering.",
      link: "https://news-monkey-azure-phi.vercel.app/",
    },
    {
      name: "Store Notes",
      description: "A note-taking web app that allows you to create, edit, and organize notes easily with a sleek UI.",
      link: "https://paste-app-phi-ten.vercel.app/",
    },
    {
      name: "BMI Calculator",
      description: "A simple Body Mass Index calculator built with React and Tailwind CSS.",
      link: "https://bmi-calculator-alpha-kohl.vercel.app/",
    },
     {
      name: "Weather App",
      description: "The weather app is a user-friendly and visually appealing application designed to provide real-time weather information for any location.",
      link: "https://weather-app-eta-two-27.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="bg-gray-950 text-white py-16 px-4 scroll-mt-28">
      <h2 className="text-4xl font-bold text-center mb-8">My Projects</h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map(({ name, description, link }) => (
          <div
            key={name}
            className="bg-gray-800 rounded-lg p-6 shadow hover:shadow-2xl transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">{name}</h3>
            <p className="text-gray-300 mb-4 text-sm">{description}</p>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
