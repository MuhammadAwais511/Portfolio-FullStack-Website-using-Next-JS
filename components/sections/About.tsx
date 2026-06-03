"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useRef } from "react";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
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
      className={`${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        {/* Left Column - About Text */}
        <div className="space-y-8">
          <SectionHeading title="About Me" subtitle="Who I am" />
          
          <TiltCard>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="group relative space-y-6 rounded-3xl border border-(--border) bg-(--surface) p-8 cursor-default"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 3D Shadow Layer */}
              <div 
                className="absolute inset-0 rounded-3xl bg-linear-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{ transform: "translateZ(-10px)" }}
              />
              
              {/* Glow Effect */}
              <div 
                className="absolute -inset-2 rounded-3xl bg-linear-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"
                style={{ transform: "translateZ(-20px)" }}
              />
              
              {/* Content with 3D transform */}
              <div style={{ transform: "translateZ(20px)" }}>
                <p className="text-lg leading-8 text-(--muted) transition-colors duration-300 group-hover:text-(--text)">
                  I am a developer focused on crafting refined digital experiences with strong performance foundations. I enjoy turning ideas into polished, production-ready products using modern frameworks and clean design.
                </p>
              </div>
              
              <div style={{ transform: "translateZ(15px)" }}>
                <p className="text-lg leading-8 text-(--muted) transition-colors duration-300 group-hover:text-(--text)">
                  My background includes building responsive web apps, dashboards, and design systems that feel fast, intuitive, and reliable across devices.
                </p>
              </div>
              
              {/* Subtle bottom highlight bar */}
              <div 
                className="absolute bottom-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{ transform: "translateZ(5px)" }}
              />
            </motion.div>
          </TiltCard>
        </div>

        {/* Right Column - Info Cards */}
        <TiltCard className="perspective-1000">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-4xl border border-(--border) bg-(--surface) p-1 cursor-default"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Outer glow */}
            <div 
              className="absolute -inset-1 rounded-4xl bg-linear-to-br from-blue-500/20 via-purple-500/10 to-blue-500/20 opacity-0 group-hover:opacity-100 blur-md transition-all duration-700"
              style={{ transform: "translateZ(-30px)" }}
            />
            
            {/* Inner content */}
            <div 
              className="relative space-y-8 rounded-[1.85rem] bg-(--surface) px-8 py-10"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Floating highlight */}
              <div 
                className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-blue-500/10 to-transparent rounded-bl-[5rem] opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{ transform: "translateZ(40px)" }}
              />
              
              <div style={{ transform: "translateZ(30px)" }}>
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-200/90 group-hover:text-sky-200 transition-colors duration-300">
                    Maturity & quality
                  </p>
                  <h2 className="text-3xl font-semibold text-(--text) transition-transform duration-300 group-hover:translate-z-2">
                    A clean, professional approach to every build.
                  </h2>
                  <p className="text-(--muted) transition-colors duration-300 group-hover:text-(--text)/80">
                    I focus on strong information hierarchy, consistent visuals, and a polished user experience that inspires confidence.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2" style={{ transform: "translateZ(20px)" }}>
                <div className="group/card rounded-3xl bg-(--card) p-6 transition-all duration-300 hover:bg-(--card)/80 hover:shadow-lg">
                  <p className="text-sm uppercase tracking-[0.35em] text-(--muted) transition-colors duration-300 group-hover/card:text-blue-400">
                    Location
                  </p>
                  <p className="mt-3 text-base text-(--text) transition-all duration-300 group-hover/card:font-semibold">
                    Remote / Worldwide
                  </p>
                </div>
                
                <div className="group/card rounded-3xl bg-(--card) p-6 transition-all duration-300 hover:bg-(--card)/80 hover:shadow-lg">
                  <p className="text-sm uppercase tracking-[0.35em] text-(--muted) transition-colors duration-300 group-hover/card:text-blue-400">
                    Focus
                  </p>
                  <p className="mt-3 text-base text-(--text) transition-all duration-300 group-hover/card:font-semibold">
                    Web apps · UI/UX · APIs · Performance
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </TiltCard>
      </div>
    </section>
  );
}