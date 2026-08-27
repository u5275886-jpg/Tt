import React, { useState } from 'react';
import { TournamentProvider, useTournament } from './context/TournamentContext';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import TournamentCard from './components/TournamentCard';
import TournamentDetailsModal from './components/TournamentDetailsModal';
import RegisterModal from './components/RegisterModal';
import WalletModal from './components/WalletModal';
import AdminPanel from './components/AdminPanel';
import {
  Trophy,
  Flame,
  Crown,
  Users,
  ShieldCheck,
  ExternalLink,
  Key,
  CheckCircle2,
  Clock,
  Video,
  User,
  Medal,
  Award
} from 'lucide-react';

function MainApp() {
  const { tournaments, leaderboard, userProfile, isAdmin, updateProfile } = useTournament();

  const [activeTab, setActiveTab] = useState('tournaments'); // 'tournaments', 'my-matches', 'leaderboard'
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [registerTournament, setRegisterTournament] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Profile Form state
  const [editIgn, setEditIgn] = useState(userProfile.ign);
  const [editUid, setEditUid] = useState(userProfile.uid);
  const [profileSaved, setProfileSaved] = useState(false);

  // Filter Tournaments logic
  const filteredTournaments = tournaments.filter((t) => {
    // Category check
    let catMatch = true;
    if (selectedCategory === 'SQUAD') catMatch = t.mode.includes('SQUAD') && !t.mode.includes('4v4');
    if (selectedCategory === 'CLASH_SQUAD') catMatch = t.mode.includes('4v4') || t.type.includes('Clash');
    if (selectedCategory === 'SOLO') catMatch = t.mode.includes('SOLO');
    if (selectedCategory === 'FREE') catMatch = t.entryFee === 0;

    // Search query check
    let searchMatch = true;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      searchMatch =
        t.title.toLowerCase().includes(q) ||
        t.map.toLowerCase().includes(q) ||
        t.mode.toLowerCase().includes(q);
    }

    return catMatch && searchMatch;
  });

  const myJoinedMatches = tournaments.filter((t) =>
    userProfile.joinedTournaments.includes(t.id)
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(editIgn, editUid);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-gray-100 flex flex-col font-sans">

      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenWallet={() => setShowWalletModal(true)}
        onOpenProfile={() => setShowProfileModal(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* TAB 1: TOURNAMENT HUB */}
        {activeTab === 'tournaments' && (
          <div>
            <Banner
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Admin Organizer Panel if Active */}
            {isAdmin && (
              <div className="mb-8">
                <AdminPanel />
              </div>
            )}

            {/* Tournaments Grid Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black font-heading tracking-wide uppercase text-white flex items-center gap-2">
                  <Flame className="w-6 h-6 text-amber-500 fill-amber-500/20" />
                  Free Fire Max Matches ({filteredTournaments.length})
                </h2>
                <p className="text-xs text-gray-400">
                  Select a match, book your squad slot, and get custom room details!
                </p>
              </div>
            </div>

            {/* Tournaments Grid */}
            {filteredTournaments.length === 0 ? (
              <div className="bg-[#151921] border border-gray-800 rounded-3xl p-12 text-center max-w-lg mx-auto my-8">
                <Flame className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white">No Tournaments Found</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Try clearing your search query or selecting a different map category.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-4 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-xl text-xs font-bold transition-all"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTournaments.map((tourney) => (
                  <TournamentCard
                    key={tourney.id}
                    tournament={tourney}
                    onSelect={setSelectedTournament}
                    onRegister={setRegisterTournament}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY MATCHES */}
        {activeTab === 'my-matches' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-gray-900 via-[#151921] to-black border border-gray-800 p-6 rounded-3xl">
              <h2 className="text-3xl font-black font-heading text-white flex items-center gap-2">
                <Flame className="w-7 h-7 text-amber-400" />
                MY REGISTERED MATCHES ({myJoinedMatches.length})
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                View your slot confirmations, upcoming room credentials, and live streams.
              </p>
            </div>

            {myJoinedMatches.length === 0 ? (
              <div className="bg-[#151921] border border-gray-800 rounded-3xl p-12 text-center max-w-md mx-auto my-8">
                <Trophy className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white">No Registered Matches Yet</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Browse the tournament hub and join your first Free Fire Max match to earn cash rewards!
                </p>
                <button
                  onClick={() => setActiveTab('tournaments')}
                  className="mt-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
                >
                  Browse Matches Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {myJoinedMatches.map((t) => (
                  <div
                    key={t.id}
                    className="bg-[#151921] border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
                          {t.mode} • {t.map}
                        </span>
                        <h3 className="text-xl font-black font-heading text-white mt-1">
                          {t.title}
                        </h3>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-amber-400" /> {t.startTime}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-gray-400 block uppercase font-semibold">Prize Pool</span>
                        <span className="text-lg font-black font-heading text-amber-400">₹{t.prizePool}</span>
                      </div>
                    </div>

                    {/* Room ID Broadcast Container */}
                    <div className="bg-[#0B0E14] border border-amber-500/40 p-4 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
                          <Key className="w-4 h-4" /> Room Credentials
                        </span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">
                          VERIFIED
                        </span>
                      </div>

                      {t.roomId ? (
                        <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
                          <div className="bg-[#151921] p-2 rounded-lg border border-gray-800">
                            <span className="text-[10px] text-gray-400 block uppercase font-bold">Room ID</span>
                            <span className="text-sm font-black text-amber-300">{t.roomId}</span>
                          </div>
                          <div className="bg-[#151921] p-2 rounded-lg border border-gray-800">
                            <span className="text-[10px] text-gray-400 block uppercase font-bold">Password</span>
                            <span className="text-sm font-black text-amber-300">{t.roomPassword}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-amber-300/80 italic py-1">
                          🔒 Room ID & Password will be released here 15 minutes before match start.
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 text-xs">
                      <button
                        onClick={() => setSelectedTournament(t)}
                        className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                      >
                        View Match Details & Rules →
                      </button>

                      <div className="flex items-center gap-1 text-red-400 font-bold bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/20">
                        <Video className="w-3.5 h-3.5 animate-pulse" /> Live Broadcast
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: LEADERBOARD */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-950/60 via-gray-900 to-black border border-amber-500/30 p-6 rounded-3xl">
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-amber-400 fill-amber-400/20" />
                <div>
                  <h2 className="text-3xl font-black font-heading text-white">
                    BOOYAH ESPORTS LEADERBOARD
                  </h2>
                  <p className="text-xs text-gray-400">
                    Top Free Fire MAX players ranked by kills and total cash tournament earnings.
                  </p>
                </div>
              </div>
            </div>

            {/* Top 3 Podium Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {leaderboard.slice(0, 3).map((player) => (
                <div
                  key={player.id}
                  className={`relative p-6 rounded-3xl border flex flex-col items-center text-center shadow-xl ${
                    player.rank === 1
                      ? 'bg-gradient-to-b from-amber-500/20 via-[#151921] to-[#151921] border-amber-500/60 md:-translate-y-2'
                      : player.rank === 2
                      ? 'bg-gradient-to-b from-gray-400/20 via-[#151921] to-[#151921] border-gray-700'
                      : 'bg-gradient-to-b from-amber-700/20 via-[#151921] to-[#151921] border-amber-800/60'
                  }`}
                >
                  <div className="absolute top-3 right-3 text-2xl">
                    {player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : '🥉'}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-black border-2 border-amber-400 flex items-center justify-center text-3xl mb-3 shadow-lg">
                    {player.avatar}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white">{player.name}</h3>
                  <p className="text-[10px] text-gray-400 font-mono">UID: {player.uid}</p>

                  <div className="grid grid-cols-2 gap-2 w-full mt-4 pt-3 border-t border-gray-800">
                    <div className="bg-[#0B0E14] p-2 rounded-xl">
                      <p className="text-[10px] text-gray-400 font-semibold">Kills</p>
                      <p className="text-base font-black text-amber-400">{player.kills}</p>
                    </div>
                    <div className="bg-[#0B0E14] p-2 rounded-xl">
                      <p className="text-[10px] text-gray-400 font-semibold">Earnings</p>
                      <p className="text-base font-black text-emerald-400">₹{player.earnings}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Full Leaderboard Table */}
            <div className="bg-[#151921] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0B0E14] border-b border-gray-800 text-gray-400 uppercase font-semibold">
                    <th className="py-4 px-6">Rank</th>
                    <th className="py-4 px-6">Player IGN & UID</th>
                    <th className="py-4 px-6 text-center">Total Kills</th>
                    <th className="py-4 px-6 text-right">Total Winnings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {leaderboard.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-800/40 transition-colors">
                      <td className="py-4 px-6 font-bold font-mono text-amber-400">
                        #{item.rank}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{item.avatar}</span>
                          <div>
                            <p className="font-bold text-white text-sm">{item.name}</p>
                            <p className="text-[10px] text-gray-400 font-mono">UID: {item.uid}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center font-bold font-mono text-gray-200">
                        {item.kills} 🎯
                      </td>
                      <td className="py-4 px-6 text-right font-black font-mono text-emerald-400 text-sm">
                        ₹{item.earnings}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0E14] border-t border-gray-800 py-8 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-gray-400">
            Booyah Esports © 2025 - Premier Free Fire Max Tournament Platform
          </p>
          <p>
            Disclaimer: This application is an independent esports tournament organizer and is not affiliated with or endorsed by Garena Free Fire Max.
          </p>
        </div>
      </footer>

      {/* Modals */}
      {selectedTournament && (
        <TournamentDetailsModal
          tournament={selectedTournament}
          onClose={() => setSelectedTournament(null)}
          onRegister={(t) => {
            setSelectedTournament(null);
            setRegisterTournament(t);
          }}
        />
      )}

      {registerTournament && (
        <RegisterModal
          tournament={registerTournament}
          onClose={() => setRegisterTournament(null)}
          onOpenWallet={() => setShowWalletModal(true)}
        />
      )}

      {showWalletModal && (
        <WalletModal onClose={() => setShowWalletModal(false)} />
      )}

      {/* Profile Edit Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#151921] border border-gray-800 rounded-3xl p-6 max-w-md w-full space-y-4 relative shadow-2xl">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-xl font-black font-heading text-white flex items-center gap-2">
              <User className="w-5 h-5 text-amber-400" /> PLAYER PROFILE
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                  Free Fire MAX IGN
                </label>
                <input
                  type="text"
                  required
                  value={editIgn}
                  onChange={(e) => setEditIgn(e.target.value)}
                  className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                  Free Fire MAX Game UID
                </label>
                <input
                  type="text"
                  required
                  value={editUid}
                  onChange={(e) => setEditUid(e.target.value)}
                  className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {profileSaved && (
                <p className="text-xs text-emerald-400 font-bold">Profile details updated!</p>
              )}

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs py-2.5 rounded-xl transition-all"
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <TournamentProvider>
      <MainApp />
    </TournamentProvider>
  );
}
