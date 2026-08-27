import React from 'react';
import { Flame, ShieldCheck, Zap, Award, Sparkles, Sword } from 'lucide-react';

export default function Banner({ onSelectCategory, selectedCategory }) {
  const categories = [
    { id: 'ALL', label: 'All Matches', badge: 'Active' },
    { id: 'SQUAD', label: 'Squad BR', badge: 'Bermuda/Alpine' },
    { id: 'CLASH_SQUAD', label: 'Clash Squad 4v4', badge: 'Knockout' },
    { id: 'SOLO', label: 'Solo Booyah', badge: 'Per Kill Cash' },
    { id: 'FREE', label: 'Free Entry', badge: '₹0 Fee' },
  ];

  return (
    <div className="relative overflow-hidden mb-8">
      {/* Hero Banner Container */}
      <div className="relative rounded-3xl bg-gradient-to-r from-gray-900 via-amber-950/40 to-black border border-amber-500/20 p-6 md:p-8 shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Official Free Fire Max Esports Arena
            </div>

            <h1 className="text-4xl md:text-5xl font-black font-heading tracking-wide uppercase text-white leading-none">
              SHOW YOUR SKILLS. <br />
              CLAIM THE <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">BOOYAH!</span>
            </h1>

            <p className="text-gray-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              Join daily verified Free Fire Max Battle Royale & Clash Squad matches. Play with your squad, get rewards per kill, and withdraw winnings directly to your UPI ID.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="bg-[#151921]/80 border border-gray-800 p-2.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
                  <Zap className="w-3.5 h-3.5" /> Daily Matches
                </div>
                <p className="text-lg font-black font-heading text-white mt-0.5">50+ LIVE</p>
              </div>

              <div className="bg-[#151921]/80 border border-gray-800 p-2.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-orange-400 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" /> Total Payouts
                </div>
                <p className="text-lg font-black font-heading text-white mt-0.5">₹1,50,000+</p>
              </div>

              <div className="bg-[#151921]/80 border border-gray-800 p-2.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Fair Play
                </div>
                <p className="text-lg font-black font-heading text-white mt-0.5">100% Anti-Cheat</p>
              </div>
            </div>
          </div>

          {/* Banner Graphic badge */}
          <div className="md:col-span-4 hidden md:flex flex-col items-center justify-center text-center p-6 bg-[#151921]/60 rounded-2xl border border-gray-800/80">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 p-1 mb-3 shadow-xl shadow-amber-500/20 animate-pulse">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                <Sword className="w-10 h-10 text-amber-400" />
              </div>
            </div>
            <h3 className="text-xl font-black font-heading text-white">READY FOR BOOYAH?</h3>
            <p className="text-xs text-gray-400 mt-1">Get Room ID & Password in app 15 mins before match start!</p>
          </div>
        </div>

        {/* Filter Categories Pills */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black border-amber-400 shadow-lg shadow-amber-500/20'
                    : 'bg-[#151921] text-gray-300 border-gray-800 hover:border-gray-700 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                  isSelected ? 'bg-black/20 text-black' : 'bg-gray-800 text-amber-400'
                }`}>
                  {cat.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
