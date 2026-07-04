import { motion } from "framer-motion";

const projects = [
  {
    title: "Online Doctor Appointment",
    image: "/doctor-project.png",
    tech: "PHP • HTML • CSS • MySQL",
    description:
      "A web application that allows patients to book appointments with doctors online.",
    github: "https://github.com/Chandan-s01/HealthHub.git",
    demo: "https://github.com/Chandan-s01/HealthHub.git",
  },
  {
    title: "Netflix Clone",
    image: "/netflix-project.webp",
    tech: "HTML • CSS • JavaScript",
    description:
      "A responsive Netflix landing page clone with a modern UI.",
    github: "https://github.com/Chandan-s01/Netflix-clone.git",
    demo: "https://github.com/Chandan-s01/Netflix-clone.git",
  },
  {
    title: "Rock Paper Scissors",
    image: "/rock-paper-scissors.png",
    tech: "HTML • CSS • JavaScript",
    description:
      "An interactive Rock Paper Scissors game with score tracking.",
    github: "https://github.com/Chandan-s01/Rock-paper-Scissors-game.git",
    demo: "https://github.com/Chandan-s01/Rock-paper-Scissors-game.git",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-center text-indigo-400 mb-16"
          style={{ fontFamily: "Anton" }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-indigo-400 mt-2 text-sm">
                  {project.tech}
                </p>

                <p className="text-gray-400 mt-4">
                  {project.description}
                </p>

                <div className="flex gap-4 mt-6">
                  <a
                    href={project.github}
                    className="bg-indigo-500 px-5 py-2 rounded-lg hover:bg-indigo-600 transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="border border-indigo-500 px-5 py-2 rounded-lg hover:bg-indigo-500 transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;