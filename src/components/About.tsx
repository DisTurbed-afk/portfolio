"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const pathLength = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden" ref={containerRef}>
      {/* Decorative flowing line that animates on scroll */}
      <motion.svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0 20 Q 25 40, 50 20 T 100 30"
          stroke="currentColor"
          strokeWidth="0.1"
          fill="none"
          className="opacity-[0.08]"
          style={{ pathLength }}
        />
      </motion.svg>

      {/* Decorative number */}
      <motion.span
        style={{ y }}
        className="absolute top-20 right-10 text-[20rem] font-serif font-bold text-foreground/[0.02] select-none pointer-events-none hidden lg:block"
      >
        01
      </motion.span>

      {/* Abstract shape top right */}
      <motion.svg
        style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
        className="absolute -top-20 -right-20 w-[400px] h-[400px] opacity-[0.04]"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.3" fill="none" />
        <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.3" fill="none" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="0.3" />
        <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="0.3" />
      </motion.svg>

      {/* Floating dot accent */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-[15%] w-3 h-3 rounded-full bg-[#FF4D4D]/40 hidden lg:block"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section label */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-muted">About</span>
            <span className="flex-1 h-[1px] bg-foreground/10 max-w-32" />
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left column - Big statement */}
            <div className="lg:col-span-5">
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl leading-tight"
              >
                I build{" "}
                <span className="font-serif italic">production systems</span>{" "}
                that handle millions of transactions{" "}
                <span className="text-muted">daily.</span>
              </motion.h2>
            </div>

            {/* Right column - Details */}
            <div className="lg:col-span-6 lg:col-start-7 space-y-8">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-muted leading-relaxed"
              >
                Started at <span className="text-foreground">BITS Pilani</span>, then cut my teeth on IoT systems at SmartIAM — building APIs and real-time pipelines for construction site monitoring.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-muted leading-relaxed"
              >
                Spent 2+ years at <span className="text-foreground">Meesho</span> owning fraud detection systems at 4.5M orders/day scale. Built ML inference pipelines, integrated GPT-4 Vision for dispute resolution, and led a major AWS to GCP migration.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-muted leading-relaxed"
              >
                At <span className="text-foreground">PhonePe</span>, worked on LLM-powered attribute extraction and catalog workflows. Now building agentic AI systems for accounting automation.
              </motion.p>

              {/* Quick stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="flex gap-12 pt-8 border-t border-foreground/10"
              >
                <div>
                  <div className="text-3xl font-serif">3+</div>
                  <div className="text-sm text-muted mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-serif">4.5M</div>
                  <div className="text-sm text-muted mt-1">Orders/Day Scale</div>
                </div>
                <div>
                  <div className="text-3xl font-serif">2</div>
                  <div className="text-sm text-muted mt-1">Unicorn Startups</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom decorative wave */}
      <svg
        className="absolute bottom-0 left-0 w-full h-24 opacity-[0.03]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
