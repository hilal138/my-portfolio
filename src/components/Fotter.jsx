export default function Fotter() {
  return (
    // Reduced vertical padding from py-12 to py-6 
    <footer className="bg-[var(--color-main-bg)] border-t border-[var(--color-border)] py-6 px-6 transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Side: Name and Branding */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            Hilal Ahmad <span className="text-[#c08457]">Sheikh</span>
          </h2>
          {/* Reduced mt-1 to mt-0 for tighter spacing  */}
          <p className="text-xs text-[var(--color-text-secondary)] mt-0">
            Full Stack Developer | AMU Hackathon 2026 Winner 
          </p>
        </div>
        
        {/* Right Side: Technology stack and Copyright */}
        <div className="text-center md:text-right">
          <p className="text-xs text-[var(--color-text-secondary)]">
            Built with <span className="text-[#c08457]">React</span> & <span className="text-[#c08457]">Tailwind CSS</span>
          </p>
          {/* Reduced mt-2 to mt-1 for tighter spacing  */}
          <div className="text-[10px] text-[var(--color-text-secondary)] mt-1 opacity-70">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
        
      </div>
    </footer>
  );
}