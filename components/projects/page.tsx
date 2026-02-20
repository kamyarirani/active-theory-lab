"use client";
import { useState } from 'react';
import { PROJECTS_DATA } from '@/lib/data';
import ProjectCard from '@/components/projects/ProjectCard';
import CategoryFilter from '@/components/projects/CategoryFilter';
import Link from 'next/link';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-black text-white p-10 pt-32">
      {/* Header بخش پروژه‌ها */}
      <div className="max-w-7xl mx-auto mb-16">
        <Link href="/" className="text-[10px] tracking-widest text-gray-500 hover:text-white mb-8 inline-block">
          ← BACK_TO_HOME
        </Link>
        <h1 className="text-6xl md:text-8xl font-light uppercase tracking-tighter hero-title">
          Project <span className="font-bold font-sans">Archive</span>
        </h1>
        <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent mt-4"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* فیلترها */}
        <CategoryFilter active={filter} setActive={setFilter} />

        {/* گرید پروژه‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-gray-600 tracking-widest uppercase text-xs">
            No sequences found in this category.
          </div>
        )}
      </div>
    </div>
  );
}