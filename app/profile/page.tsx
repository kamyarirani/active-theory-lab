"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrambleText } from '@/components/ui/ScrambleText';
import Link from 'next/link';
import DNABackground from '@/components/home/WebGL_DNA/DNABackground';

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('IDENTITY');
  const [user, setUser] = useState({ name: 'Neo Anderson', email: 'neo@matrix.net', bio: 'Digital architect.' });
  const [cart, setCart] = useState([{ id: 1, name: 'CYBER_MODULE_X1', price: 450 }, { id: 2, name: 'NEURAL_INTERFACE', price: 1200 }]);

  useEffect(() => {
    if (localStorage.getItem('userRole') !== 'user') router.push('/login');
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  };

  return (
    <main className="h-screen bg-black text-white overflow-hidden relative selection:bg-white selection:text-black">
      <div className="fixed inset-0 z-0 opacity-40"><DNABackground variant="projects" /></div>
      
      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col p-6 md:p-12">
        <header className="flex justify-between items-end border-b border-white/10 pb-8 mb-8">
          <div>
            <Link href="/" className="font-mono text-[10px] text-gray-400 hover:text-white transition-colors">← RETURN_TO_MATRIX</Link>
            <h1 className="text-4xl md:text-6xl uppercase mt-4" style={{ fontFamily: 'Italiana, serif' }}>
               <ScrambleText isActive={true} duration={1000}>USER_PROFILE</ScrambleText>
            </h1>
          </div>
          <button onClick={handleLogout} className="font-mono text-[10px] border border-red-500/50 px-4 py-2 text-red-500 hover:bg-red-500 hover:text-white transition-all">TERMINATE_SESSION</button>
        </header>

        <div className="flex flex-col md:flex-row gap-10 h-full overflow-hidden">
          {/* Tabs Navigation */}
          <div className="flex md:flex-col gap-2 font-mono text-[10px] tracking-widest">
            {['IDENTITY', 'FAVORITES', 'CART'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`p-4 text-left border-l-2 transition-all ${activeTab === tab ? 'border-white bg-white/10 text-white' : 'border-white/10 text-gray-500'}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 p-8 overflow-y-auto rounded-sm">
            <AnimatePresence mode="wait">
              {activeTab === 'IDENTITY' && (
                <motion.div key="1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <h2 className="text-2xl font-light border-b border-white/10 pb-4">CORE_IDENTITY_SETTINGS</h2>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-gray-400">USER_NAME</label>
                      <input type="text" value={user.name} onChange={(e)=>setUser({...user, name: e.target.value})} className="bg-transparent border-b border-white/20 p-2 font-sans focus:outline-none focus:border-white transition-all" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-gray-400">EMAIL_LINK</label>
                      <input type="text" value={user.email} onChange={(e)=>setUser({...user, email: e.target.value})} className="bg-transparent border-b border-white/20 p-2 font-sans focus:outline-none focus:border-white transition-all" />
                    </div>
                  </div>
                  <button className="bg-white text-black font-mono text-[10px] px-8 py-3 mt-4 hover:bg-blue-500 hover:text-white transition-all">SYNC_CHANGES</button>
                </motion.div>
              )}

              {activeTab === 'FAVORITES' && (
                <motion.div key="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-4">
                   {[1, 2].map(i => (
                     <div key={i} className="aspect-video bg-white/5 border border-white/10 flex items-center justify-center font-mono text-[10px] text-gray-500 group hover:border-white transition-all">
                        SAVED_PROJECT_0{i}
                     </div>
                   ))}
                </motion.div>
              )}

              {activeTab === 'CART' && (
                <motion.div key="3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-full">
                  <h2 className="text-2xl font-light border-b border-white/10 pb-4 mb-6">PENDING_ACQUISITIONS</h2>
                  <div className="flex-1 space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center border border-white/10 p-4 font-mono text-[11px]">
                        <span>{item.name}</span>
                        <span className="text-blue-400">${item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/20 pt-6 mt-6 flex justify-between items-center">
                    <span className="font-mono text-xl">TOTAL: ${cart.reduce((a,b)=> a+b.price, 0)}</span>
                    <button className="bg-blue-600 px-10 py-3 font-mono text-[10px] hover:bg-white hover:text-black transition-all">CHECKOUT</button>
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