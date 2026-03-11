import { useEffect, useState } from "react";

export default function Welcome({ onFinish }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 2500);
    const finishTimer = setTimeout(() => onFinish(), 3000);
    return () => {
      clearTimeout(timer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-50 bg-[#0a0a0a] flex items-center justify-center transition-opacity duration-500 ${fade ? "opacity-0" : "opacity-100"}`}>
      <div className="text-center space-y-5">
        <h1 className="text-3xl md:text-5xl font-semibold text-[#f5f5f5]">
          Welcome to my portfolio
        </h1>
        <div className="w-20 h-[2px] bg-[#c08457] mx-auto"></div>
        <p className="text-sm uppercase tracking-[3px] text-[#c08457]">
          Hilal Ahmad Sheikh • AMU Hackathon 2026 Winner
        </p>
      </div>
    </div>
  );
}