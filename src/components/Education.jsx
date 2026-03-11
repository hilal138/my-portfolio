export default function Education() {
  const eduData = [
    {
      year: "2023 – 2027",
      degree: "Bachelor of Technology (B.Tech)",
      major: "Computer Science Engineering",
      inst: "Zakir Hussain College of Engineering and Technology, AMU",
      
    },
    {
      year: "2021",
      degree: "10+2 (Science)",
      major: "Secondary Education",
      inst: "Govt. Boys Higher Secondary School Unisoo, J&K",
      
    }
  ];

  return (
    <section id="education" className="min-h-screen bg-[var(--color-main-bg)] px-6 py-24 transition-colors duration-500">
      <div className="max-w-6xl mx-auto text-[var(--color-text-primary)] space-y-12">

        {/* Heading */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">
            My <span className="text-[#c08457]">Education</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            My academic background that forms the foundation of my technical skills.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {eduData.map((edu, idx) => (
            <div key={idx} className="relative overflow-hidden border border-[#c08457] rounded-xl p-8 group bg-[var(--color-card-bg)] shadow-sm">

              {/* Hover Background - Slips up on hover */}
              <div
                className="absolute inset-0 
                           bg-[#c08457]
                           translate-y-full
                           group-hover:translate-y-0
                           transition-transform duration-500 ease-in-out
                           z-0"
              ></div>

              {/* Content */}
              <div
                className="relative z-10 transition-colors duration-500
                           group-hover:text-black"
              >
                <p className="text-sm mb-2 font-medium">
                  {edu.year} 
                </p>

                <h3 className="text-xl font-semibold mb-1">
                  {edu.degree} 
                </h3>

                <p className="text-[#c08457] font-medium mb-3 group-hover:text-black">
                  {edu.major} 
                </p>

                <p className="leading-relaxed text-sm">
                  {edu.inst} 
                </p>
                
                <p className="text-xs mt-2 font-bold italic">
                  {edu.extra} 
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}