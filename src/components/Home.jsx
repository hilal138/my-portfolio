import { useEffect, useState } from "react";
import profileImg from "../assets/picofme.jpg";

const roles = [
  {
    title: "Full Stack Developer",
    desc: "I build scalable applications using Next.js, Node.js, and MongoDB with a focus on high-integrity digital products.",
  },
  {
    title: "AMU Hackathon 2026 Winner",
    desc: "Recognized for technical excellence and innovative problem-solving in a competitive university environment.",
  },
  {
    title: "Problem Solver",
    desc: "Solved 500+ Data Structures and Algorithms problems on LeetCode and GeeksforGeeks.",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen pt-20 bg-[var(--color-main-bg)] flex items-center justify-center px-6">
      <div className="max-w-3xl text-center text-[var(--color-text-primary)] space-y-4">
        <div className="flex justify-center">
          <img src={profileImg} alt="Hilal Ahmad Sheikh" className="w-30 h-40 object-cover rounded-xl border border-[#c08457] shadow-lg" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">Hilal Ahmad Sheikh</h1>
        <div className="h-6 overflow-hidden">
          <p key={roles[index].title} className="uppercase tracking-[4px] text-sm text-[#c08457] animate-roleChange">{roles[index].title}</p>
        </div>
        <p key={roles[index].desc} className="text-[var(--color-text-secondary)] leading-relaxed max-w-xl mx-auto animate-descChange">{roles[index].desc}</p>
        <div className="w-20 h-[2px] bg-[#c08457] mx-auto"></div>
        <div className="flex justify-center gap-4 pt-1">
<a 
  href="https://drive.google.com/file/d/1kQn2lx51y0uvzzNYGEgXebo8JR20qy7c/view?usp=drive_link" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <button className="px-6 py-2 bg-[#c08457] text-black rounded-full hover:bg-[#b8734a] transition font-bold">
    Download CV
  </button>
</a>         
 <a href="#projects" className="px-6 py-2 border border-[#c08457] text-[#c08457] rounded-full hover:bg-[#c08457] hover:text-black transition font-medium">My Work</a>
        </div>
      </div>
    </section>
  );
}