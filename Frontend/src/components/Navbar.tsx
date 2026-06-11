import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-slate-950/40 border-b border-emerald-500/20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 via-cyan-400 to-emerald-600 rounded-xl shadow-lg shadow-emerald-500/50 transform hover:scale-110 transition-all duration-300 group cursor-pointer">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-white/20 to-transparent"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent tracking-tight">
              xdJobed
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#features"
              className="text-slate-300 hover:text-emerald-300 font-medium transition-colors duration-300"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-slate-300 hover:text-emerald-300 font-medium transition-colors duration-300"
            >
              How It Works
            </a>
            <a
              href="#contact"
              className="text-slate-300 hover:text-emerald-300 font-medium transition-colors duration-300"
            >
              Contact
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex space-x-4">
            <button className="px-6 py-2 text-emerald-300 font-semibold hover:text-emerald-200 transition-colors duration-300 border border-emerald-500/30 rounded-lg hover:border-emerald-400/60 backdrop-blur">
              Sign In
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg shadow-emerald-500/50 hover:shadow-xl hover:shadow-emerald-400/60 transform hover:scale-105 transition-all duration-300 border border-emerald-400/30">
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6 text-slate-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
