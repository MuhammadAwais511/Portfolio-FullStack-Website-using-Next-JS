"use client";

import type { MouseEvent, ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Mail, ArrowRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-24">
      {/* Enhanced background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(56,189,248,0.12),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.1),transparent_35%),radial-gradient(circle_at_40%_90%,rgba(56,189,248,0.08),transparent_30%)]" />
      
      {/* Animated gradient orb */}
      <motion.div
        className="absolute top-20 -right-20 h-96 w-96 rounded-full bg-linear-to-r from-sky-500/20 to-purple-600/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-linear-to-r from-purple-500/20 to-pink-500/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-sky-400/20 to-purple-600/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-500 backdrop-blur-sm"
            >
              <Code2 className="h-3.5 w-3.5" />
              Full Stack Developer
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl font-bold tracking-tight text-(--text) sm:text-6xl lg:text-7xl"
            >
              <span className="bg-linear-to-r from-sky-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                Architecting intelligence
              </span>
              <br />
              at scale
            </motion.h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl text-lg leading-8 text-(--muted)"
          >
            I build fast, modern websites, dashboards, and interfaces using Next.js, TypeScript, and clean UI systems. 
            Every project is designed to feel reliable, professional, and easy to use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects">
              <Button className="group relative overflow-hidden bg-linear-to-r from-sky-500 to-sky-600 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="#contact">
              <Button 
                variant="secondary" 
                className="border-(--border) bg-(--surface) text-(--text) transition-all duration-300 hover:border-sky-500/50 hover:bg-sky-500/10"
              >
                Work With Me
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="group rounded-3xl border border-(--border) bg-(--surface)/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:shadow-lg hover:shadow-sky-500/10">
              <div className="flex items-center gap-3 text-sky-300">
                <div className="rounded-xl bg-sky-400/10 p-2">
                  <Briefcase className="h-5 w-5" />
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-sky-200">Experience</span>
              </div>
              <p className="mt-4 text-xl font-semibold text-(--text)">
                2+ years developing <span className="text-sky-300">user-first</span> web applications.
              </p>
            </div>
            
            <div className="group rounded-3xl border border-(--border) bg-(--surface)/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10">
              <div className="flex items-center gap-3 text-purple-300">
                <div className="rounded-xl bg-purple-400/10 p-2">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-purple-200">Availability</span>
              </div>
              <p className="mt-4 text-xl font-semibold text-(--text)">
                Open to <span className="text-purple-300">freelance</span> and long-term product work.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* 3D Tilt Card Component */}
        <TiltCard>
          <div className="relative overflow-hidden rounded-4xl border border-(--border) bg-(--surface) p-1 shadow-2xl shadow-(color:--border)">
            <div className="overflow-hidden rounded-[1.75rem] bg-linear-to-br from-[#0f172a] to-[#1e293b]">
              {/* Animated overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-tr from-sky-500/10 via-transparent to-purple-600/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Profile Image Container */}
              <div className="group relative mx-auto w-full max-w-md lg:max-w-none">
  {/* Main container with responsive padding and max-width */}
  <div className="relative aspect-4/3 sm:aspect-3/4 md:aspect-4/3 w-full overflow-hidden rounded-2xl sm:rounded-[1.75rem] shadow-2xl shadow-blue-500/10">
    
    {/* Multiple gradient overlays for depth */}
    <div className="absolute inset-0 z-10">
      {/* Top fade for text readability if needed */}
      <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-[#0f172a]/20 to-transparent" />
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent" />
      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-linear-to-tr from-[#0f172a]/10 via-transparent to-blue-500/10" />
    </div>

    {/* Image container */}
    <div className="relative h-full w-full">
      <Image
        src="/mypic2.jpg"
        alt="Professional portrait"
        fill
        className="object-cover object-top transition-all duration-500 ease-out group-hover:scale-105 group-hover:brightness-110"
        priority
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 40vw, 35vw"
      />
    </div>

    {/* Decorative border effects */}
    <div className="absolute inset-0 rounded-2xl sm:rounded-[1.75rem] ring-1 ring-inset ring-white/10 z-20" />
    <div className="absolute inset-0 rounded-2xl sm:rounded-[1.75rem] ring-1 ring-inset ring-blue-500/5 group-hover:ring-blue-500/20 transition-all duration-500 z-20" />
    
    {/* Corner accent */}
    <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-blue-500/20 to-transparent rounded-bl-3xl z-20" />
    <div className="absolute bottom-0 left-0 w-20 h-20 bg-linear-to-tr from-blue-500/20 to-transparent rounded-tr-3xl z-20" />
    
    {/* Hover overlay with subtle content */}
    <div className="absolute inset-0 z-30 flex items-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs sm:text-sm text-white font-medium">
          Professional Portrait
        </span>
      </div>
    </div>
  </div>

  {/* Optional: Decorative elements outside the container */}
  <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -z-10" />
  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -z-10" />
</div>
            </div>
            
            <div className="space-y-3 p-8">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                <p className="text-xs uppercase tracking-[0.35em] text-sky-200/90 font-semibold">
                  Agentic AI Engineer
                </p>
              </div>
              <h2 className="text-3xl font-semibold text-(--text) leading-tight">
                A strong visual identity for your next web product.
              </h2>
              <p className="text-(--muted) leading-relaxed">
                Clean interfaces, fast delivery, and professional polish across desktop and mobile.
              </p>
              
              {/* Decorative element */}
              <div className="pt-4">
                <div className="flex items-center gap-2 text-sm text-sky-300/60">
                  <span className="h-px flex-1 bg-linear-to-r from-sky-500/20 to-transparent" />
                  <span>Featured Work</span>
                  <span className="h-px flex-1 bg-linear-to-l from-sky-500/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

// 3D Tilt Component
const TiltCard = ({ children }: { children: ReactNode }) => {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };
  
  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: 'transform 0.1s ease-out',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Glow effect behind the card */}
      <div className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-r from-sky-500/20 to-purple-600/20 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
      
      {children}
    </motion.div>
  );
};