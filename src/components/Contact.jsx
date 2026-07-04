import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-center text-indigo-400 mb-14"
          style={{ fontFamily: "Anton" }}
        >
          Contact Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-slate-900 rounded-3xl border border-slate-700 shadow-xl p-10"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Let's Connect 👋
          </h3>

          <p className="text-gray-400 leading-8 mb-10">
            I'm currently looking for Frontend Developer opportunities,
            internships, and freelance projects. Feel free to reach out through
            any of the platforms below.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-5">
              <FaEnvelope className="text-indigo-400 text-2xl" />
              <span className="text-gray-300">
                chanddu.s1@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-5">
              <FaPhoneAlt className="text-indigo-400 text-2xl" />
              <span className="text-gray-300">
                +91 93537 88447
              </span>
            </div>

            <div className="flex items-center gap-5">
              <FaMapMarkerAlt className="text-indigo-400 text-2xl" />
              <span className="text-gray-300">
                Banglore Karnataka
              </span>
            </div>

          </div>

          <div className="flex gap-6 mt-10">

            <a
              href="https://github.com/Chandan-s01"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-indigo-500 transition p-4 rounded-full"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://linkedin.com/in/chandan-s-401587360"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-indigo-500 transition p-4 rounded-full"
            >
              <FaLinkedin size={24} />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;