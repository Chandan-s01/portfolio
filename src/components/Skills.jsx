import { motion } from "framer-motion";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "React",
  "Tailwind CSS",
  "Django",
  "SQL",
  "Git",
  "GitHub",
];

function Skills() {
  return (
    <section id="skills" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-center text-indigo-400 mb-14"
          style={{ fontFamily: "Anton" }}
        >
          Technical Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
                y: -8,
              }}
              className="bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-700 cursor-pointer"
            >
              <h3 className="text-white font-semibold text-lg">
                {skill}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills; 