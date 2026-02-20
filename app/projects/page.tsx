"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrambleText } from '@/components/ui/ScrambleText';
import Link from 'next/link';
import DNABackground from '@/components/home/WebGL_DNA/DNABackground';

export default function ProfilePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('IDENTITY');

  // دیتای تستی کاربر
  const [user, setUser] = useState({
    name: 'Neo Anderson',
    email: 'neo@matrix.net',
    bio: 'Looking for the white rabbit. Exploring digital genetic arts.',
  });

  // دیتای تستی سبد خرید
  const [cart, setCart] = useState([
    { id: 1, name: 'E-COMMERCE MODULE', price: 299 },
    { id: 2, name: 'MINI_GAME ENGINE', price: 150 },
  ]);

  useEffect(() => {
    setMounted(true);
    const role = localStorage.getItem('userRole');
    if (role !== 'user') {
      router.push('/login'); // اگر یوزر نبود برگردد به لاگین
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  if (!mounted) return null;

  return (
    <main className="relative w-full h-screen bg-black text-white flex overflow-hidden selection:bg-white selection:text-black">
      
      {/* 🟢 دی‌ان‌ای در پس‌زمینه (در حالت لاگین که دی‌ان‌ای در سمت راست و بزرگ است استفاده می‌کنیم) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <DNABackground variant="login" />
      </div>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_0%_50%,rgba(0,0,0,0.95)_0%,transparent_100%)] z-0"></div>

      <div className="relative z-10 w-full h-full flex flex-col px-6 md:px-16 pt-10 pb-6 max-w-7xl mx-auto">
        
        {/* هدر */}
        <header className="w-full flex justify-between items-end mb-10 border-b border-white/20 pb-6">
          <div>
            <Link href="/" className="font-mono text-[10px] tracking-[4px] text-gray-400 hover:text-white transition-colors uppercase border-b border-transparent hover:border-white pb-1">
              ← RETURN_TO_MATRIX
            </Link>
            <h1 className="text-3xl md:text-5xl uppercase tracking-tighter mt-4" style={{ fontFamily: 'Italiana, serif' }}>
              <ScrambleText isActive={true} duration={1000}>USER_MAINFRAME</ScrambleText>
            </h1>
          </div>
          <button onClick={handleLogout} className="font-mono text-[9px] tracking-[3px] text-gray-400 hover:text-red-400 transition-colors uppercase border border-white/20 px-4 py-2 hover:border-red-400">
            DISCONNECT
          </button>
        </header>

        <div className="flex flex-col md:flex-row gap-12 h-full overflow-hidden">
          
          {/* سایدبار تب‌ها */}
          <nav className="flex flex-row md:flex-col gap-4 font-mono text-[11px] tracking-[3px] uppercase w-full md:w-1/4 overflow-x-auto md:overflow-visible">
            {['IDENTITY', 'SAVED_ASSETS', 'CART_MODULE'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-left p-4 border-l-[3px] transition-colors whitespace-nowrap ${activeTab === tab ? 'border-blue-400 text-white bg-white/5' : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'}`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* محتوای اصلی تب‌ها */}
          <div className="w-full md:w-3/4 h-full bg-black/60 backdrop-blur-md border border-white/10 p-8 rounded-md overflow-y-auto">
            <AnimatePresence mode="wait">
              
              {/* تب مشخصات */}
              {activeTab === 'IDENTITY' && (
                <motion.div key="identity" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-8">
                  <h2 className="text-2xl uppercase tracking-widest text-white border-b border-white/10 pb-4" style={{ fontFamily: 'Italiana, serif' }}>Update Data Matrix</h2>
                  
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] text-gray-400 tracking-[2px] uppercase">Designation (Name)</label>
                    <input type="text" name="name" value={user.name} onChange={handleInputChange} className="bg-transparent border-b border-white/30 p-2 text-sm font-sans text-white focus:outline-none focus:border-blue-400 transition-colors" />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] text-gray-400 tracking-[2px] uppercase">Comm_Link (Email)</label>
                    <input type="email" name="email" value={user.email} onChange={handleInputChange} className="bg-transparent border-b border-white/30 p-2 text-sm font-sans text-white focus:outline-none focus:border-blue-400 transition-colors" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] text-gray-400 tracking-[2px] uppercase">Entity_Bio</label>
                    <textarea name="bio" value={user.bio} onChange={handleInputChange} className="bg-black/50 border border-white/30 p-4 text-sm font-sans text-white focus:outline-none focus:border-blue-400 transition-colors resize-none h-32 rounded-sm" />
                  </div>

                  <button className="self-start mt-4 font-mono text-[10px] tracking-[3px] bg-white text-black px-8 py-3 uppercase hover:bg-blue-400 hover:text-white transition-colors">
                    SYNC_CHANGES
                  </button>
                </motion.div>
              )}

              {/* تب علاقه‌مندی‌ها */}
              {activeTab === 'SAVED_ASSETS' && (
                <motion.div key="favorites" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6">
                  <h2 className="text-2xl uppercase tracking-widest text-white border-b border-white/10 pb-4" style={{ fontFamily: 'Italiana, serif' }}>Pinned Projects</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* ساخت کارت‌های فیک برای فیوریت‌ها */}
                    {[1, 2].map(item => (
                      <div key={item} className="aspect-video relative border border-white/20 group cursor-pointer overflow-hidden">
                        <img src={`https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800`} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" alt="favorite" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex flex-col justify-end p-4">
                          <span className="font-mono text-[9px] text-blue-400 tracking-[2px]">ASSET_0{item}</span>
                          <span className="text-lg tracking-widest text-white uppercase" style={{ fontFamily: 'Italiana, serif' }}>Project Node {item}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* تب سبد خرید */}
              {activeTab === 'CART_MODULE' && (
                <motion.div key="cart" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6 h-full">
                  <h2 className="text-2xl uppercase tracking-widest text-white border-b border-white/10 pb-4" style={{ fontFamily: 'Italiana, serif' }}>Pending Transactions</h2>
                  
                  <div className="flex flex-col gap-4 flex-grow">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center bg-white/5 border border-white/10 p-4 hover:border-white/30 transition-colors">
                        <span className="font-mono text-[11px] tracking-[2px] text-gray-200">{item.name}</span>
                        <span className="font-mono text-[12px] text-blue-400">${item.price}.00</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/20 pt-6 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] text-gray-500 tracking-[2px] uppercase">Total Memory Value</span>
                      <span className="text-2xl font-mono text-white">${cart.reduce((a, b) => a + b.price, 0)}.00</span>
                    </div>
                    <button className="font-mono text-[10px] tracking-[3px] bg-blue-500 text-white px-8 py-3 uppercase hover:bg-white hover:text-black transition-colors">
                      INITIATE_CHECKOUT
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </main>
  );
}