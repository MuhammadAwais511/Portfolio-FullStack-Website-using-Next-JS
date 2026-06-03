"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/lib/data";
import { useRef } from "react";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  
  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function AnimatedProgressBar({ skill, index }: { skill: string; index: number }) {
  const percentages = [92, 88, 95, 90, 87, 93, 89, 91];
  const percentage = percentages[index % percentages.length];
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group/skill"
    >
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-(--muted) group-hover/skill:text-(--text) transition-colors duration-300">
          {skill}
        </span>
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
          className="text-xs font-medium text-sky-400 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
        >
          {percentage}%
        </motion.span>
      </div>
      
      <div className="relative h-2 overflow-hidden rounded-full bg-(--border)/50">
        {/* Background shimmer */}
        <div className="absolute inset-0 bg-linear-to-r from-sky-500/5 to-blue-500/5 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300" />
        
        {/* Progress bar */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3 + index * 0.1,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="relative h-full rounded-full overflow-hidden"
        >
          {/* Gradient fill */}
          <div className="absolute inset-0 bg-linear-to-r from-sky-400 via-sky-500 to-blue-500" />
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          
          {/* Glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 bg-linear-to-r from-sky-300 to-blue-400 blur-sm" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-200 bg-linear-to-b from-sky-500/5 to-transparent rounded-full blur-3xl -z-10" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading title="Skills" subtitle="What I work with" />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, categoryIndex) => (
            <TiltCard key={skill.category}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="group relative rounded-3xl border border-(--border) bg-(--surface) p-6 cursor-default"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3D Shadow layer */}
                <div
                  className="absolute inset-0 rounded-3xl bg-linear-to-br from-sky-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ transform: "translateZ(-10px)" }}
                />
                
                {/* Outer glow */}
                <div
                  className="absolute -inset-1 rounded-3xl bg-linear-to-r from-sky-500/10 via-blue-500/10 to-sky-500/10 opacity-0 group-hover:opacity-100 blur-lg transition-all duration-700"
                  style={{ transform: "translateZ(-20px)" }}
                />
                
                {/* Category header with icon area */}
                <div className="flex items-center gap-3 mb-6" style={{ transform: "translateZ(30px)" }}>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-sky-500/20 to-blue-500/20 flex items-center justify-center">
                      <div className="w-5 h-5 rounded-md bg-linear-to-br from-sky-400 to-blue-500" />
                    </div>
                    {/* Pulse effect */}
                    <div className="absolute inset-0 rounded-xl bg-sky-500/30 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-(--text) group-hover:text-sky-200 transition-colors duration-300">
                      {skill.category}
                    </h3>
                    <p className="text-xs text-(--muted) mt-0.5">
                      {skill.items.length} skills
                    </p>
                  </div>
                </div>
                
                {/* Skills list */}
                <div style={{ transform: "translateZ(20px)" }}>
                  <div className="space-y-5">
                    {skill.items.map((item, index) => (
                      <AnimatedProgressBar key={item} skill={item} index={index} />
                    ))}
                  </div>
                </div>
                
                {/* Hover overlay gradient */}
                <div
                  className="absolute inset-0 rounded-3xl bg-linear-to-t from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ transform: "translateZ(15px)" }}
                />
                
                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 bg-linear-to-bl from-sky-500/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ transform: "translateZ(40px)" }}
                />
                
                {/* Bottom border glow */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-sky-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ transform: "translateZ(25px)" }}
                />
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}