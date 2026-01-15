"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { useRef } from "react";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden" ref={containerRef}>
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-foreground/[0.02] to-foreground/[0.05]" />

      {/* Abstract decorative shapes */}
      <motion.svg
        style={{ y }}
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.03]"
        viewBox="0 0 200 200"
      >
        <circle cx="150" cy="50" r="80" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="50" r="60" stroke="currentColor" strokeWidth="0.3" fill="none" />
        <circle cx="150" cy="50" r="40" stroke="currentColor" strokeWidth="0.3" fill="none" />
      </motion.svg>

      <motion.svg
        style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 30]) }}
        className="absolute bottom-20 -left-20 w-[400px] h-[400px] opacity-[0.04]"
        viewBox="0 0 200 200"
      >
        <path
          d="M 0 100 Q 50 50, 100 100 T 200 100"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M 0 120 Q 50 70, 100 120 T 200 120"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M 0 140 Q 50 90, 100 140 T 200 140"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
      </motion.svg>

      {/* Floating accents */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-[15%] w-3 h-3 rounded-full bg-[#FF4D4D]/30 hidden lg:block"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 right-[25%] w-24 h-24 rounded-full bg-foreground/5 blur-xl hidden lg:block"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-20">
            <span className="text-sm uppercase tracking-[0.3em] text-muted">Contact</span>
            <span className="flex-1 h-[1px] bg-foreground/10 max-w-32" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-end">
            {/* Left - Big CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
                Got an idea?
                <br />
                <span className="font-serif italic">Let&apos;s talk.</span>
              </h2>

              <motion.a
                href="mailto:khadyeshardul@gmail.com"
                className="inline-block mt-8 group"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-xl md:text-2xl text-muted group-hover:text-foreground transition-colors">
                  khadyeshardul@gmail.com
                </span>
                <span className="block h-[1px] bg-foreground/30 group-hover:bg-foreground transition-colors mt-1" />
              </motion.a>
            </motion.div>

            {/* Right - Social links */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="lg:text-right"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
                Find me on
              </p>

              <div className="flex gap-4 lg:justify-end">
                <a
                  href="https://www.linkedin.com/in/shardul-k-9a9ab5125/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-full border border-foreground/20 hover:border-foreground transition-all duration-300 overflow-hidden"
                  aria-label="LinkedIn"
                >
                  <span className="absolute inset-0 bg-foreground scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                  <FaLinkedinIn
                    size={20}
                    className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300"
                  />
                </a>
                <a
                  href="https://www.instagram.com/shardulk.109/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-full border border-foreground/20 hover:border-foreground transition-all duration-300 overflow-hidden"
                  aria-label="Instagram"
                >
                  <span className="absolute inset-0 bg-foreground scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                  <FaInstagram
                    size={20}
                    className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-32 pt-8 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Shardul Khadye
          </p>
          <p className="text-sm text-muted flex items-center gap-2">
            Built with <span className="font-serif italic">care</span>
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block w-1 h-1 rounded-full bg-[#FF4D4D]"
            />
            Next.js
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
