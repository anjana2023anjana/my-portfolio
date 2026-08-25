"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, Code2 } from "lucide-react";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const navLinks = [
    { name: "About", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-md shadow-md border-b border-slate-200/50 dark:border-brand-800/30 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full">
        <div className="flex justify-between items-center h-12">
          
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="font-bold text-xl tracking-tight text-slate-900 dark:text-white flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-brand-600 dark:bg-brand-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Code2 className="text-white w-4 h-4" />
              </div>
              <span className="hidden sm:block">Portfolio</span>
            </a>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-1 items-center bg-slate-100/50 dark:bg-slate-800/50 px-2 py-1.5 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-slate-700/50 transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions: Theme Toggle & Contact & Resume */}
          <div className="hidden md:flex items-center space-x-3">
            {mounted && (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl text-slate-600 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-slate-800/60 backdrop-blur-md border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all overflow-hidden"
                aria-label="Toggle Theme"
              >
                <div className="relative w-4 h-4">
                  <Sun className={`absolute inset-0 w-4 h-4 transition-transform duration-500 ${theme === 'dark' ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                  <Moon className={`absolute inset-0 w-4 h-4 transition-transform duration-500 ${theme === 'dark' ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                </div>
              </button>
            )}
            <a href="/resume.pdf" download="Anjana_A_Resume.pdf">
              <button className="text-sm font-medium px-5 py-2.5 rounded-xl bg-white/50 dark:bg-slate-800/50 text-brand-700 dark:text-brand-300 border border-white/60 dark:border-white/10 hover:bg-white/80 dark:hover:bg-slate-700/50 transition-all shadow-sm backdrop-blur-md">
                Resume
              </button>
            </a>
            <a href="#contact">
              <button className="text-sm font-medium px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-700 hover:to-brand-600 transition-all shadow-md backdrop-blur-md border border-white/20">
                Let's Talk
              </button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {mounted && (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors overflow-hidden"
                aria-label="Toggle Theme"
              >
                <div className="relative w-5 h-5">
                  <Sun className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ${theme === 'dark' ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                  <Moon className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ${theme === 'dark' ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                </div>
              </button>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div className={`md:hidden absolute w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-brand-900/30 transition-all duration-300 origin-top ${mobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 h-0 overflow-hidden'}`}>
        <div className="px-4 py-4 space-y-2 shadow-xl flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <a href="/resume.pdf" download="Anjana_A_Resume.pdf" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full text-sm font-medium px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-700 dark:text-brand-300 transition-colors shadow-sm border border-slate-200 dark:border-slate-700">
                Download Resume
              </button>
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full text-sm font-medium px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-700 hover:to-brand-600 transition-colors shadow-sm">
                Let's Talk
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-brand-500 to-teal-400 transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />
    </nav>
  );
}