"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Writing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="writing" className="py-32 px-6 relative overflow-hidden" ref={containerRef}>
      {/* Decorative elements */}
      <motion.svg
        style={{ y }}
        className="absolute top-10 -left-20 w-[300px] h-[300px] opacity-[0.04]"
        viewBox="0 0 200 200"
      >
        <path
          d="M 20 100 C 20 50, 50 20, 100 20 C 150 20, 180 50, 180 100 C 180 150, 150 180, 100 180 C 50 180, 20 150, 20 100"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M 40 100 C 40 60, 60 40, 100 40 C 140 40, 160 60, 160 100 C 160 140, 140 160, 100 160 C 60 160, 40 140, 40 100"
          stroke="currentColor"
          strokeWidth="0.3"
          fill="none"
        />
      </motion.svg>

      {/* Floating accent */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[20%] w-16 h-16 border border-foreground/5 rounded-full hidden lg:block"
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-muted">Writing</span>
            <span className="flex-1 h-[1px] bg-foreground/10 max-w-32" />
          </div>

          {/* Placeholder state with character */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="border border-foreground/10 rounded-2xl p-16 md:p-20 text-center relative overflow-hidden group hover:border-foreground/20 transition-colors duration-500">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.01] to-transparent" />

              {/* Decorative lines */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,10" />
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,10" />
              </svg>

              {/* Animated dots */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-8 w-2 h-2 rounded-full bg-[#FF4D4D]"
              />
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-8 left-8 w-1.5 h-1.5 rounded-full bg-foreground/30"
              />

              <div className="relative z-10">
                <p className="text-3xl md:text-4xl font-serif italic text-foreground/80">
                  Coming soon
                </p>
                <p className="text-muted mt-4 max-w-md mx-auto">
                  Perspectives on engineering, AI, and the craft of building things that matter.
                </p>

                {/* Decorative element */}
                <div className="mt-8 flex justify-center items-center gap-2">
                  <span className="w-8 h-[1px] bg-foreground/20" />
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-1.5 h-1.5 rounded-full border border-foreground/20"
                  />
                  <span className="w-8 h-[1px] bg-foreground/20" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom corner decoration */}
      <motion.svg
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 30]) }}
        className="absolute -bottom-10 -right-10 w-[200px] h-[200px] opacity-[0.03]"
        viewBox="0 0 100 100"
      >
        <path d="M 0 100 L 100 100 L 100 0" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M 20 100 L 100 100 L 100 20" stroke="currentColor" strokeWidth="0.3" fill="none" />
      </motion.svg>
    </section>
  );
}
