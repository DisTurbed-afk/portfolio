"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Placeholder data - replace images with actual ones later
const hobbies = [
  {
    id: 1,
    caption: "Rave nights",
    category: "Music",
    color: "#FF4D4D",
  },
  {
    id: 2,
    caption: "Summit views",
    category: "Hiking",
    color: "#4DA6FF",
  },
  {
    id: 3,
    caption: "Clutch plays",
    category: "Counter Strike",
    color: "#FFB84D",
  },
  {
    id: 4,
    caption: "Growing magic",
    category: "Mycology",
    color: "#7B68EE",
  },
  {
    id: 5,
    caption: "Leg day",
    category: "Lifting",
    color: "#4DFF88",
  },
  {
    id: 6,
    caption: "Finding stillness",
    category: "Meditation",
    color: "#E8E4DC",
  },
];

export default function Hobbies() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="py-32 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-muted">
            Beyond Code
          </span>
          <span className="flex-1 h-[1px] bg-foreground/10 max-w-32" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl mb-12 max-w-xl"
        >
          When I&apos;m not shipping code, you&apos;ll find me{" "}
          <span className="font-serif italic">exploring</span> other dimensions.
        </motion.p>
      </div>

      {/* Horizontal scroll gallery */}
      <motion.div
        style={{ x }}
        className="flex gap-5 px-6 pb-4"
      >
        {hobbies.map((hobby, index) => (
          <motion.div
            key={hobby.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 group cursor-pointer"
          >
            <div
              className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
              style={{ backgroundColor: `${hobby.color}15` }}
            >
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${hobby.color}40 0%, transparent 100%)`,
                }}
              />

              {/* Category label */}
              <div className="absolute top-4 left-4">
                <span
                  className="text-xs uppercase tracking-widest px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: `${hobby.color}20`,
                    color: hobby.color,
                  }}
                >
                  {hobby.category}
                </span>
              </div>

              {/* Placeholder for image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl opacity-20">
                  {hobby.category === "Music" && "🎵"}
                  {hobby.category === "Hiking" && "⛰️"}
                  {hobby.category === "Counter Strike" && "🎮"}
                  {hobby.category === "Mycology" && "🍄"}
                  {hobby.category === "Lifting" && "🏋️"}
                  {hobby.category === "Meditation" && "🧘"}
                </span>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/20 to-transparent">
                <p className="text-foreground font-medium">{hobby.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add more card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: hobbies.length * 0.1 }}
          viewport={{ once: true }}
          className="flex-shrink-0"
        >
          <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl border-2 border-dashed border-foreground/10 flex items-center justify-center text-muted hover:border-foreground/20 transition-colors cursor-pointer">
            <span className="text-sm">More coming...</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 mt-8"
      >
        <p className="text-sm text-muted flex items-center gap-2">
          <span>←</span>
          <span>Drag to explore</span>
          <span>→</span>
        </p>
      </motion.div>
    </section>
  );
}
