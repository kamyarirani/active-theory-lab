"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ScrambleText } from '@/components/ui/ScrambleText';
import Link from 'next/link';
import DNABackground from '@/components/home/WebGL_DNA/DNABackground';

export default function LoginPage() {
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

    // شبیه‌سازی اتصال به سرور
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        localStorage.setItem('userRole', 'admin');
        router.push('/projects'); 
      } else if (username === 'user' && password === 'user') {
        localStorage.setItem('userRole', 'user');
        router.push('/profile'); 
      } else {
        setError(true);
        setIsAuthenticating(false);
      }
    }, 2000);
  };

  return (
    <main className="relative w-full h-screen bg-black text-white flex overflow-hidden selection:bg-white selection:text-black">
      <div className="fixed inset-0 z-0 pointer-events-none">
         <DNABackground variant="login" />
      </div>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_0%_50%,rgba(0,0,0,0.95)_0%,transparent_100%)] z-0"></div>

      <div className="relative z-10 w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-24">
        <div className="mb-12">
          <p className="font-mono text-[10px] tracking-[4px] text-blue-400 mb-2 animate-pulse">
            [ PORTAL_LOCKED ]
          </p>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tighter mb-2" style={{ fontFamily: 'Italiana, serif' }}>
            <ScrambleText isActive={mounted} duration={1200} scrambleSpeed={40}>
              AUTHENTICATION
            </ScrambleText>
          </h1>
          <p className="font-mono text-[10px] tracking-[0.2em] text-gray-400 uppercase border-l-[3px] border-white/20 pl-4 mt-4 leading-relaxed">
            // Enter identity credentials. <br/>
            // Admin: admin/admin | User: user/user
          </p>
        </div>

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
              className="bg-transparent border-b border-white/20 pb-2 text-sm font-sans tracking-widest text-white focus:outline-none focus:border-white transition-colors disabled:opacity-50"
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
              className={`bg-transparent border-b pb-2 text-sm font-sans tracking-widest text-white focus:outline-none transition-colors disabled:opacity-50 ${error ? 'border-red-500' : 'border-white/20 focus:border-white'}`}
            />
          </div>

          <button 
            type="submit" 
            disabled={isAuthenticating || !username || !password}
            className="mt-4 border border-white/30 px-8 py-4 text-[10px] tracking-[4px] uppercase hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white font-mono flex justify-center items-center h-12 bg-black/40 backdrop-blur-sm"
          >
            {isAuthenticating ? (
              <span className="animate-pulse">VERIFYING...</span>
            ) : (
              "INITIATE_HANDSHAKE"
            )}
          </button>
        </form>

        <div className={`mt-12 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <Link href="/" className="font-mono text-[9px] tracking-[3px] text-gray-500 hover:text-white transition-colors uppercase border-b border-transparent hover:border-white pb-1">
            ← Return to Public Matrix
          </Link>
        </div>
      </div>
    </main>
  );
}