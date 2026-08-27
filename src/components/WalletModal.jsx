import React, { useState } from 'react';
import {
  X,
  Wallet,
  PlusCircle,
  ArrowUpRight,
  History,
  QrCode,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Building2,
  Sparkles
} from 'lucide-react';
import { useTournament } from '../context/TournamentContext';

export default function WalletModal({ onClose }) {
  const { userProfile, transactions, addMoneyToWallet, withdrawWinnings } = useTournament();

  const [activeTab, setActiveTab] = useState('add'); // 'add', 'withdraw', 'history'
  const [addAmount, setAddAmount] = useState('100');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [upiId, setUpiId] = useState('');

  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  const handleAddCash = (e) => {
    e.preventDefault();
    setFeedback({ type: '', msg: '' });

    const success = addMoneyToWallet(addAmount);
    if (success) {
      setFeedback({ type: 'success', msg: `Successfully added ₹${addAmount} to your wallet!` });
      setTimeout(() => setFeedback({ type: '', msg: '' }), 3000);
    } else {
      setFeedback({ type: 'error', msg: 'Please enter a valid amount to deposit.' });
    }
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    setFeedback({ type: '', msg: '' });

    if (!upiId.includes('@')) {
      setFeedback({ type: 'error', msg: 'Please enter a valid UPI ID (e.g. 9876543210@paytm).' });
      return;
    }

    const res = withdrawWinnings(withdrawAmount, upiId);
    if (res.success) {
      setFeedback({ type: 'success', msg: res.message });
      setWithdrawAmount('');
      setTimeout(() => setFeedback({ type: '', msg: '' }), 4000);
    } else {
      setFeedback({ type: 'error', msg: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#151921] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden my-8">

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/80 text-gray-400 hover:text-white rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-950/60 via-orange-950/40 to-black p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-[#0B0E14] rounded-[14px] flex items-center justify-center text-amber-400">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black font-heading text-white">
                BOOYAH ESPORTS WALLET
              </h3>
              <p className="text-xs text-gray-400">
                Instant UPI Add Money & Winnings Withdrawal
              </p>
            </div>
          </div>

          {/* Wallet Balance Cards Bar */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="bg-[#0B0E14] p-3 rounded-2xl border border-gray-800">
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Total Balance</p>
              <p className="text-xl font-black font-mono text-amber-400 mt-0.5">₹{userProfile.walletBalance}</p>
            </div>

            <div className="bg-[#0B0E14] p-3 rounded-2xl border border-gray-800">
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Winnings Cash</p>
              <p className="text-xl font-black font-mono text-emerald-400 mt-0.5">₹{userProfile.winnings}</p>
            </div>

            <div className="bg-[#0B0E14] p-3 rounded-2xl border border-gray-800">
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Deposit Cash</p>
              <p className="text-xl font-black font-mono text-gray-300 mt-0.5">₹{userProfile.deposit}</p>
            </div>
          </div>
        </div>

        {/* Sub Tabs Navigation */}
        <div className="flex border-b border-gray-800 bg-[#0B0E14] px-6 pt-3 gap-4">
          {[
            { id: 'add', label: 'Add Cash', icon: PlusCircle },
            { id: 'withdraw', label: 'Withdraw Winnings', icon: ArrowUpRight },
            { id: 'history', label: 'Transactions', icon: History },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setFeedback({ type: '', msg: '' });
                }}
                className={`flex items-center gap-2 pb-3 text-xs font-bold transition-all border-b-2 ${
                  isActive
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="p-6">

          {/* Feedback Display */}
          {feedback.msg && (
            <div className={`mb-4 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`}>
              {feedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
              <span>{feedback.msg}</span>
            </div>
          )}

          {/* TAB 1: ADD CASH */}
          {activeTab === 'add' && (
            <form onSubmit={handleAddCash} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Select Deposit Amount (₹)
                </label>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {['50', '100', '250', '500'].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAddAmount(amt)}
                      className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
                        addAmount === amt
                          ? 'bg-amber-500 text-black border-amber-400 shadow-md'
                          : 'bg-[#0B0E14] text-gray-300 border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-xs text-amber-400 font-bold font-mono">₹</span>
                  <input
                    type="number"
                    min="10"
                    required
                    value={addAmount}
                    onChange={(e) => setAddAmount(e.target.value)}
                    placeholder="Enter custom amount"
                    className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl pl-8 pr-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Payment Methods Badges */}
              <div className="bg-[#0B0E14] p-4 rounded-2xl border border-gray-800 space-y-2">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Supported Payment Methods</p>
                <div className="flex items-center gap-3 text-xs text-gray-300 font-semibold">
                  <span className="flex items-center gap-1 bg-gray-800/60 px-2.5 py-1 rounded-lg border border-gray-700">
                    <QrCode className="w-3.5 h-3.5 text-amber-400" /> GPay / PhonePe
                  </span>
                  <span className="flex items-center gap-1 bg-gray-800/60 px-2.5 py-1 rounded-lg border border-gray-700">
                    <Building2 className="w-3.5 h-3.5 text-orange-400" /> Paytm UPI
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-xs py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-98 flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Simulate UPI Payment (Instant Credit)</span>
              </button>
            </form>
          )}

          {/* TAB 2: WITHDRAW WINNINGS */}
          {activeTab === 'withdraw' && (
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Enter Withdrawal Amount (₹)
                </label>
                <input
                  type="number"
                  min="50"
                  max={userProfile.walletBalance}
                  required
                  placeholder="Minimum withdrawal ₹50"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
                />
                <p className="text-[10px] text-gray-500 mt-1">Available for withdrawal: ₹{userProfile.walletBalance}</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Your UPI ID (VPA) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 9876543210@paytm or gamer@okaxis"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl flex items-center gap-2 text-xs text-amber-300">
                <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
                <span>Direct bank payout via IMPS / UPI. Takes 5 to 15 minutes.</span>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20 active:scale-98 flex items-center justify-center gap-1.5"
              >
                <ArrowUpRight className="w-4 h-4" />
                <span>Submit Withdrawal Request</span>
              </button>
            </form>
          )}

          {/* TAB 3: TRANSACTIONS HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <p className="text-center text-xs text-gray-500 py-8">No transactions found.</p>
              ) : (
                transactions.map((txn) => (
                  <div
                    key={txn.id}
                    className="bg-[#0B0E14] border border-gray-800 p-3 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          txn.type === 'DEPOSIT' || txn.type === 'WINNING'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {txn.type}
                        </span>
                        <span className="text-xs text-gray-300 font-semibold">{txn.details}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">{txn.date}</p>
                    </div>

                    <div className="text-right">
                      <p className={`text-sm font-black font-mono ${
                        txn.type === 'DEPOSIT' || txn.type === 'WINNING'
                          ? 'text-emerald-400'
                          : 'text-red-400'
                      }`}>
                        {txn.type === 'DEPOSIT' || txn.type === 'WINNING' ? '+' : '-'}₹{txn.amount}
                      </p>
                      <span className="text-[10px] text-gray-500 uppercase">{txn.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
