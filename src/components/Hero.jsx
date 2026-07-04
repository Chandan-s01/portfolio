import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 flex items-center pt-24 px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-indigo-400 text-lg font-medium mb-4">
            👋 Hello, I'm
          </p>

          <h1
            className="text-6xl md:text-7xl text-white leading-tight"
            style={{ fontFamily: "Anton" }}
          >
            CHANDAN S
          </h1>

          {/* <h2 className="mt-6 text-3xl font-semibold text-white">
            Frontend Developer
          </h2> */}

          <p className="text-indigo-400 mt-2 text-lg">
            Analyst Trainee @ Cognizant
          </p>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
            Passionate about creating responsive, accessible, and
            user-friendly web applications. Currently working as an
            Analyst Trainee at Cognizant while continuously improving
            my frontend development skills and expanding my knowledge
            of modern web technologies.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="bg-indigo-500 hover:bg-indigo-600 transition px-7 py-3 rounded-xl text-white font-semibold"
            >
              View My Work
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-indigo-500 hover:bg-indigo-500 transition px-7 py-3 rounded-xl text-white font-semibold"
            >
              Download Resume
            </a>

          </div>

          <div className="flex gap-6 mt-10">

            <a
              href="https://github.com/Chandan-s01"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition text-3xl"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/chandan-s-401587360"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition text-3xl"
            >
              <FaLinkedin />
            </a>

          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-indigo-500 blur-3xl opacity-25"></div>

            {/* Image Container */}
            <div className="relative w-80 h-80 rounded-full border-4 border-indigo-500 overflow-hidden bg-slate-900 shadow-2xl">

              <img
                src="/profile.jpeg"
                alt="Chandan"
                className="w-full h-full object-cover"
              />

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;