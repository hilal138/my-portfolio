export default function About() {
  return (
    <section id="about" className="min-h-screen bg-[var(--color-main-bg)] px-6 py-32 relative transition-colors duration-500">
      <div className="max-w-5xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h2 className="text-5xl font-bold text-[var(--color-text-primary)]">Discovery</h2>
          <div className="h-1 w-20 bg-[#c08457] mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-[var(--color-text-primary)] leading-tight">
              Bridging the gap between <span className="text-[#c08457]">Logic and Design</span>
            </h3>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
              I am a full-stack developer focused on building high-integrity digital products like <span className="text-[#c08457] font-medium">WahhTrips</span> and university medical systems.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-2xl shadow-sm">
                <p className="text-[#c08457] text-xs uppercase tracking-widest font-bold">Location</p>
                <p className="text-[var(--color-text-primary)] mt-1">India </p>
              </div>
              <div className="p-4 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-2xl shadow-sm">
                <p className="text-[#c08457] text-xs uppercase tracking-widest font-bold">Available</p>
                <p className="text-[var(--color-text-primary)] mt-1">For Hire </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="p-8 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-3xl hover:border-[#c08457]/30 transition group shadow-sm">
              <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[#c08457] transition">Clean Engineering</h4>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">I focus on writing readable, maintainable code and building scalable structures.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}