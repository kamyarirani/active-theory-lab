"use client";
import { CATEGORIES } from '@/lib/data';

export default function CategoryFilter({ active, setActive }: { active: string, setActive: (s: string) => void }) {
  return (
    <div className="flex flex-wrap gap-4 mb-12">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => setActive(cat.slug)}
          className={`text-[10px] tracking-[3px] px-4 py-2 border transition-all duration-300 ${
            active === cat.slug 
            ? "border-white text-white bg-white/10" 
            : "border-white/10 text-gray-500 hover:border-white/40"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}