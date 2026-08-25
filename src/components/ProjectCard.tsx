import { ExternalLink, GitBranch } from "lucide-react";
import React from "react";

type ProjectProps = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  icon?: React.ReactNode;
};

export default function ProjectCard({ title, description, tags, link, icon }: ProjectProps) {
  return (
    <div className="group flex flex-col w-full h-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-lg border border-white/50 dark:border-white/10 rounded-2xl overflow-hidden hover:shadow-[0_12px_40px_rgba(13,124,102,0.12)] dark:hover:shadow-[0_12px_40px_rgba(32,175,147,0.08)] hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all duration-300 hover:-translate-y-1.5 relative before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-gradient-to-r before:from-brand-500 before:to-teal-400 before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300">
      <div className="p-6 flex flex-col h-full relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2.5 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 text-brand-600 dark:text-brand-400 rounded-xl shadow-sm backdrop-blur-md group-hover:scale-110 transition-transform duration-300">
            {icon ? icon : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
          </div>
          <div className="flex gap-2 text-slate-500 dark:text-slate-400">
            <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1.5 hover:bg-white/50 dark:hover:bg-white/10 rounded-full"><GitBranch className="w-4 h-4" /></a>
            <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1.5 hover:bg-white/50 dark:hover:bg-white/10 rounded-full"><ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors tracking-tight">{title}</h3>
        <p className="text-slate-700 dark:text-slate-300 mb-5 flex-grow text-sm leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-1.5 mt-auto font-mono">
          {tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/5 rounded-md text-[11px] font-semibold text-slate-700 dark:text-slate-300 shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
