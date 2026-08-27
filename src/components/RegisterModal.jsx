import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Gamepad2,
  Wallet,
  Plus,
  AlertCircle,
  Users,
  CheckCircle2,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function RegisterModal({ tournament, onClose, onOpenWallet }) {
  const { userProfile, registerForTournament } = useTournament();

  const [ign, setIgn] = useState(userProfile.ign || '');
  const [uid, setUid] = useState(userProfile.uid || '');
  const [squadNames, setSquadNames] = useState([
    userProfile.ign || '',
    'Teammate 2',
    'Teammate 3',
    'Teammate 4'
  ]);

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!tournament) return null;

  const isSquadMode = tournament.mode.includes('SQUAD') || tournament.mode.includes('DUO');
  const hasEnoughBalance = userProfile.walletBalance >= tournament.entryFee;

  const handleSquadMemberChange = (index, val) => {
    const updated = [...squadNames];
    updated[index] = val;
    setSquadNames(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!ign.trim() || !uid.trim()) {
      setErrorMsg('Please provide your Free Fire MAX In-Game Name and UID.');
      return;
    }

    if (uid.length < 7 || isNaN(uid)) {
      setErrorMsg('Please enter a valid numeric Free Fire MAX UID (min 7 digits).');
      return;
    }

    const res = registerForTournament(tournament.id, ign, uid, squadNames);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        onClose();
      }, 1800);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#151921] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in duration-200">

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/80 text-gray-400 hover:text-white rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-amber-950/60 via-orange-950/40 to-black p-6 border-b border-gray-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase mb-2">
            <Gamepad2 className="w-3.5 h-3.5" /> Slot Reservation
          </div>
          <h3 className="text-2xl font-black font-heading text-white line-clamp-1">
            {tournament.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Map: <span className="text-gray-200 font-semibold">{tournament.map}</span> • Mode: <span className="text-amber-400 font-semibold">{tournament.mode}</span>
          </p>
        </div>

        {/* Registration Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Wallet Balance Summary Card */}
          <div className="bg-[#0B0E14] border border-gray-800 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Your Wallet Balance</p>
                <p className="text-lg font-black font-mono text-amber-400">₹{userProfile.walletBalance}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase font-semibold">Match Entry Fee</p>
              <p className="text-lg font-black font-mono text-white">
                {tournament.entryFee === 0 ? 'FREE' : `₹${tournament.entryFee}`}
              </p>
            </div>
          </div>

          {/* Insufficient Funds Warning & Direct Add Money CTA */}
          {!hasEnoughBalance && (
            <div className="bg-red-500/10 border border-red-500/40 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-red-400 text-xs font-semibold">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>You need ₹{tournament.entryFee - userProfile.walletBalance} more to join.</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWallet();
                }}
                className="bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-md shrink-0"
              >
                <Plus className="w-3.5 h-3.5" /> Add Cash
              </button>
            </div>
          )}

          {/* Player Free Fire Credentials Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" /> Free Fire MAX In-Game Name (IGN) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BOOYAH_LEGEND"
                value={ign}
                onChange={(e) => setIgn(e.target.value)}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Free Fire MAX Game UID *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 674910382"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Squad Members Roster if Squad Match */}
            {isSquadMode && (
              <div className="space-y-2 pt-2 border-t border-gray-800">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-orange-400" /> Team Roster (Squad/Duo IGNs)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {squadNames.slice(0, tournament.mode.includes('DUO') ? 2 : 4).map((name, index) => (
                    <input
                      key={index}
                      type="text"
                      placeholder={`Player ${index + 1} IGN`}
                      value={name}
                      onChange={(e) => handleSquadMemberChange(index, e.target.value)}
                      className="bg-[#0B0E14] border border-gray-800 rounded-xl px-3 py-2 text-xs text-gray-300 placeholder-gray-600 focus:outline-none focus:border-amber-500"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/40 p-3 rounded-xl text-red-400 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/40 p-3 rounded-xl text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={!hasEnoughBalance}
            className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition-all shadow-xl flex items-center justify-center gap-2 ${
              hasEnoughBalance
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-amber-500/20 active:scale-98'
                : 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Confirm & Pay ₹{tournament.entryFee}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
