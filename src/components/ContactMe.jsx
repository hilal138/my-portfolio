import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaGithub, FaTelegram, FaInstagram, FaDiscord } from "react-icons/fa";

export default function ContactMe() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

emailjs.sendForm(
  import.meta.env.VITE_EMAILJS_SERVICE_ID, 
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID, 
  form.current, 
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)
    .then((result) => {
        console.log(result.text);
        alert("Email sent successfully!");
        e.target.reset(); 
    }, (error) => {
        console.log(error.text);
        alert("Failed to send email. Please try again.");
    });
  };

  const inputStyles = "w-full bg-[var(--color-main-bg)] border border-[var(--color-border)] rounded-lg px-4 py-2.5 text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[#c08457]/50 transition-all placeholder:text-[var(--color-text-secondary)] autofill:shadow-[inset_0_0_0px_1000px_var(--color-main-bg)] autofill:text-fill-[var(--color-text-primary)]";

  return (
    <section id="contact" className="bg-[var(--color-main-bg)] px-6 py-20 transition-colors duration-500">
      <div className="max-w-2xl mx-auto bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-2xl p-8 shadow-2xl">
        
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">
            Contact <span className="text-[#c08457]">Me</span>
          </h2>
          <div className="h-0.5 w-6 bg-[#c08457] mx-auto mt-2 rounded-full"></div>
        </div>

        {/* Form handling using EmailJS with direct mapping to your template variables */}
        <form ref={form} onSubmit={sendEmail} className="grid grid-cols-2 gap-4">
          <input type="text" name="name" id="name" placeholder="Name" required className={inputStyles} />
          <input type="email" name="email" id="email" placeholder="Your Email" required className={inputStyles} />

          <input type="tel" name="number" id="number" placeholder="Phone" className={inputStyles} />
          <input type="text" name="subject" id="subject" placeholder="Subject" className={inputStyles} />

          <textarea 
            name="message"
            id="message"
            rows="4" 
            placeholder="Your Message" 
            required
            className={`${inputStyles} col-span-2 resize-none`}
          ></textarea>

          <div className="col-span-2 pt-2">
            <button type="submit" className="w-full bg-[#c08457] text-black font-bold py-3 rounded-lg hover:bg-[#b8734a] transition-all text-xs uppercase tracking-[0.2em]">
              Send Message
            </button>
          </div>
        </form>

        {/* Professional Social Links updated from your profile */}
        <div className="mt-8 pt-8 border-t border-[var(--color-border)] flex flex-wrap justify-center gap-6 md:gap-8">
          <a href="https://www.linkedin.com/in/hilal-sheikh" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[#c08457] transition-all transform hover:scale-110">
            <FaLinkedin size={22} />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[#c08457] transition-all transform hover:scale-110">
            <FaGithub size={22} />
          </a>
          <a href="https://www.instagram.com/___hilal138" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[#c08457] transition-all transform hover:scale-110">
            <FaInstagram size={22} />
          </a>
          <a href="https://t.me/hilal1380" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[#c08457] transition-all transform hover:scale-110">
            <FaTelegram size={22} />
          </a>
          <a href="https://discord.com/users/hilal_31514" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[#c08457] transition-all transform hover:scale-110">
            <FaDiscord size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}