export default function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["C++", "Python", "JavaScript"],
    },
    {
      title: "Frontend",
      skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "RBAC"],
    },
    {
      title: "Cloud & Tools",
      skills: ["AWS", "Vercel", "Cloudinary", "Razorpay", "Git", "Postman"],
    },
    {
      title: "Core CS",
      skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks"],
    },
  ];

  return (
    <section id="skills" className="min-h-screen bg-[var(--color-main-bg)] px-6 py-32 transition-colors duration-500">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-5xl font-bold text-[var(--color-text-primary)]">
            Technical <span className="text-[#c08457]">Expertise</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto text-lg">
            A comprehensive overview of the tools I use to build robust digital solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="p-8 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-3xl hover:border-[#c08457]/30 transition-all duration-500 group shadow-sm"
            >
              <h3 className="text-xl font-bold text-[#c08457] mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#c08457]/50"></span>
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">
                    <div className="w-1.5 h-1.5 bg-[#c08457] rounded-full"></div>
                    <span className="text-sm font-medium tracking-wide">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}