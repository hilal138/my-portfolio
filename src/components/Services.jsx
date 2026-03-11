export default function Services() {
  const services = [
    {
      title: "Full Stack Development",
      description: "Building scalable web applications using the MERN stack and Next.js.",
    },
    {
      title: "Backend Engineering",
      description: "Designing secure REST APIs, JWT authentication, and database architectures.",
    },
    {
      title: "Payment Integration",
      description: "Seamlessly integrating Razorpay for secure online transactions.",
    },
    {
      title: "Cloud Deployment",
      description: "Deploying and managing applications using AWS, Vercel, and Cloudinary.",
    },
  ];

  return (
    <section id="services" className="bg-[var(--color-main-bg)] px-4 py-20 relative transition-colors duration-500">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-10 px-2">
          <p className="text-[#c08457] font-bold tracking-[0.2em] uppercase text-[10px] mb-1">Expertise</p>
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Focus Areas</h2>
          <div className="h-0.5 w-6 bg-[#c08457] mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-4 md:p-6 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-lg hover:border-[#c08457]/40 transition-all duration-300 shadow-sm"
            >
              <div className="space-y-3">
                <h3 className="text-sm md:text-base font-bold text-[var(--color-text-primary)] group-hover:text-[#c08457] transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] md:text-xs text-[var(--color-text-secondary)] leading-relaxed group-hover:text-[var(--color-text-primary)] transition-colors">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}