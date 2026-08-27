import React, { useState } from 'react';
import {
  ShieldAlert,
  PlusCircle,
  Key,
  Trophy,
  CheckCircle2,
  Sparkles,
  Gamepad2,
  Calendar
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function AdminPanel() {
  const { tournaments, createTournament, updateRoomCredentials, completeTournament } = useTournament();

  const [activeSubTab, setActiveSubTab] = useState('create'); // 'create', 'rooms', 'complete'
  const [successNotice, setSuccessNotice] = useState('');

  // Form State for New Match
  const [formData, setFormData] = useState({
    title: '',
    mode: 'SQUAD',
    type: 'Battle Royale',
    map: 'Bermuda',
    startTime: 'Today, 09:00 PM IST',
    entryFee: 50,
    perKillPrize: 20,
    prizePool: 2000,
    booyahReward: 500,
    secondReward: 300,
    thirdReward: 150,
    totalSlots: 48,
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    description: 'Competitive Free Fire MAX tournament.',
    rules: [
      'Mobile players only (No Emulators).',
      'Hacking or glitch exploiting leads to permanent ban.',
      'Must enter room with registered FF MAX UID.'
    ],
    roomId: '',
    roomPassword: ''
  });

  // Room Creds state
  const [selectedTourneyId, setSelectedTourneyId] = useState(tournaments[0]?.id || '');
  const [roomId, setRoomId] = useState('');
  const [roomPassword, setRoomPassword] = useState('');

  // Complete Match state
  const [winnerName, setWinnerName] = useState('');

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    createTournament(formData);
    setSuccessNotice('New Free Fire MAX Tournament successfully hosted!');
    setTimeout(() => setSuccessNotice(''), 3000);
    setFormData({
      title: '',
      mode: 'SQUAD',
      type: 'Battle Royale',
      map: 'Bermuda',
      startTime: 'Today, 09:00 PM IST',
      entryFee: 50,
      perKillPrize: 20,
      prizePool: 2000,
      booyahReward: 500,
      secondReward: 300,
      thirdReward: 150,
      totalSlots: 48,
      banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
      description: 'Competitive Free Fire MAX tournament.',
      rules: ['Mobile players only.', 'No hacks allowed.'],
      roomId: '',
      roomPassword: ''
    });
  };

  const handleSaveRoomCreds = (e) => {
    e.preventDefault();
    if (!selectedTourneyId) return;
    updateRoomCredentials(selectedTourneyId, roomId, roomPassword);
    setSuccessNotice('Room ID & Password published to registered players!');
    setTimeout(() => setSuccessNotice(''), 3000);
  };

  const handleMarkComplete = (e) => {
    e.preventDefault();
    if (!selectedTourneyId || !winnerName) return;
    completeTournament(selectedTourneyId, winnerName);
    setSuccessNotice(`Tournament marked as completed! Winner declared: ${winnerName}`);
    setTimeout(() => setSuccessNotice(''), 3000);
    setWinnerName('');
  };

  return (
    <div className="bg-[#151921] border border-red-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-amber-600 p-0.5 shadow-lg shadow-red-500/20">
            <div className="w-full h-full bg-[#0B0E14] rounded-[14px] flex items-center justify-center text-red-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black font-heading text-white tracking-wide">
              ORGANIZER ADMIN CONTROL CENTER
            </h2>
            <p className="text-xs text-gray-400">
              Host Free Fire Max Tournaments, Broadcast Room Credentials & Award Winners
            </p>
          </div>
        </div>

        {/* Admin Navigation Pills */}
        <div className="flex items-center gap-2 bg-[#0B0E14] p-1.5 rounded-2xl border border-gray-800">
          <button
            onClick={() => setActiveSubTab('create')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'create'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Host Match</span>
          </button>

          <button
            onClick={() => setActiveSubTab('rooms')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'rooms'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Broadcast Room ID</span>
          </button>

          <button
            onClick={() => setActiveSubTab('complete')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'complete'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Declare Winner</span>
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successNotice && (
        <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-2xl text-emerald-400 text-xs font-bold flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successNotice}</span>
        </div>
      )}

      {/* SUB-TAB 1: CREATE TOURNAMENT */}
      {activeSubTab === 'create' && (
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Tournament Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BOOYAH MEGA CHAMPIONSHIP #5"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Game Mode *
              </label>
              <select
                value={formData.mode}
                onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="SQUAD">SQUAD (4 Players)</option>
                <option value="DUO">DUO (2 Players)</option>
                <option value="SOLO">SOLO (Single Player)</option>
                <option value="SQUAD 4v4">CLASH SQUAD 4v4</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Map *
              </label>
              <select
                value={formData.map}
                onChange={(e) => setFormData({ ...formData, map: e.target.value })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="Bermuda">Bermuda</option>
                <option value="Purgatory">Purgatory</option>
                <option value="Kalahari">Kalahari</option>
                <option value="Alpine">Alpine</option>
                <option value="Bermuda CS">Bermuda CS (Clash Squad)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Start Time String *
              </label>
              <input
                type="text"
                required
                placeholder="Today, 09:30 PM IST"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Entry Fee (₹) *
              </label>
              <input
                type="number"
                min="0"
                required
                value={formData.entryFee}
                onChange={(e) => setFormData({ ...formData, entryFee: Number(e.target.value) })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Per Kill Reward (₹)
              </label>
              <input
                type="number"
                min="0"
                value={formData.perKillPrize}
                onChange={(e) => setFormData({ ...formData, perKillPrize: Number(e.target.value) })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Total Prize Pool (₹) *
              </label>
              <input
                type="number"
                min="0"
                required
                value={formData.prizePool}
                onChange={(e) => setFormData({ ...formData, prizePool: Number(e.target.value) })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Total Slots *
              </label>
              <input
                type="number"
                min="2"
                required
                value={formData.totalSlots}
                onChange={(e) => setFormData({ ...formData, totalSlots: Number(e.target.value) })}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-lg shadow-red-500/20 active:scale-98 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Publish Free Fire MAX Tournament</span>
          </button>
        </form>
      )}

      {/* SUB-TAB 2: BROADCAST ROOM ID */}
      {activeSubTab === 'rooms' && (
        <form onSubmit={handleSaveRoomCreds} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Select Active Tournament
            </label>
            <select
              value={selectedTourneyId}
              onChange={(e) => {
                setSelectedTourneyId(e.target.value);
                const t = tournaments.find((x) => x.id === e.target.value);
                if (t) {
                  setRoomId(t.roomId || '');
                  setRoomPassword(t.roomPassword || '');
                }
              }}
              className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
            >
              {tournaments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.filledSlots}/{t.totalSlots} Players)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Custom Room ID *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 9841205"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Custom Room Password *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. FFMAX99"
              value={roomPassword}
              onChange={(e) => setRoomPassword(e.target.value)}
              className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-lg shadow-red-500/20 active:scale-98"
          >
            Broadcast Credentials to Joined Players
          </button>
        </form>
      )}

      {/* SUB-TAB 3: COMPLETE & DECLARE WINNER */}
      {activeSubTab === 'complete' && (
        <form onSubmit={handleMarkComplete} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Select Finished Tournament
            </label>
            <select
              value={selectedTourneyId}
              onChange={(e) => setSelectedTourneyId(e.target.value)}
              className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
            >
              {tournaments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} - Status: {t.status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
              Winning Player / Squad IGN *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. TEAM ELITE (32 Kills)"
              value={winnerName}
              onChange={(e) => setWinnerName(e.target.value)}
              className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-98"
          >
            Mark Complete & Distribute Prize Money
          </button>
        </form>
      )}
    </div>
  );
}
