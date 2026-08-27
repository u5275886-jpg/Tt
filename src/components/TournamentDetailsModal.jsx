import React, { useState } from 'react';
import {
  X,
  Trophy,
  Target,
  Clock,
  MapPin,
  ShieldCheck,
  Key,
  Copy,
  Check,
  Lock,
  Users,
  Gamepad2,
  Award,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function TournamentDetailsModal({ tournament, onClose, onRegister }) {
  const { userProfile, isAdmin, updateRoomCredentials } = useTournament();
  const [copiedId, setCopiedId] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  // Admin Room ID Edit state
  const [adminRoomId, setAdminRoomId] = useState(tournament.roomId || '');
  const [adminRoomPass, setAdminRoomPass] = useState(tournament.roomPassword || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!tournament) return null;

  const isJoined = userProfile.joinedTournaments.includes(tournament.id);
  const isFull = tournament.filledSlots >= tournament.totalSlots;
  const isCompleted = tournament.status === 'COMPLETED';

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'id') {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } else {
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 2000);
    }
  };

  const handleAdminSaveCredentials = (e) => {
    e.preventDefault();
    updateRoomCredentials(tournament.id, adminRoomId, adminRoomPass);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#151921] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden my-8">

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-black/60 hover:bg-black/90 text-gray-300 hover:text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-gray-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header & Banner Image */}
        <div className="relative h-52 sm:h-64 bg-gray-900">
          <img
            src={tournament.banner}
            alt={tournament.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151921] via-black/40 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-amber-500 text-black font-extrabold text-xs px-3 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
              <Gamepad2 className="w-3.5 h-3.5" /> {tournament.mode}
            </span>
            <span className="bg-black/70 backdrop-blur-md text-gray-200 border border-gray-700 font-bold text-xs px-3 py-1 rounded-lg flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> {tournament.map}
            </span>
          </div>

          {/* Title Info Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-wide">
              {tournament.title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-amber-400 font-semibold mt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {tournament.startTime}
              </span>
              <span>•</span>
              <span className="text-gray-300">
                {tournament.type} Format
              </span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">

          {/* Key Metrics Row */}
          <div className="grid grid-cols-3 gap-3 bg-[#0B0E14] p-4 rounded-2xl border border-gray-800">
            <div className="text-center">
              <p className="text-xs text-gray-400 font-medium flex items-center justify-center gap-1">
                <Trophy className="w-4 h-4 text-amber-400" /> Total Prize
              </p>
              <p className="text-xl sm:text-2xl font-black font-heading text-amber-400 mt-1">
                ₹{tournament.prizePool}
              </p>
            </div>

            <div className="text-center border-x border-gray-800 px-2">
              <p className="text-xs text-gray-400 font-medium flex items-center justify-center gap-1">
                <Target className="w-4 h-4 text-orange-400" /> Per Kill
              </p>
              <p className="text-xl sm:text-2xl font-black font-heading text-orange-400 mt-1">
                {tournament.perKillPrize > 0 ? `₹${tournament.perKillPrize}` : 'N/A'}
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 font-medium">Entry Fee</p>
              <p className={`text-xl sm:text-2xl font-black font-heading mt-1 ${tournament.entryFee === 0 ? 'text-emerald-400' : 'text-white'}`}>
                {tournament.entryFee === 0 ? 'FREE' : `₹${tournament.entryFee}`}
              </p>
            </div>
          </div>

          {/* Room Credentials Unlock Area */}
          <div className="bg-gradient-to-r from-amber-950/40 via-gray-900 to-black p-5 rounded-2xl border border-amber-500/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-400" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Room ID & Password
                </h4>
              </div>
              {isJoined ? (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Slot Reserved
                </span>
              ) : (
                <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-amber-400" /> Locked for non-participants
                </span>
              )}
            </div>

            {isJoined ? (
              tournament.roomId ? (
                <div className="grid sm:grid-cols-2 gap-3 mt-3">
                  <div className="bg-[#151921] border border-gray-800 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Room ID</p>
                      <p className="text-base font-black font-mono text-amber-300">{tournament.roomId}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(tournament.roomId, 'id')}
                      className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
                      title="Copy Room ID"
                    >
                      {copiedId ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="bg-[#151921] border border-gray-800 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Password</p>
                      <p className="text-base font-black font-mono text-amber-300">{tournament.roomPassword}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(tournament.roomPassword, 'pass')}
                      className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
                      title="Copy Password"
                    >
                      {copiedPass ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl text-center">
                  <p className="text-xs text-amber-300 font-semibold">
                    ⏳ Room ID & Password will be published here 15 minutes before match start time.
                  </p>
                </div>
              )
            ) : (
              <p className="text-xs text-gray-400">
                Join this match to unlock the custom room credentials when they are broadcast by organizers.
              </p>
            )}
          </div>

          {/* Admin Panel Controls inside Modal if Admin mode active */}
          {isAdmin && (
            <div className="bg-red-950/30 border border-red-500/40 p-4 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Organizer Admin Controls
                </span>
                {saveSuccess && <span className="text-xs text-emerald-400 font-bold">Updated Room Credentials!</span>}
              </div>
              <form onSubmit={handleAdminSaveCredentials} className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Enter Room ID"
                  value={adminRoomId}
                  onChange={(e) => setAdminRoomId(e.target.value)}
                  className="bg-[#0B0E14] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
                <input
                  type="text"
                  placeholder="Enter Password"
                  value={adminRoomPass}
                  onChange={(e) => setAdminRoomPass(e.target.value)}
                  className="bg-[#0B0E14] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  className="col-span-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs py-2 rounded-xl transition-colors"
                >
                  Publish Room ID & Password
                </button>
              </form>
            </div>
          )}

          {/* Prize Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" /> Prize Distribution
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#0B0E14] p-3 rounded-xl border border-gray-800 text-center">
                <span className="text-xs text-gray-400 font-semibold">🥇 1st (Booyah)</span>
                <p className="text-base font-black font-heading text-amber-400 mt-0.5">₹{tournament.booyahReward}</p>
              </div>
              <div className="bg-[#0B0E14] p-3 rounded-xl border border-gray-800 text-center">
                <span className="text-xs text-gray-400 font-semibold">🥈 2nd Place</span>
                <p className="text-base font-black font-heading text-gray-300 mt-0.5">₹{tournament.secondReward}</p>
              </div>
              <div className="bg-[#0B0E14] p-3 rounded-xl border border-gray-800 text-center">
                <span className="text-xs text-gray-400 font-semibold">🥉 3rd Place</span>
                <p className="text-base font-black font-heading text-amber-600 mt-0.5">₹{tournament.thirdReward}</p>
              </div>
            </div>
          </div>

          {/* Match Rules & Regulations */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Tournament Rules & Guidelines
            </h4>
            <ul className="bg-[#0B0E14] border border-gray-800 rounded-2xl p-4 space-y-2">
              {tournament.rules.map((rule, idx) => (
                <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer Action */}
        <div className="p-4 sm:p-6 bg-[#0B0E14] border-t border-gray-800 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Entry Fee</p>
            <p className="text-xl font-black font-heading text-amber-400">
              {tournament.entryFee === 0 ? 'FREE' : `₹${tournament.entryFee}`}
            </p>
          </div>

          {!isCompleted ? (
            <button
              onClick={() => {
                onClose();
                onRegister(tournament);
              }}
              disabled={isJoined || isFull}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center gap-2 ${
                isJoined
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                  : isFull
                  ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-amber-500/20 active:scale-95'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{isJoined ? 'Already Registered' : isFull ? 'Slots Full' : 'Register Slot Now'}</span>
            </button>
          ) : (
            <span className="text-xs text-gray-500 font-bold uppercase">Match Ended</span>
          )}
        </div>
      </div>
    </div>
  );
}
