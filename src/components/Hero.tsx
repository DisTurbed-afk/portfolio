"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden"
    >
      {/* Abstract artwork - Main flowing shape */}
      <motion.svg
        style={{ y: y1, rotate }}
        className="absolute top-10 right-0 w-[600px] h-[600px] opacity-[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M 20 100 Q 60 20, 100 100 T 180 100"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M 20 120 Q 60 40, 100 120 T 180 120"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
        />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.3" fill="none" />
        <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="0.3" fill="none" />
      </motion.svg>

      {/* Abstract flowing curves - Left side */}
      <motion.svg
        style={{ y: y2 }}
        className="absolute bottom-20 -left-20 w-[500px] h-[500px] opacity-[0.05]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M 0 100 C 50 50, 150 150, 200 100"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          d="M 0 120 C 50 70, 150 170, 200 120"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          d="M 0 140 C 50 90, 150 190, 200 140"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </motion.svg>

      {/* Animated abstract blob */}
      <motion.div
        style={{ y: y3 }}
        className="absolute top-1/4 right-[15%] hidden lg:block"
      >
        <motion.svg
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-64 h-64 opacity-[0.08]"
          viewBox="0 0 200 200"
        >
          <path
            d="M 100 20 C 150 20, 180 50, 180 100 C 180 150, 150 180, 100 180 C 50 180, 20 150, 20 100 C 20 50, 50 20, 100 20"
            fill="currentColor"
          />
        </motion.svg>
      </motion.div>

      {/* Floating dots constellation */}
      <div className="absolute top-1/3 right-[25%] hidden md:block">
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-2 h-2 rounded-full bg-[#FF4D4D]"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 absolute top-8 left-6"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="w-1 h-1 rounded-full bg-foreground/30 absolute top-4 left-12"
        />
      </div>

      {/* Soft gradient orbs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D4CFC4] blur-3xl opacity-50"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-40 left-[5%] w-96 h-96 rounded-full bg-gradient-to-tr from-[#D4E4D4] to-[#C4D4C4] blur-3xl opacity-30"
      />

      {/* Main content */}
      <motion.div style={{ opacity }} className="max-w-6xl mx-auto w-full relative z-10">
        {/* Eyebrow text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm uppercase tracking-[0.3em] text-muted mb-6"
        >
          Software Engineer
        </motion.p>

        {/* Name with mixed typography */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight"
          >
            Shardul
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-foreground tracking-tight -mt-2"
          >
            Khadye
          </motion.h1>
        </div>

        {/* Tagline with character */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex items-center gap-4"
        >
          <span className="w-12 h-[1px] bg-foreground/30" />
          <p className="text-lg md:text-xl text-muted">
            Building systems that <span className="text-foreground font-medium">scale</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-base text-muted max-w-lg leading-relaxed"
        >
          3+ years crafting ML pipelines, real-time fraud systems, and production infrastructure
          at <span className="font-medium text-foreground">Meesho</span> & <span className="font-medium text-foreground">PhonePe</span>.
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex gap-4"
        >
          <a
            href="https://www.linkedin.com/in/shardul-k-9a9ab5125/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-3 rounded-full border border-foreground/20 hover:border-foreground transition-all duration-300 overflow-hidden"
            aria-label="LinkedIn"
          >
            <span className="absolute inset-0 bg-foreground scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
            <FaLinkedinIn size={18} className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300" />
          </a>
          <a
            href="https://www.instagram.com/shardulk.109/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-3 rounded-full border border-foreground/20 hover:border-foreground transition-all duration-300 overflow-hidden"
            aria-label="Instagram"
          >
            <span className="absolute inset-0 bg-foreground scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
            <FaInstagram size={18} className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="absolute bottom-12 left-6"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-muted rotate-90 origin-center translate-x-4">
              Scroll
            </span>
            <div className="w-[1px] h-12 bg-foreground/20" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative corner element */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.03]"
        viewBox="0 0 100 100"
      >
        <path d="M 100 0 L 100 100 L 0 100" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M 100 20 L 100 100 L 20 100" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M 100 40 L 100 100 L 40 100" stroke="currentColor" strokeWidth="0.5" fill="none" />
      </motion.svg>
    </section>
  );
}
