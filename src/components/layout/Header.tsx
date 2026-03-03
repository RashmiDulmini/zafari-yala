import { FiArrowRight } from 'react-icons/fi';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm">
      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-white hover:text-blue-600 transition-colors duration-300 cursor-pointer">
          Zafari.
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#home"
            className="text-white hover:text-blue-600 transition-all duration-300 relative group"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#gallery"
            className="text-white hover:text-blue-600 transition-all duration-300 relative group"
          >
            Gallery
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#readings"
            className="text-white hover:text-blue-600 transition-all duration-300 relative group"
          >
            Readings
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#about"
            className="text-white hover:text-blue-600 transition-all duration-300 relative group"
          >
            About Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>

        {/* Get Started Button */}
        <button className="flex items-center gap-2 border border-white bg-transparent text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-white/10 hover:scale-105">
          <span>Get Started</span>
          <FiArrowRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
