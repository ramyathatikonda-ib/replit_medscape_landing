import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#00274E] text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="https://medscape.com" target="_blank" rel="noopener noreferrer" className="flex items-center">
          <span className="text-xl font-bold tracking-wide">Medscape</span>
        </a>
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          <a href="#" className="hover:text-blue-200 transition-colors">News & Perspectives</a>
          <a href="#" className="hover:text-blue-200 transition-colors">Tools & References</a>
          <a href="#" className="hover:text-blue-200 transition-colors">Specialties</a>
        </nav>
      </div>
      {menuOpen && (
        <nav className="md:hidden bg-[#001B36] px-4 py-3 space-y-2">
          <a href="#" className="block text-sm hover:text-blue-200 py-1">News & Perspectives</a>
          <a href="#" className="block text-sm hover:text-blue-200 py-1">Tools & References</a>
          <a href="#" className="block text-sm hover:text-blue-200 py-1">Specialties</a>
        </nav>
      )}
    </header>
  );
}
