import React, { useState } from 'react';
import {
  Flame,
  Wallet,
  Plus,
  Trophy,
  User,
  ShieldAlert,
  Crown,
  Search,
  Sparkles,
  Gamepad2
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function Navbar({ activeTab, setActiveTab, onOpenWallet, onOpenProfile, searchQuery, setSearchQuery }) {
  const { userProfile, isAdmin, setIsAdmin } = useTournament();
  const [showAdminToast, setShowAdminToast] = useState(false);

  const toggleAdminMode = () => {
    setIsAdmin(!isAdmin);
    setShowAdminToast(true);
    setTimeout(() => setShowAdminToast(false), 3000);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E14]/95 backdrop-blur-md border-b border-gray-800">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 px-4 py-1 text-xs text-white flex justify-between items-center font-medium">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <span className="bg-black/30 text-amber-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> LIVE
          </span>
          <span className="truncate">🔥 ₹50,000+ Daily Prize Pools in Free Fire Max Tournaments! Play & Earn Instantly.</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px] font-semibold">
          <span className="text-amber-200 flex items-center gap-1">
            <Crown className="w-3.5 h-3.5" /> Instant UPI Withdrawal
          </span>
          <span>•</span>
          <span className="text-white">Anti-Cheat Protected</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('tournaments')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 p-0.5 shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#0B0E14] rounded-[10px] flex items-center justify-center">
                <Flame className="w-6 h-6 text-amber-400 fill-amber-500/30 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black font-heading tracking-wider bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
                  BOOYAH
                </span>
                <span className="text-2xl font-black font-heading tracking-wider text-white">
                  ESPORTS
                </span>
              </div>
              <p className="text-[10px] text-gray-400 tracking-widest uppercase font-semibold -mt-1 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-amber-500"></span> Free Fire Max Hub
              </p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search CS 4v4, Bermuda, Solo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#151921] border border-gray-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-[#151921] p-1 rounded-xl border border-gray-800">
            {[
              { id: 'tournaments', label: 'Tournaments', icon: Gamepad2 },
              { id: 'my-matches', label: 'My Matches', icon: Flame },
              { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-md shadow-amber-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Admin Toggle Switch */}
            <button
              onClick={toggleAdminMode}
              title="Toggle Admin Organizer Panel"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                isAdmin
                  ? 'bg-red-500/10 border-red-500 text-red-400 shadow-lg shadow-red-500/10'
                  : 'bg-gray-800/60 border-gray-700 text-gray-400 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Admin Mode ON' : 'Organizer Mode'}</span>
            </button>

            {/* Wallet Button */}
            <button
              onClick={onOpenWallet}
              className="flex items-center gap-2 bg-[#151921] hover:bg-[#1C222D] border border-amber-500/40 hover:border-amber-500/80 px-3 py-1.5 rounded-xl transition-all shadow-md group"
            >
              <div className="w-6 h-6 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                <Wallet className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-medium leading-none">Wallet</p>
                <p className="text-xs font-bold text-amber-400 font-mono">₹{userProfile.walletBalance}</p>
              </div>
              <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center ml-1">
                <Plus className="w-3 h-3" />
              </div>
            </button>

            {/* User Profile Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 bg-[#151921] hover:bg-gray-800 border border-gray-800 rounded-xl transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                {userProfile.ign.substring(0, 2).toUpperCase()}
              </div>
              <div className="hidden xl:block text-left pr-1">
                <p className="text-xs font-bold text-white max-w-[100px] truncate">{userProfile.ign}</p>
                <p className="text-[10px] text-gray-400 leading-none">UID: {userProfile.uid.substring(0, 6)}...</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-gray-800/80 bg-[#0E1219] py-2 px-2">
        {[
          { id: 'tournaments', label: 'Tournaments', icon: Gamepad2 },
          { id: 'my-matches', label: 'My Matches', icon: Flame },
          { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                isActive ? 'text-amber-400' : 'text-gray-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <button
          onClick={toggleAdminMode}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold ${
            isAdmin ? 'text-red-400' : 'text-gray-400'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Admin</span>
        </button>
      </div>

      {/* Admin Toast Notice */}
      {showAdminToast && (
        <div className="fixed bottom-6 right-6 bg-[#151921] border border-amber-500/50 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-50 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-xs font-bold">Admin Mode {isAdmin ? 'Enabled' : 'Disabled'}</p>
            <p className="text-[11px] text-gray-400">
              {isAdmin ? 'You can now create matches & update Room IDs!' : 'Switched back to Player perspective.'}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
