"use client";
import Link from 'next/link';

export default function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group relative border border-white/10 bg-white/5 p-4 overflow-hidden hover:border-white/40 transition-all duration-500">
      <div className="aspect-video bg-gray-900 mb-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 z-10"></div>
        {/* تصویر پروژه در اینجا قرار می‌گیرد */}
        <div className="w-full h-full group-hover:scale-110 transition-transform duration-700 bg-zinc-800" />
      </div>
      
      <div className="relative z-20">
        <span className="text-[9px] tracking-[3px] text-gray-500 uppercase">{project.category}</span>
        <h3 className="text-xl font-light tracking-widest mt-1 group-hover:text-white transition-colors">{project.title}</h3>
        
        <Link href={project.link} className="inline-block mt-4 text-[10px] tracking-[2px] border-b border-white/20 pb-1 hover:border-white transition-all">
          VIEW_DATA
        </Link>
      </div>

      {/* افکت خطوط گوشه کارت */}
      <div className="absolute top-0 left-0 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute top-0 left-0 w-[1px] h-2 bg-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}