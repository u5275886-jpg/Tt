import React from 'react';
import {
  Trophy,
  Target,
  Users,
  MapPin,
  Clock,
  Key,
  Lock,
  ChevronRight,
  CheckCircle2,
  Gamepad2,
  Sparkles
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function TournamentCard({ tournament, onSelect, onRegister }) {
  const { userProfile } = useTournament();
  const isJoined = userProfile.joinedTournaments.includes(tournament.id);
  const isFull = tournament.filledSlots >= tournament.totalSlots;
  const isCompleted = tournament.status === 'COMPLETED';

  const progressPercent = Math.min(
    100,
    Math.round((tournament.filledSlots / tournament.totalSlots) * 100)
  );

  return (
    <div className="bg-[#151921] border border-gray-800 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between group">
      {/* Banner & Header Image */}
      <div className="relative h-44 overflow-hidden bg-gray-900">
        <img
          src={tournament.banner}
          alt={tournament.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151921] via-transparent to-black/60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="bg-amber-500 text-black font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-md tracking-wider flex items-center gap-1 shadow-md">
            <Gamepad2 className="w-3 h-3" /> {tournament.mode}
          </span>
          <span className="bg-black/70 backdrop-blur-md text-gray-200 border border-gray-700 font-bold text-[10px] px-2.5 py-1 rounded-md flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-400" /> {tournament.map}
          </span>
        </div>

        {/* Free Entry Ribbon */}
        {tournament.entryFee === 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-[10px] uppercase px-3 py-1 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
            <Sparkles className="w-3 h-3" /> FREE ENTRY
          </div>
        )}

        {/* Joined Indicator Banner */}
        {isJoined && (
          <div className="absolute bottom-3 left-3 bg-emerald-500/90 text-black font-extrabold text-xs px-3 py-1 rounded-lg backdrop-blur-md flex items-center gap-1.5 shadow-lg">
            <CheckCircle2 className="w-4 h-4" /> REGISTERED
          </div>
        )}

        {/* Start Time Badge */}
        <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-amber-400 font-bold text-xs px-2.5 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{tournament.startTime}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold font-heading text-white group-hover:text-amber-400 transition-colors line-clamp-1">
            {tournament.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1 line-clamp-2">
            {tournament.description}
          </p>
        </div>

        {/* Rewards Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 bg-[#0B0E14] p-3 rounded-xl border border-gray-800">
          <div className="text-center">
            <p className="text-[10px] text-gray-400 font-medium flex items-center justify-center gap-1">
              <Trophy className="w-3 h-3 text-amber-400" /> Prize Pool
            </p>
            <p className="text-sm font-black font-heading text-amber-400 mt-0.5">
              ₹{tournament.prizePool}
            </p>
          </div>

          <div className="text-center border-x border-gray-800 px-1">
            <p className="text-[10px] text-gray-400 font-medium flex items-center justify-center gap-1">
              <Target className="w-3 h-3 text-orange-400" /> Per Kill
            </p>
            <p className="text-sm font-black font-heading text-orange-400 mt-0.5">
              {tournament.perKillPrize > 0 ? `₹${tournament.perKillPrize}` : 'N/A'}
            </p>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-gray-400 font-medium">Entry Fee</p>
            <p className={`text-sm font-black font-heading mt-0.5 ${tournament.entryFee === 0 ? 'text-emerald-400' : 'text-white'}`}>
              {tournament.entryFee === 0 ? 'FREE' : `₹${tournament.entryFee}`}
            </p>
          </div>
        </div>

        {/* Slots Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 flex items-center gap-1 font-medium">
              <Users className="w-3.5 h-3.5 text-gray-500" /> Slots Filled
            </span>
            <span className="font-bold text-white font-mono">
              {tournament.filledSlots} / {tournament.totalSlots}
            </span>
          </div>
          <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                isFull
                  ? 'bg-red-500'
                  : progressPercent > 75
                  ? 'bg-gradient-to-r from-orange-500 to-red-500'
                  : 'bg-gradient-to-r from-amber-400 to-orange-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Room Credentials Preview Bar */}
        {isJoined && (
          <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl flex justify-between items-center">
            <div className="flex items-center gap-2 text-xs">
              <Key className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[10px] text-gray-400 font-medium">Room ID & Password</p>
                {tournament.roomId ? (
                  <p className="text-xs font-bold font-mono text-amber-300">
                    ID: {tournament.roomId} | Pass: {tournament.roomPassword}
                  </p>
                ) : (
                  <p className="text-[11px] text-amber-400/80 italic">Reveals 15m before start</p>
                )}
              </div>
            </div>
            {tournament.roomId ? (
              <span className="text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded font-extrabold uppercase">
                READY
              </span>
            ) : (
              <Lock className="w-4 h-4 text-amber-400/60" />
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onSelect(tournament)}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-1"
          >
            <span>Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {!isCompleted && (
            <button
              onClick={() => onRegister(tournament)}
              disabled={isJoined || isFull}
              className={`flex-1 font-bold text-xs py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1 ${
                isJoined
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                  : isFull
                  ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-amber-500/20 active:scale-95'
              }`}
            >
              {isJoined ? 'Joined' : isFull ? 'Slots Full' : 'Join Match'}
            </button>
          )}

          {isCompleted && (
            <div className="flex-1 bg-gray-900 border border-gray-800 text-gray-400 font-bold text-xs py-2.5 rounded-xl text-center">
              Finished
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
