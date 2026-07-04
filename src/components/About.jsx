import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="bg-slate-950 py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-center text-indigo-400 mb-12"
          style={{ fontFamily: "Anton" }}
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-slate-900 border border-slate-700 rounded-3xl p-10 shadow-xl"
        >
          <p className="text-gray-300 leading-9 text-lg text-justify">
            Hello! I'm <span className="text-indigo-400 font-semibold">Chandan</span>,
            a passionate Frontend Developer with a strong interest in building
            modern, responsive, and user-friendly web applications. I completed
            my Bachelor of Computer Applications (BCA) with an overall CGPA of
            <span className="text-indigo-400 font-semibold"> 8.19</span> and
            further strengthened my technical foundation by completing a Python
            Full Stack Development course.

            <br /><br />

            I am currently working as an
            <span className="text-indigo-400 font-semibold">
              {" "}Analyst Trainee at Cognizant
            </span>,
            where I am gaining hands-on experience with enterprise technologies
            including SQL, PL/SQL, Linux, Unix, ITIL, ITSM, and Agile
            methodologies. As a fresher, I am continuously learning, improving
            my problem-solving skills, and adapting to real-world software
            development and support environments.

            <br /><br />

            I enjoy transforming ideas into interactive web applications using
            HTML, CSS, JavaScript, Python, Django, and SQL. My goal is to grow
            as a Full Stack Developer, contribute to impactful projects, and
            continuously expand my knowledge by learning modern technologies and
            industry best practices.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;