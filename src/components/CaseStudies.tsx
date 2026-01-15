"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const caseStudies = [
  {
    number: "01",
    title: "Real-Time Fraud Detection",
    company: "Meesho",
    description:
      "Built and owned the real-time RTO & reimbursement fraud detection pipeline using ML inference + rules engine. Blocked risky COD/return orders before they could cause damage.",
    metrics: [
      { label: "Orders/Day", value: "4.5M" },
      { label: "Cost Savings", value: "$0.06/order" },
    ],
    tech: ["Python", "Kubernetes", "Redis", "ML"],
  },
  {
    number: "02",
    title: "AI-Powered Dispute Resolution",
    company: "Meesho",
    description:
      "Integrated GPT-4 Vision for automated seller dispute resolution. The system analyzes product images and determines validity, significantly reducing manual review workload.",
    metrics: [
      { label: "Precision", value: "80%" },
      { label: "Recall", value: "90%" },
    ],
    tech: ["GPT-4 Vision", "Python", "FastAPI"],
  },
  {
    number: "03",
    title: "Real-Time ML Pipeline",
    company: "Meesho",
    description:
      "Migrated PyTorch/TensorFlow models from batch to real-time serving. Led the AWS to GCP infrastructure migration for the entire data science stack.",
    metrics: [
      { label: "Before", value: "20 min" },
      { label: "After", value: "<10s" },
    ],
    tech: ["PyTorch", "TensorFlow", "GCP"],
  },
];

export default function CaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="work"
      className="py-32 px-6 bg-foreground text-[#F5F3EF] relative overflow-hidden"
      ref={containerRef}
    >
      {/* Top decorative wave */}
      <svg
        className="absolute top-0 left-0 w-full h-24 opacity-[0.05] rotate-180"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>

      {/* Abstract grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Flowing curves decoration */}
      <motion.svg
        style={{ y }}
        className="absolute top-20 -right-40 w-[800px] h-[800px] opacity-[0.03]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="50" stroke="white" strokeWidth="0.3" />
        <path
          d="M 10 100 Q 55 50, 100 100 T 190 100"
          stroke="white"
          strokeWidth="0.5"
        />
        <path
          d="M 10 120 Q 55 70, 100 120 T 190 120"
          stroke="white"
          strokeWidth="0.5"
        />
      </motion.svg>

      {/* Decorative number */}
      <motion.span
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
        className="absolute top-32 left-10 text-[15rem] font-serif font-bold text-white/[0.02] select-none pointer-events-none hidden lg:block"
      >
        02
      </motion.span>

      {/* Floating accent dots */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[10%] w-32 h-32 rounded-full bg-[#FF4D4D]/10 blur-2xl"
      />
      <motion.div
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-[5%] w-48 h-48 rounded-full bg-white/5 blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-20">
          <span className="text-sm uppercase tracking-[0.3em] text-white/50">
            Selected Work
          </span>
          <span className="flex-1 h-[1px] bg-white/10 max-w-32" />
        </div>

        {/* Case studies */}
        <div className="space-y-32">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              viewport={{ once: true, margin: "-100px" }}
              className="group"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Number + Title */}
                <div className="lg:col-span-6">
                  <span className="text-sm text-white/30 font-mono">
                    {study.number}
                  </span>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif italic mt-2 mb-4 group-hover:translate-x-2 transition-transform duration-500">
                    {study.title}
                  </h3>
                  <span className="text-sm uppercase tracking-widest text-white/40">
                    {study.company}
                  </span>
                  <p className="text-white/60 leading-relaxed mt-6 max-w-md">
                    {study.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {study.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1.5 rounded-full border border-white/20 text-white/50 hover:border-white/40 hover:text-white/70 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="lg:col-span-5 lg:col-start-8 flex gap-12 lg:gap-16 lg:justify-end lg:pt-12">
                  {study.metrics.map((metric, i) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.3 + i * 0.1,
                      }}
                      viewport={{ once: true }}
                    >
                      <div className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                        {metric.value}
                      </div>
                      <div className="text-sm text-white/40 mt-2 uppercase tracking-wider">
                        {metric.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Divider with decoration */}
              {index < caseStudies.length - 1 && (
                <div className="mt-20 relative">
                  <div className="h-[1px] bg-white/10" />
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/20"
                  />
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom abstract shape */}
      <motion.svg
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] opacity-[0.03]"
        viewBox="0 0 200 200"
      >
        <path
          d="M 100 10 L 190 100 L 100 190 L 10 100 Z"
          stroke="white"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M 100 30 L 170 100 L 100 170 L 30 100 Z"
          stroke="white"
          strokeWidth="0.3"
          fill="none"
        />
      </motion.svg>
    </section>
  );
}
