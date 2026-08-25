"use client";

import React, { useState } from "react";
import ProjectCard from "@/src/components/ProjectCard";
import ContactForm from "@/src/components/ContactForm";
import {
  Terminal, Code, Database, Layout, Server, Cpu,
  Download, Mail, Phone, Briefcase, GraduationCap,
  ArrowRight, Zap, Globe, Award, User
} from "lucide-react";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = [
    {
      title: "ERP Machines Maintenance AI",
      description: "AI chatbot-driven machine maintenance system to automate fault detection and scheduling. Built intelligent tracking and reporting features reducing manual intervention.",
      tags: ["React.js", "Next.js", "PostgreSQL", "AI/Chatbot"],
      link: "#",
      icon: <Cpu className="w-5 h-5" />,
      categories: ["ai", "erp"],
    },
    {
      title: "ERP Machine Maintenance System",
      description: "Full-stack machine maintenance tracking app for managing service schedules and work orders. Built automated report generation enabling informed decision-making.",
      tags: ["React.js", "C#.NET", "Oracle"],
      link: "#",
      icon: <Server className="w-5 h-5" />,
      categories: ["erp"],
    },
    {
      title: "ERP Varna Dyeing Management",
      description: "Dyeing process management app to streamline production workflows and batch tracking. Created real-time monitoring dashboard with dynamic data visualization.",
      tags: ["React.js", "C#.NET", "PostgreSQL"],
      link: "#",
      icon: <Database className="w-5 h-5" />,
      categories: ["erp"],
    },
    {
      title: "Sky Collection Dashboard",
      description: "Responsive admin dashboard with analytics, KPI metrics, and automated reports. Integrated RESTful APIs with dynamic data visualization for live insights.",
      tags: ["React.js", "C#.NET", "REST API", "Tailwind CSS"],
      link: "#",
      icon: <Layout className="w-5 h-5" />,
      categories: ["web"],
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce app with product catalog, cart, and order management. Implemented secure authentication and role-based access control.",
      tags: [".NET MVC", "C#", "PostgreSQL"],
      link: "#",
      icon: <Globe className="w-5 h-5" />,
      categories: ["web"],
    },
  ];

  const filterTabs = [
    { id: "all", name: "All Projects" },
    { id: "erp", name: "ERP Systems" },
    { id: "ai", name: "AI & Automation" },
    { id: "web", name: "Web Apps" },
  ];

  const skillCategories = [
    { category: "Frontend", dot: "bg-sky-400", badgeClass: "bg-sky-50 text-sky-700 border-sky-200", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"] },
    { category: "Backend",  dot: "bg-emerald-400", badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200", skills: ["C#", ".NET", "Node.js", "REST API"] },
    { category: "Database", dot: "bg-amber-400", badgeClass: "bg-amber-50 text-amber-700 border-amber-200", skills: ["MySQL", "PostgreSQL", "Oracle"] },
    { category: "Tools",    dot: "bg-violet-400", badgeClass: "bg-violet-50 text-violet-700 border-violet-200", skills: ["Git", "GitHub", "VS Code"] },
  ];

  const stats = [
    { label: "Year Experience", value: "1+", icon: <Award className="w-5 h-5" /> },
    { label: "Projects Built",  value: "5+", icon: <Zap className="w-5 h-5" /> },
    { label: "Tech Stack",      value: "10+", icon: <Code className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen">

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-20 -left-32 w-[600px] h-[600px] bg-brand-300/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] bg-teal-300/20 rounded-full blur-[120px] animate-blob animation-delay-2000" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12">
          
          {/* LEFT: Hero Info (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border border-brand-200/50 dark:border-brand-700/30 shadow-sm mb-8 opacity-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              <span className="text-xs font-semibold text-brand-700 dark:text-brand-300">Open to new opportunities</span>
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7.5xl font-black tracking-tight leading-none mb-6 opacity-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <span className="text-slate-900 dark:text-white">Anjana</span>
              {" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-teal-400 to-brand-600">A</span>
              </span>
            </h1>

            {/* Role */}
            <div className="flex items-center gap-3 mb-6 opacity-0 animate-slide-up" style={{ animationDelay: "300ms" }}>
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-brand-400 lg:hidden" />
              <p className="text-lg sm:text-xl font-bold text-slate-600 dark:text-slate-300 tracking-wide">Full Stack Developer</p>
              <div className="h-px w-12 bg-gradient-to-r from-brand-400 to-transparent" />
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl lg:mx-0 leading-relaxed mb-8 opacity-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
              Motivated Full Stack Developer with{" "}
              <span className="font-semibold text-brand-600 dark:text-brand-400">1 year of professional experience</span>{" "}
              designing, developing, and deploying scalable web applications across frontend and backend.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-10 w-full opacity-0 animate-slide-up" style={{ animationDelay: "500ms" }}>
              <a href="#projects" className="w-full sm:w-auto">
                <button className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-teal-500 text-white font-bold text-sm shadow-[0_8px_32px_rgba(13,124,102,0.3)] hover:shadow-[0_12px_40px_rgba(13,124,102,0.45)] hover:-translate-y-1 transition-all duration-300">
                  View My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>
              <a href="/resume.pdf" download="Anjana_A_Resume.pdf" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg text-slate-800 dark:text-slate-200 font-bold text-sm border border-white/80 dark:border-white/10 shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300">
                  <Download className="w-4 h-4" /> Download Resume
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="inline-grid grid-cols-3 gap-4 sm:gap-8 p-5 rounded-3xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] opacity-0 animate-slide-up" style={{ animationDelay: "600ms" }}>
              {stats.map((s, i) => (
                <div key={i} className="text-center px-2 sm:px-4">
                  <div className="flex justify-center text-brand-500 mb-1">{s.icon}</div>
                  <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{s.value}</p>
                  <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 whitespace-nowrap">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          {/* RIGHT: Live System Architecture Flow Diagram (lg:col-span-5) */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center opacity-0 animate-fade-in pointer-events-auto" style={{ animationDelay: "700ms" }}>
            
            {/* Desktop View: Flow Diagram (lg:flex, hidden on smaller screens) */}
            <div className="hidden lg:flex relative w-full aspect-[4/3] max-w-md items-center justify-center">
              {/* Glowing background blurs */}
              <div className="absolute w-72 h-72 bg-gradient-to-tr from-brand-500/10 via-teal-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />

              {/* SVG Connecting Lines with animated data packets */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
                <defs>
                  <filter id="glow-teal" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="glow-amber" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="glow-violet" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Client -> Server Line */}
                <path d="M 26 50 L 38 50" stroke="rgba(13, 124, 102, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#20af93" filter="url(#glow-teal)">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 26 50 L 38 50" />
                </circle>
                <circle r="0.9" fill="#20af93" filter="url(#glow-teal)">
                  <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path="M 26 50 L 38 50" />
                </circle>

                {/* Server -> Database Line */}
                <path d="M 60 50 C 67 50, 67 24.67, 74 24.67" stroke="rgba(245, 158, 11, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#f59e0b" filter="url(#glow-amber)">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M 60 50 C 67 50, 67 24.67, 74 24.67" />
                </circle>
                <circle r="0.9" fill="#f59e0b" filter="url(#glow-amber)">
                  <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite" path="M 60 50 C 67 50, 67 24.67, 74 24.67" />
                </circle>

                {/* Server -> Node.js Backend Line */}
                <path d="M 60 50 C 67 50, 67 75.33, 74 75.33" stroke="rgba(139, 92, 246, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#8b5cf6" filter="url(#glow-violet)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 60 50 C 67 50, 67 75.33, 74 75.33" />
                </circle>
                <circle r="0.9" fill="#8b5cf6" filter="url(#glow-violet)">
                  <animateMotion dur="2.5s" begin="1.25s" repeatCount="indefinite" path="M 60 50 C 67 50, 67 75.33, 74 75.33" />
                </circle>
              </svg>

              {/* NODE 1: Client Browser App (Left Center) */}
              <div className="absolute left-[4%] top-[50%] -translate-y-1/2 w-[22%] aspect-square p-2 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-[52%] transition-all duration-300 z-10 animate-float" style={{ animationDelay: "0s" }}>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-sky-50 dark:bg-sky-950/20 flex items-center justify-center mb-1 sm:mb-1.5 shadow-sm flex-shrink-0">
                  <Layout className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500" />
                </div>
                <p className="text-[8px] sm:text-[10px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none text-center">React / Next</p>
                <span className="text-[6px] sm:text-[7px] font-black bg-sky-500/10 text-sky-600 dark:text-sky-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 sm:mt-1.5 inline-block">Frontend</span>
              </div>

              {/* NODE 2: API Gateway / Server (Center) */}
              <div className="absolute left-[38%] top-[50%] -translate-y-1/2 w-[22%] aspect-square p-2 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-[52%] transition-all duration-300 z-10 animate-float" style={{ animationDelay: "0.8s" }}>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center mb-1 sm:mb-1.5 shadow-sm flex-shrink-0">
                  <Server className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 animate-pulse" />
                </div>
                <p className="text-[8px] sm:text-[10px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none">.NET API</p>
                <span className="text-[6px] sm:text-[7px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 sm:mt-1.5 inline-block">Gateway</span>
              </div>

              {/* NODE 3: Database Storage (Top Right) */}
              <div className="absolute right-[4%] top-[10%] w-[22%] aspect-square p-2 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-[12%] transition-all duration-300 z-10 animate-float" style={{ animationDelay: "1.6s" }}>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center mb-1 sm:mb-1.5 shadow-sm flex-shrink-0">
                  <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                </div>
                <p className="text-[8px] sm:text-[10px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none">Postgres</p>
                <span className="text-[6px] sm:text-[7px] font-black bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 sm:mt-1.5 inline-block">Database</span>
              </div>

              {/* NODE 4: Node.js Backend Service (Bottom Right) */}
              <div className="absolute right-[4%] bottom-[10%] w-[22%] aspect-square p-2 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:translate-y-[2%] transition-all duration-300 z-10 animate-float" style={{ animationDelay: "2.4s" }}>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-violet-50 dark:bg-violet-950/20 flex items-center justify-center mb-1 sm:mb-1.5 shadow-sm flex-shrink-0">
                  <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-500 animate-pulse" />
                </div>
                <p className="text-[8px] sm:text-[10px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none text-center">Node.js</p>
                <span className="text-[6px] sm:text-[7px] font-black bg-violet-500/10 text-violet-600 dark:text-violet-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 sm:mt-1.5 inline-block">Backend</span>
              </div>

              {/* Status Hub */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 dark:bg-slate-950/90 border border-slate-800 dark:border-white/5 text-[8px] font-black tracking-widest text-slate-400 uppercase select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Flow Status: Active</span>
              </div>
            </div>

            {/* Mobile/Tablet Stack (lg:hidden) */}
            <div className="lg:hidden relative w-full max-w-[340px] aspect-[3/4] flex items-center justify-center">
              {/* Glowing background blurs */}
              <div className="absolute w-60 h-60 bg-gradient-to-tr from-brand-500/10 via-teal-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />

              {/* SVG Connecting Lines with animated data packets */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
                <defs>
                  <filter id="glow-teal-m" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="glow-amber-m" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="glow-violet-m" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Client -> Server Line */}
                <path d="M 50 23.5 L 50 40" stroke="rgba(13, 124, 102, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#20af93" filter="url(#glow-teal-m)">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 50 23.5 L 50 40" />
                </circle>
                <circle r="0.9" fill="#20af93" filter="url(#glow-teal-m)">
                  <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path="M 50 23.5 L 50 40" />
                </circle>

                {/* Server -> Database Line */}
                <path d="M 50 59.5 C 50 66, 20 66, 20 72.5" stroke="rgba(245, 158, 11, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#f59e0b" filter="url(#glow-amber-m)">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M 50 59.5 C 50 66, 20 66, 20 72.5" />
                </circle>
                <circle r="0.9" fill="#f59e0b" filter="url(#glow-amber-m)">
                  <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite" path="M 50 59.5 C 50 66, 20 66, 20 72.5" />
                </circle>

                {/* Server -> Node.js Backend Line */}
                <path d="M 50 59.5 C 50 66, 79 66, 79 72.5" stroke="rgba(139, 92, 246, 0.25)" strokeWidth="0.5" strokeDasharray="2 2" className="animate-flow-dash" />
                <circle r="0.9" fill="#8b5cf6" filter="url(#glow-violet-m)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 50 59.5 C 50 66, 79 66, 79 72.5" />
                </circle>
                <circle r="0.9" fill="#8b5cf6" filter="url(#glow-violet-m)">
                  <animateMotion dur="2.5s" begin="1.25s" repeatCount="indefinite" path="M 50 59.5 C 50 66, 79 66, 79 72.5" />
                </circle>
              </svg>

              {/* NODE 1: Client Browser App (Top Center) */}
              <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[26%] aspect-square p-2 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-10 animate-float" style={{ animationDelay: "0s" }}>
                <div className="w-6 h-6 rounded-lg bg-sky-50 dark:bg-sky-950/20 flex items-center justify-center mb-1 shadow-sm flex-shrink-0">
                  <Layout className="w-3.5 h-3.5 text-sky-500" />
                </div>
                <p className="text-[8px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none text-center">React / Next</p>
                <span className="text-[6px] font-black bg-sky-500/10 text-sky-600 dark:text-sky-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 inline-block">Frontend</span>
              </div>

              {/* NODE 2: API Gateway / Server (Center) */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[26%] aspect-square p-2 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-10 animate-float" style={{ animationDelay: "0.8s" }}>
                <div className="w-6 h-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center mb-1 shadow-sm flex-shrink-0">
                  <Server className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                </div>
                <p className="text-[8px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none">.NET API</p>
                <span className="text-[6px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 inline-block">Gateway</span>
              </div>

              {/* NODE 3: Database Storage (Bottom Left) */}
              <div className="absolute left-[8%] bottom-[8%] w-[26%] aspect-square p-2 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-10 animate-float" style={{ animationDelay: "1.6s" }}>
                <div className="w-6 h-6 rounded-lg bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center mb-1 shadow-sm flex-shrink-0">
                  <Database className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <p className="text-[8px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none">Postgres</p>
                <span className="text-[6px] font-black bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 inline-block">Database</span>
              </div>

              {/* NODE 4: Node.js Backend Service (Bottom Right) */}
              <div className="absolute right-[8%] bottom-[8%] w-[26%] aspect-square p-2 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-brand-400/40 shadow-md flex flex-col items-center justify-center hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-10 animate-float" style={{ animationDelay: "2.4s" }}>
                <div className="w-6 h-6 rounded-lg bg-violet-50 dark:bg-violet-950/20 flex items-center justify-center mb-1 shadow-sm flex-shrink-0">
                  <Terminal className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
                </div>
                <p className="text-[8px] font-black text-slate-800 dark:text-slate-200 tracking-tight leading-none text-center">Node.js</p>
                <span className="text-[6px] font-black bg-violet-500/10 text-violet-600 dark:text-violet-400 px-1 py-0.5 rounded uppercase tracking-wider mt-1 inline-block">Backend</span>
              </div>

              {/* Status Hub */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 dark:bg-slate-950/90 border border-slate-800 dark:border-white/5 text-[8px] font-black tracking-widest text-slate-400 uppercase select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Flow Status: Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
          <div className="w-0.5 h-12 bg-gradient-to-b from-transparent to-brand-400 rounded-full animate-pulse" />
          <p className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase">Scroll</p>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          ABOUT + SKILLS
      ══════════════════════════════════════════ */}
      <section id="about" className="py-24 md:py-32 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-brand-50/40 to-white/0 dark:via-brand-950/20 pointer-events-none" />
        <div className="absolute -left-20 top-1/3 w-72 h-72 bg-brand-300/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -right-20 bottom-1/3 w-72 h-72 bg-teal-300/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">

          {/* Section Header */}
          <div className="text-center mb-16 opacity-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200/60 dark:border-brand-700/30 text-brand-600 dark:text-brand-400 text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Passionate about{" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-teal-400 to-brand-600">
                  clean code
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-brand-400 to-teal-400 rounded-full opacity-40" />
              </span>{" "}
              architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch">

            {/* COLUMN 1: Photo Card (lg:col-span-4) */}
            <div className="lg:col-span-4 md:col-span-1 opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
              <div className="relative h-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_60px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden group flex flex-col justify-between">
                {/* Decorative glows */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-brand-400/20 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tl from-teal-400/20 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />

                {/* Photo container */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-slate-200/50 dark:border-white/10 bg-slate-100/50 dark:bg-slate-800/20 flex items-center justify-center shadow-inner group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 gap-2">
                    <User className="w-16 h-16 stroke-[1.5]" />
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Photo Slot</span>
                  </div>
                  {/* Floating Pulsing Status Tag */}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-100 dark:border-white/5 shadow-sm">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[9px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">Active Now</span>
                  </div>
                </div>

                {/* Short bio label */}
                <div className="mt-6">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Anjana A</h3>
                  <p className="text-xs font-bold text-brand-600 dark:text-brand-400 mt-1 uppercase tracking-widest">Full Stack Developer</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-2.5 leading-relaxed">
                    Based in Tamil Nadu, India. Specialized in building automated ERP dashboards, maintenance systems, and AI chat assistants.
                  </p>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Narrative & Stats (lg:col-span-5) */}
            <div className="lg:col-span-5 md:col-span-1 opacity-0 animate-fade-in" style={{ animationDelay: "280ms" }}>
              <div className="relative h-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_60px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden group flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-400/10 to-transparent rounded-full blur-xl pointer-events-none" />

                <div className="space-y-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    Building robust{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-teal-400">digital systems</span>{" "}
                    from the ground up
                  </h3>

                  <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    <p>
                      Hello! I'm Anjana, a developer specialized in creating enterprise business portals, dye management systems, and machine intelligence tools. My tech stack includes{" "}
                      <span className="font-bold text-slate-900 dark:text-white bg-brand-50 dark:bg-brand-900/30 px-1.5 py-0.5 rounded-md">React.js</span>,{" "}
                      <span className="font-bold text-slate-900 dark:text-white bg-brand-50 dark:bg-brand-900/30 px-1.5 py-0.5 rounded-md">Next.js</span>,{" "}
                      <span className="font-bold text-slate-900 dark:text-white bg-brand-50 dark:bg-brand-900/30 px-1.5 py-0.5 rounded-md">Node.js</span>, and{" "}
                      <span className="font-bold text-slate-900 dark:text-white bg-brand-50 dark:bg-brand-900/30 px-1.5 py-0.5 rounded-md">C# .NET</span>.
                    </p>
                    <p>
                      I love building responsive frontends paired with optimized backend architectures. I focus on database indexing, API efficiency, and clean UI components that deliver great user experience.
                    </p>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3 mt-8">
                  {[
                    { icon: <Briefcase className="w-4 h-4" />, label: "1+ Year Exp", color: "text-brand-600 dark:text-brand-400", bg: "bg-brand-50/80 dark:bg-brand-900/20 border-brand-100/50 dark:border-brand-800/30" },
                    { icon: <Globe className="w-4 h-4" />, label: "Full Stack Dev", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50/80 dark:bg-teal-900/20 border-teal-100/50 dark:border-teal-800/30" },
                    { icon: <Zap className="w-4 h-4" />, label: "5+ Projects", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50/80 dark:bg-amber-900/20 border-amber-100/50 dark:border-amber-800/30" },
                    { icon: <Award className="w-4 h-4" />, label: "82.5% CGPA", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50/80 dark:bg-violet-900/20 border-violet-100/50 dark:border-violet-800/30" },
                  ].map((chip, i) => (
                    <div key={i} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${chip.bg} ${chip.color} text-[11px] font-bold hover:-translate-y-0.5 transition-transform duration-200`}>
                      {chip.icon}
                      <span className="truncate">{chip.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 3: Technical Skills Arsenal (lg:col-span-3) */}
            <div className="lg:col-span-3 md:col-span-2 opacity-0 animate-fade-in" style={{ animationDelay: "360ms" }}>
              <div className="relative h-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_rgba(139,92,246,0.12)] transition-all duration-500 overflow-hidden group/card flex flex-col justify-between">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tl from-violet-400/20 via-brand-400/10 to-transparent rounded-full blur-2xl pointer-events-none animate-blob" />
                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-teal-400/10 to-transparent rounded-full blur-xl pointer-events-none" />

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 rounded-xl border-2 border-violet-400/40 animate-spin-slow" />
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                        <Terminal className="w-4.5 h-4.5 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Arsenal</h3>
                      <p className="text-[9px] text-slate-400 font-semibold mt-0.5">Skills Showcase</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {skillCategories.map(({ category, dot, badgeClass, skills }, catIdx) => (
                      <div key={category}>
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${dot} shadow-sm`} />
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{category}</p>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {skills.map((skill, skillIdx) => (
                            <span
                              key={skill}
                              className={`skill-badge px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-default
                                hover:-translate-y-0.5 hover:shadow-sm
                                transition-all duration-200 ${badgeClass}`}
                              style={{ animationDelay: `${(catIdx * 5 + skillIdx) * 50 + 400}ms` }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total Tech</p>
                    <span className="text-[10px] font-black text-violet-500 dark:text-violet-400">
                      {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)} Items
                    </span>
                  </div>
                  <div className="relative w-full h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-400 via-brand-400 to-teal-400 rounded-full animate-shimmer-bar" />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          EXPERIENCE + EDUCATION
      ══════════════════════════════════════════ */}
      <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center mb-16 opacity-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400 mb-3">Career</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Experience Card */}
            <div className="opacity-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="h-full bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl border border-white/70 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-brand-400/10 to-transparent rounded-full blur-2xl" />

                {/* Header */}
                <div className="flex items-start justify-between mb-6 gap-3 relative z-10">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-400 flex items-center justify-center shadow-md flex-shrink-0 mt-0.5">
                      <Briefcase className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">Full Stack Developer</h3>
                      <p className="text-brand-600 dark:text-brand-400 font-semibold text-sm mt-0.5">Navanala Technology Pvt. Ltd.</p>
                      <p className="text-slate-400 dark:text-slate-500 text-xs mt-0.5">Perundurai, Tamil Nadu</p>
                    </div>
                  </div>
                  <span className="flex-shrink-0 text-xs font-black px-3 py-1.5 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-xl border border-brand-200/50 dark:border-brand-700/30">
                    June 2025 – Now
                  </span>
                </div>

                {/* Points with left border accent */}
                <div className="pl-4 border-l-2 border-brand-200 dark:border-brand-800 space-y-4 relative z-10">
                  {[
                    "Developed responsive, mobile-first frontend applications using React.js, improving UI performance.",
                    "Architected and deployed scalable RESTful backend APIs enabling seamless data flow.",
                    "Designed, normalized, and managed schemas in MySQL and PostgreSQL ensuring data integrity.",
                    "Built and delivered AI-integrated web applications and intelligent dashboards for business automation.",
                  ].map((point, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[21px] top-2 w-2 h-2 rounded-full bg-brand-400 group-hover:bg-brand-500 transition-colors border-2 border-white dark:border-slate-900" />
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="opacity-0 animate-slide-up" style={{ animationDelay: "300ms" }}>
              <div className="bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl border border-white/70 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-teal-400/10 to-transparent rounded-full blur-2xl" />

                <div className="flex items-start gap-3 mb-6 relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-400 flex items-center justify-center shadow-md flex-shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Education</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Academic Background</p>
                  </div>
                </div>

                <div className="relative z-10 bg-white/50 dark:bg-slate-800/40 rounded-2xl p-6 border border-white/60 dark:border-white/10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-black text-slate-900 dark:text-white">B.Sc. Information Technology</h4>
                      <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mt-1">Sri Vasavi College</p>
                      <p className="text-xs text-slate-500 mt-0.5">Bharathiyar University</p>
                    </div>
                    <span className="flex-shrink-0 text-xs font-black px-3 py-1.5 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-xl border border-teal-200/50 dark:border-teal-700/30">
                      2022 – 2025
                    </span>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-bold text-slate-500">Aggregate Score</p>
                      <p className="text-sm font-black text-teal-600 dark:text-teal-400">82.5%</p>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-[82.5%] bg-gradient-to-r from-teal-400 to-brand-500 rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Additional info */}
                <div className="mt-4 grid grid-cols-2 gap-3 relative z-10">
                  {[
                    { label: "Degree", value: "Bachelor's" },
                    { label: "Field", value: "IT" },
                    { label: "Duration", value: "3 Years" },
                    { label: "Status", value: "Completed" },
                  ].map((item, i) => (
                    <div key={i} className="px-4 py-3 bg-white/50 dark:bg-slate-800/40 rounded-xl border border-white/60 dark:border-white/10">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PROJECTS
      ══════════════════════════════════════════ */}
      <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-200/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center mb-16 opacity-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400 mb-3">Portfolio</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              Projects I&apos;ve Built
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
              A selection of real-world projects showcasing full-stack development skills across multiple domains.
            </p>
          </div>

          {/* Projects Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12 opacity-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/60 dark:border-white/10 shadow-sm">
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-brand-600 dark:bg-brand-500 text-white shadow-md shadow-brand-500/10 scale-105"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 items-stretch">
            {projects
              .filter(p => activeCategory === "all" || p.categories?.includes(activeCategory))
              .map((project, index) => (
                <div
                  key={`${activeCategory}-${project.title}`}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <ProjectCard {...project} />
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════ */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-teal-600 to-brand-800 opacity-[0.07] dark:opacity-[0.12] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-300/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-300/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">

          {/* Section header */}
          <div className="text-center mb-14 opacity-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200/60 dark:border-brand-700/30 text-brand-600 dark:text-brand-400 text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              Contact
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              Let&apos;s Work{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-teal-400">Together</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              I&apos;m open to new opportunities. Drop me a message and I&apos;ll get back to you within 24 hours!
            </p>
          </div>

          {/* 2-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* LEFT: Info cards */}
            <div className="lg:col-span-2 space-y-5 opacity-0 animate-slide-up" style={{ animationDelay: "200ms" }}>

              {/* Email card */}
              <a href="mailto:kannanakashaanju2004@gmail.com" className="group flex items-center gap-5 p-6 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-400 flex items-center justify-center shadow-lg shadow-brand-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white truncate">kannanakashaanju2004@gmail.com</p>
                  <p className="text-xs text-brand-500 font-semibold mt-1">Click to open →</p>
                </div>
              </a>

              {/* Phone card */}
              <a href="tel:6379886358" className="group flex items-center gap-5 p-6 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Call Me</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white">+91 63798 86358</p>
                  <p className="text-xs text-teal-500 font-semibold mt-1">Available Now →</p>
                </div>
              </a>

              {/* Availability badge */}
              <div className="flex items-center gap-3 px-6 py-4 bg-emerald-50/80 dark:bg-emerald-900/20 border border-emerald-200/60 dark:border-emerald-700/30 rounded-2xl">
                <span className="relative flex h-3 w-3 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Currently open to new opportunities</p>
              </div>

            </div>

            {/* RIGHT: Contact Form */}
            <div className="lg:col-span-3 opacity-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}