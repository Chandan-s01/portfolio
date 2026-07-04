import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2
          className="text-3xl text-indigo-400 mb-4"
          style={{ fontFamily: "Anton" }}
        >
          Chandan
        </h2>

        <p className="text-gray-400 mb-6">
          Frontend Developer | Python Developer | Lifelong Learner
        </p>

        <div className="flex justify-center gap-6 mb-8">

          <a
            href="https://github.com/Chandan-s01"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-indigo-400 transition text-2xl"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/chandan-s-401587360"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-indigo-400 transition text-2xl"
          >
            <FaLinkedin />
          </a>

        </div>

        {/* <p className="text-gray-500 flex justify-center items-center gap-2">
          Made with <FaHeart className="text-red-500" /> using React + Vite + Tailwind CSS
        </p> */}

        <p className="text-gray-600 mt-4">
          © {new Date().getFullYear()} Chandan. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;