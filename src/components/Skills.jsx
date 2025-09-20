import React from 'react';

const Skills = () => {
  const skills = [
    { name: "HTML", level: "Advanced" },
    { name: "CSS", level: "Advanced" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "React", level: "Intermediate" },
    { name: "Tailwind CSS", level: "Intermediate" },
    { name: "Java", level: "Intermediate" },
     { name: "Canva", level: "Intermediate" },
  ];

  return (
    <section id="skills" className="bg-gray-900 text-white flex flex-col items-center py-16 px-4 scroll-mt-28">
      <h2 className="text-4xl font-bold mb-6 text-center">My Skills</h2>
      <p className="max-w-2xl text-center text-gray-400 mb-10">
        I continuously work to enhance my skills and stay updated with modern web technologies.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-gray-800 rounded-lg p-6 shadow-md hover:scale-105 transform transition duration-300 text-center"
          >
            <h3 className="text-2xl font-semibold mb-2">{skill.name}</h3>
            <p className="text-gray-400">{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
