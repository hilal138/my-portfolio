export default function Projects() {
  const projects = [
    {
      title: "WahhTrips",
      desc: "Full-stack travel booking platform with JWT auth, Razorpay integration, and AWS deployment.",
      tech: "Next.js • Node.js • MongoDB • Razorpay",
      live: "https://wahhtrips.com",
      github: "#"
    },
    {
      title: "JNMC CareConnect",
      desc: "Secure medical report system for university hospitals with RBAC for Admin, Staff, and Patients.",
      tech: "Next.js • Node.js • Cloudinary • JWT",
      live: "#",
      github: "#"
    },
    {
      title: "School Management System",
      desc: "A C++ based system for managing student records using File Handling and STL.",
      tech: "C++ • STL • File Handling",
      live: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="min-h-screen bg-[var(--color-main-bg)] px-6 py-24">
      <div className="max-w-6xl mx-auto text-[var(--color-text-primary)] space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">My <span className="text-[#c08457]">Work</span></h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">Selected projects from my full-stack development experience.</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="relative overflow-hidden border border-[var(--color-border)] rounded-xl p-6 group transition bg-[var(--color-card-bg)]">
              <div className="absolute inset-0 bg-[#c08457] translate-y-full group-hover:translate-y-0 transition-transform duration-600 ease-out"></div>
              <div className="relative z-10 transition-colors duration-600 group-hover:text-black space-y-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="leading-relaxed text-sm">{project.desc}</p>
                <p className="text-xs font-bold uppercase tracking-wider">{project.tech}</p>
                <div className="flex gap-4 pt-2">
                  <a href={project.live} target="_blank" className="text-sm underline">Live Demo</a>
                  <a href={project.github} target="_blank" className="text-sm underline">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}