import { motion } from "framer-motion";

const timeline = [
  // {
  //   year: "2026 - Present",
  //   title: "Analyst Trainee",
  //   company: "Cognizant",
  //   description:
  //     "Learning SQL, PL/SQL, Linux, Unix, ITIL, ITSM, Agile methodologies, and enterprise support.",
  // },
  {
    year: "2025",
    title: "Python Full Stack Course",
    company: "Course Completion",
    description:
      "Learned Python, Django, SQL, HTML, CSS, JavaScript, and React fundamentals.",
  },
  {
    year: "2022 - 2025",
    title: "Bachelor of Computer Applications",
    company: "Kamadhenu BCA College",
    description:
      "Graduated with 8.19 CGPA while building multiple academic and personal projects.",
  },
];

function Education() {
  return (
    <section id="education" className="bg-slate-900 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-center text-indigo-400 mb-16"
          style={{ fontFamily: "Anton" }}
        >
          Education & Experience
        </motion.h2>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg"
            >
              <p className="text-indigo-400 font-semibold">{item.year}</p>
              <h3 className="text-2xl font-bold text-white mt-2">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.company}</p>
              <p className="text-gray-400 mt-3">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;