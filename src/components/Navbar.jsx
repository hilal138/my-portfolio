import { useState, useEffect } from "react";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "My Work", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact Me", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "py-4 bg-[var(--color-main-bg)]/90 backdrop-blur-xl border-b border-[var(--color-border)] shadow-lg" 
        : "py-8 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center">
          <span className="text-2xl font-black tracking-tighter uppercase italic">
            <span className="text-[var(--color-text-primary)]">Port</span>
            <span className="text-[var(--color-brand)]">folio</span>
          </span>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          {/* Theme Switcher */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-[var(--color-text-primary)]/5 border border-[var(--color-text-primary)]/10 text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-black transition-all duration-300"
            aria-label="Toggle Theme"
          >
            {darkMode ? <FaSun size={14} /> : <FaMoon size={14} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 border-l border-[var(--color-text-primary)]/10 pl-6">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-[10px] font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-5 py-2 bg-[var(--color-brand)] text-black text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-[#b8734a] transition-colors">
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-[var(--color-text-primary)]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[var(--color-main-bg)] border-b border-[var(--color-border)] py-6 px-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-[10px] font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] uppercase tracking-widest transition-colors"
            >
              {link.name}
            </a>
          ))}
          {/* Smaller mobile-specific button size */}
          <a 
            href="#contact" 
            onClick={() => setIsMenuOpen(false)}
            className="w-fit px-4 py-2 bg-[var(--color-brand)] text-black text-[9px] font-bold rounded-full uppercase tracking-widest self-start"
          >
            Let's Talk
          </a>
        </div>
      )}
    </nav>
  );
}