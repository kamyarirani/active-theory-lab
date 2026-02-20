"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ScrambleText } from '@/components/ui/ScrambleText';
import Link from 'next/link';
import DNABackground from '@/components/home/WebGL_DNA/DNABackground';

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setError(false);

    // 🟢 پاک کردن فاصله‌های اضافی و کوچک کردن حروف برای امنیت بیشتر
    const safeUser = username.trim().toLowerCase();
    const safePass = password.trim().toLowerCase();

    setTimeout(() => {
      // 🟢 بخش تشخیص نقش‌ها
      if (safeUser === 'admin' && safePass === 'admin') {
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('isAdmin', 'true'); // حفظ سازگاری با کدهای قبلی پروژه
        router.push('/projects'); 
      } 
      else if (safeUser === 'user' && safePass === 'user') {
        localStorage.setItem('userRole', 'user');
        router.push('/profile'); // هدایت به صفحه پروفایل جدید
      } 
      else {
        setError(true);
        setIsAuthenticating(false);
      }
    }, 2000);
  };

  return (
    <main className="relative w-full h-screen bg-black text-white flex overflow-hidden selection:bg-white selection:text-black">
      
      {/* 🟢 دی‌ان‌ای با زوم بسیار زیاد و تک رشته‌ای در سمت راست */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <DNABackground variant="login" />
      </div>

      {/* 🟢 گرادینت تاریک‌کننده برای سمت چپ تا فرم خوانا بماند */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_0%_50%,rgba(0,0,0,0.95)_0%,transparent_100%)] z-0"></div>

      {/* کانتینر فرم (آورده شد به سمت چپ) */}
      <div className="relative z-10 w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-24">
        
        {/* هدر لاگین */}
        <div className="mb-12">
          <p className="font-mono text-[10px] tracking-[4px] text-red-500 mb-2 animate-pulse">
            [ SYSTEM_LOCKED ]
          </p>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tighter mb-2" style={{ fontFamily: 'Italiana, serif' }}>
            <ScrambleText isActive={mounted} duration={1200} scrambleSpeed={40}>
              AUTHORIZATION
            </ScrambleText>
          </h1>
          <p className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase border-l border-white/20 pl-4 mt-4 leading-relaxed">
            // Please verify your identity to access the project management matrix.<br/>
            // ADMIN: admin | USER: user
          </p>
        </div>

        {/* فرم ورود */}
        <form onSubmit={handleLogin} className={`flex flex-col gap-8 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          <div className="relative flex flex-col">
            <label className="font-mono text-[9px] tracking-[3px] text-gray-400 uppercase mb-2">
              Identity_ID
            </label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isAuthenticating}
              className="bg-transparent border-b border-white/20 pb-2 text-sm font-mono tracking-widest text-white focus:outline-none focus:border-white transition-colors disabled:opacity-50"
              spellCheck="false"
              autoComplete="off"
            />
          </div>

          <div className="relative flex flex-col">
            <label className="font-mono text-[9px] tracking-[3px] text-gray-400 uppercase mb-2 flex justify-between">
              <span>Security_Key</span>
              {error && <span className="text-red-500 animate-pulse">ACCESS_DENIED</span>}
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isAuthenticating}
              className={`bg-transparent border-b pb-2 text-sm font-mono tracking-widest text-white focus:outline-none transition-colors disabled:opacity-50 ${error ? 'border-red-500' : 'border-white/20 focus:border-white'}`}
            />
          </div>

          <button 
            type="submit" 
            disabled={isAuthenticating || !username || !password}
            className="mt-4 border border-white/30 px-8 py-4 text-[10px] tracking-[4px] uppercase hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white font-mono flex justify-center items-center h-12 bg-black/40 backdrop-blur-sm"
          >
            {isAuthenticating ? (
              <span className="animate-pulse">AUTHENTICATING...</span>
            ) : (
              "INITIATE_HANDSHAKE"
            )}
          </button>
        </form>

        {/* دکمه بازگشت */}
        <div className={`mt-12 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <Link href="/" className="font-mono text-[9px] tracking-[3px] text-gray-600 hover:text-white transition-colors uppercase border-b border-transparent hover:border-white pb-1">
            ← Return to Public Matrix
          </Link>
        </div>

      </div>

      {/* المان‌های تزئینی */}
      <div className="fixed top-8 left-8 font-mono text-[9px] tracking-[3px] text-gray-600 hidden md:block">
        SECURE_PORT: 443<br/>
        ENC: SHA-256
      </div>
      <div className="fixed bottom-8 right-8 font-mono text-[9px] tracking-[3px] text-gray-600 hidden md:block text-right">
        V 6.1.0<br/>
        ADMIN_PROTOCOL
      </div>
    </main>
  );
}