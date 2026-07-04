function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-400">
          Chandan
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-indigo-400 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-indigo-400 transition">
              About
            </a>
          </li>
          <li>
  <a href="#education" className="hover:text-indigo-400 transition">
    Education
  </a>
</li>
          <li>
            <a href="#skills" className="hover:text-indigo-400 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-indigo-400 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-indigo-400 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Resume Button */}
        <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg transition">
          Resume
        </button>
      </div>
    </nav>
  );
}

export default Navbar;