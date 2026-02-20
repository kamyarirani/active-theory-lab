"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DNABackground from '@/components/home/WebGL_DNA/DNABackground';
import { ScrambleText } from '@/components/ui/ScrambleText'; 

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState('PORTFOLIO');
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    // 🟢 واکشی نقش کاربر از حافظه مرورگر برای شخصی‌سازی UI
    const role = localStorage.getItem('userRole');
    setUserRole(role);
    
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const updateUI = (p: number) => {
    setProgress(p);
    if (p < 0.33) setActiveLabel('PORTFOLIO');
    else if (p < 0.66) setActiveLabel('PROJECTS');
    else setActiveLabel('CONTACT US');
  };

  // استایل مشترک برای باکس‌های شیشه‌ای متن‌ها
  const glassBoxStyle = " backdrop-blur-1g p-6 rounded-2xl border border-white/10 mt-8 max-w-[320px] md:max-w-lg text-left shadow-xl shadow-black/50 text-green-400";
  // استایل مشترک برای پاراگراف‌های داخل باکس
  const paragraphStyle = "text-[10px] md:text-[11px] tracking-[0.2em] text-gray-300 uppercase leading-relaxed font-mono";

  return (
    <main className="relative w-full h-screen bg-black text-white overflow-hidden selection:bg-white selection:text-black">
      
      {/* صفحه لودینگ اولیه */}
      {loading && (
        <div className="fixed inset-0 z-[100] bg-black flex justify-center items-center">
          <div className="text-[10px] tracking-[5px] animate-pulse font-mono">CALIBRATING_INTERFACE</div>
        </div>
      )}

      {/* پس‌زمینه سه‌بعدی دی‌ان‌ای */}
      <DNABackground onProgressUpdate={updateUI} />

      {/* لایه بلور و تیره کننده سراسری (کمی ملایم‌تر شد تا باکس‌های جدید بیشتر دیده شوند) */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.5)_0%,transparent_100%)] md:bg-[radial-gradient(circle_at_20%_50%,rgba(0,0,0,0.4)_0%,transparent_60%)] backdrop-blur-[1px] z-5"></div>

      {/* لایه اصلی رابط کاربری (UI) */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-10 pointer-events-none">
        
        {/* هدر و نوبار */}
        <header className="fixed top-6 left-0 w-full md:top-auto md:bottom-10 md:left-10 z-50 flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 md:gap-12 uppercase text-[9px] md:text-[10px] tracking-[0.3em] text-gray-400 pointer-events-auto font-mono px-6">
          <div className="border-b md:border-b-0 md:border-r border-white/20 pb-2 md:pb-0 md:pr-12 hidden sm:block leading-relaxed">
            SYSTEM_STATUS: <span className="text-green-500">ACTIVE</span><br className="hidden md:block" />
            GENE_SYNC: <span className="text-white">ONLINE</span>
          </div>
          
          {/* 🟢 نوبار با استایل شیشه‌ای جدید */}
          <nav className="flex gap-6 md:gap-8 font-bold bg-black/50 backdrop-blur-md p-3 md:px-6 md:py-3 rounded-full border border-white/10 transition-all hover:bg-black/60 hover:border-white/30">
            <Link href="/projects" className={`hover:text-white transition-colors ${activeLabel === 'PROJECTS' ? 'text-white' : ''}`}>Projects</Link>
            <Link href="/contact-us" className="hover:text-white transition-colors">Contact</Link>
            
            {/* منطق تغییر دکمه ورود */}
            {userRole === 'user' ? (
              <Link href="/profile" className="text-blue-400 hover:text-white transition-colors animate-pulse">Profile</Link>
            ) : userRole === 'admin' ? (
              <Link href="/projects" className="text-red-400 hover:text-white transition-colors underline underline-offset-4">Dashboard</Link>
            ) : (
              /* اگر پوشه شما هنوز نامش admin است، اینجا را به /admin تغییر دهید */
              <Link href="/login" className="hover:text-white transition-colors">Login</Link>
            )}
          </nav>
        </header>

        {/* کانتینر محتوای اصلی (متن‌ها) */}
        <div className="flex flex-col justify-center h-full relative w-full md:w-1/2 ml-0 md:ml-24 items-center md:items-start text-center md:text-left pt-12 md:pt-0">
          
          {/* --- بخش پورتفولیو --- */}
          <div className={`absolute transition-opacity duration-500  ${activeLabel === 'PORTFOLIO' ? 'pointer-events-auto z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}>
              <h1 className="hero-title text-5xl md:text-8xl mix-blend-difference uppercase leading-none ">
               
                <ScrambleText isActive={activeLabel === 'PORTFOLIO'} duration={1000} scrambleSpeed={40}>
                  PORTFOLIO
                </ScrambleText>
              </h1>
              <h2 className="hero-title text-3xl md:text-6xl italic text-white/70 block mt-2">
                <ScrambleText isActive={activeLabel === 'PORTFOLIO'} duration={1300} scrambleSpeed={40}>
                  GENETIC_ART
                </ScrambleText>
              </h2>
              
              {/* 🟢 باکس توضیحات شیشه‌ای */}
              <div className={`transition-all duration-700 delay-500 ${glassBoxStyle} ${activeLabel === 'PORTFOLIO' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <p className={paragraphStyle}>
                  <span className="text-blue-400 mr-2">//</span>
                  Digital assets encoded into the synthetic genome. Exploring the intersection of biology and technology.
                </p>
              </div>
          </div>

          {/* --- بخش پروژه‌ها --- */}
          <div className={`absolute transition-opacity duration-500 ${activeLabel === 'PROJECTS' ? 'pointer-events-auto z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}>
              <h1 className="hero-title text-5xl md:text-8xl mix-blend-difference uppercase leading-none">
                <ScrambleText isActive={activeLabel === 'PROJECTS'} duration={1000} scrambleSpeed={40}>
                  PROJECTS
                </ScrambleText>
              </h1>
              <h2 className="hero-title text-3xl md:text-6xl italic text-white/70 block mt-2">
                <ScrambleText isActive={activeLabel === 'PROJECTS'} duration={1300} scrambleSpeed={40}>
                  NEXT_GEN
                </ScrambleText>
              </h2>

              {/* 🟢 باکس توضیحات شیشه‌ای */}
              <div className={`transition-all duration-700 delay-500 ${glassBoxStyle} ${activeLabel === 'PROJECTS' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <p className={paragraphStyle}>
                  <span className="text-red-400 mr-2">//</span>
                  Real-time sequence analysis and high-performance data rendering for advanced applications.
                </p>
              </div>
          </div>

          {/* --- بخش تماس با ما --- */}
          <div className={`absolute transition-opacity duration-500 ${activeLabel === 'CONTACT US' ? 'pointer-events-auto z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}>
              <h1 className="hero-title text-5xl md:text-8xl mix-blend-difference uppercase leading-none">
                <ScrambleText isActive={activeLabel === 'CONTACT US'} duration={1000} scrambleSpeed={40}>
                  CONTACT
                </ScrambleText>
              </h1>
              <h2 className="hero-title text-3xl md:text-6xl italic text-white/70 block mt-2">
                <ScrambleText isActive={activeLabel === 'CONTACT US'} duration={1300} scrambleSpeed={40}>
                  SECURE_LINE
                </ScrambleText>
              </h2>

              {/* 🟢 باکس توضیحات و دکمه شیشه‌ای */}
              <div className={`transition-all duration-700 delay-500 ${glassBoxStyle} ${activeLabel === 'CONTACT US' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <p className={paragraphStyle}>
                  <span className="text-green-400 mr-2">//</span>
                  Establish a high-bandwidth neural connection for collaboration and inquiries.
                </p>
                <div className="mt-6 pointer-events-auto">
                  <Link href="/contact-us" className="block w-full text-center border border-white/30 px-6 py-4 text-[10px] tracking-[4px] uppercase hover:bg-white hover:text-black transition-all bg-black/20 backdrop-blur-md rounded-lg font-bold">
                    ESTABLISH_CONNECTION
                  </Link>
                </div>
              </div>
          </div>

        </div>

        {/* فوتر (درصد اسکرول) */}
        <footer className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 flex gap-4 md:gap-6 items-center text-[9px] md:text-[10px] tracking-[0.3em] text-gray-500 font-mono">
          <span className="animate-pulse hidden sm:block">DECODING_DATA</span>
          <div className="w-8 md:w-12 h-[1px] bg-gray-700"></div>
          <span className="text-white bg-white/5 px-2 py-1 rounded-md backdrop-blur-sm">{Math.floor(progress * 100).toString().padStart(3, '0')}%</span>
        </footer>
      </div>
    </main>
  );
}