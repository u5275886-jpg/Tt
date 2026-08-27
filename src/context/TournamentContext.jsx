import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialTournaments, initialLeaderboard } from '../data/mockTournaments';

const TournamentContext = createContext();

export const TournamentProvider = ({ children }) => {
  // Load state from localStorage or initial defaults
  const [tournaments, setTournaments] = useState(() => {
    const saved = localStorage.getItem('booyah_tournaments');
    return saved ? JSON.parse(saved) : initialTournaments;
  });

  const [leaderboard, setLeaderboard] = useState(() => {
    const saved = localStorage.getItem('booyah_leaderboard');
    return saved ? JSON.parse(saved) : initialLeaderboard;
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('booyah_user_profile');
    return saved
      ? JSON.parse(saved)
      : {
          ign: 'BOOYAH_LEGEND',
          uid: '674910382',
          level: 68,
          walletBalance: 250,
          winnings: 180,
          deposit: 70,
          joinedTournaments: ['ffm-001'],
          teamMembers: ['BOOYAH_LEGEND', 'TEAM_FF_PRO', 'HEADSHOT_KING', 'BEAST_GAMER']
        };
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('booyah_transactions');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'txn-101',
            type: 'DEPOSIT',
            amount: 100,
            date: '2025-02-25 04:30 PM',
            status: 'SUCCESS',
            details: 'Added via UPI / PhonePe'
          },
          {
            id: 'txn-102',
            type: 'ENTRY_FEE',
            amount: 50,
            date: '2025-02-26 10:15 AM',
            status: 'SUCCESS',
            details: 'Joined BOOYAH GRAND CUP #102'
          },
          {
            id: 'txn-103',
            type: 'WINNING',
            amount: 200,
            date: '2025-02-26 09:45 PM',
            status: 'SUCCESS',
            details: 'Prize payout for 2nd place + 5 Kills'
          }
        ];
  });

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem('booyah_tournaments', JSON.stringify(tournaments));
  }, [tournaments]);

  useEffect(() => {
    localStorage.setItem('booyah_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('booyah_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('booyah_leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  // Actions
  const addMoneyToWallet = (amount) => {
    const num = Number(amount);
    if (isNaN(num) || num <= 0) return false;

    setUserProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + num,
      deposit: prev.deposit + num
    }));

    const newTxn = {
      id: `txn-${Date.now()}`,
      type: 'DEPOSIT',
      amount: num,
      date: new Date().toLocaleString(),
      status: 'SUCCESS',
      details: 'Added Cash via UPI Direct Pay'
    };

    setTransactions((prev) => [newTxn, ...prev]);
    return true;
  };

  const withdrawWinnings = (amount, upiId) => {
    const num = Number(amount);
    if (isNaN(num) || num <= 0 || num > userProfile.walletBalance) return { success: false, message: 'Insufficient balance or invalid amount' };

    setUserProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - num,
      winnings: Math.max(0, prev.winnings - num)
    }));

    const newTxn = {
      id: `txn-${Date.now()}`,
      type: 'WITHDRAWAL',
      amount: num,
      date: new Date().toLocaleString(),
      status: 'PROCESSING',
      details: `Payout transfer to ${upiId}`
    };

    setTransactions((prev) => [newTxn, ...prev]);
    return { success: true, message: 'Withdrawal request submitted! Funds will arrive within 15 mins.' };
  };

  const registerForTournament = (tournamentId, playerIgn, playerUid, squadMembers = []) => {
    const tourney = tournaments.find((t) => t.id === tournamentId);
    if (!tourney) return { success: false, message: 'Tournament not found' };

    if (userProfile.joinedTournaments.includes(tournamentId)) {
      return { success: false, message: 'You are already registered in this tournament!' };
    }

    if (tourney.filledSlots >= tourney.totalSlots) {
      return { success: false, message: 'Tournament slots are full!' };
    }

    if (userProfile.walletBalance < tourney.entryFee) {
      return { success: false, message: 'Insufficient Wallet Balance. Please add money to register.' };
    }

    // Deduct Fee
    setUserProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - tourney.entryFee,
      joinedTournaments: [...prev.joinedTournaments, tournamentId],
      ign: playerIgn || prev.ign,
      uid: playerUid || prev.uid
    }));

    // Update Tournament slots
    setTournaments((prev) =>
      prev.map((t) => (t.id === tournamentId ? { ...t, filledSlots: t.filledSlots + 1 } : t))
    );

    // Add Transaction
    const newTxn = {
      id: `txn-${Date.now()}`,
      type: 'ENTRY_FEE',
      amount: tourney.entryFee,
      date: new Date().toLocaleString(),
      status: 'SUCCESS',
      details: `Slot booked for ${tourney.title}`
    };
    setTransactions((prev) => [newTxn, ...prev]);

    return { success: true, message: 'Registration Successful! Check your Room ID in My Matches tab.' };
  };

  const updateProfile = (ign, uid) => {
    setUserProfile((prev) => ({
      ...prev,
      ign,
      uid
    }));
  };

  const updateRoomCredentials = (tournamentId, roomId, roomPassword) => {
    setTournaments((prev) =>
      prev.map((t) =>
        t.id === tournamentId ? { ...t, roomId, roomPassword } : t
      )
    );
  };

  const createTournament = (newTourney) => {
    const id = `ffm-${Date.now().toString().slice(-4)}`;
    const created = {
      ...newTourney,
      id,
      filledSlots: 0,
      status: 'UPCOMING',
      startTimestamp: Date.now() + 3600000 * 2
    };
    setTournaments((prev) => [created, ...prev]);
  };

  const completeTournament = (tournamentId, winnerName, winnerPrize) => {
    setTournaments((prev) =>
      prev.map((t) =>
        t.id === tournamentId
          ? { ...t, status: 'COMPLETED', winner: winnerName }
          : t
      )
    );
  };

  return (
    <TournamentContext.Provider
      value={{
        tournaments,
        leaderboard,
        userProfile,
        transactions,
        isAdmin,
        setIsAdmin,
        addMoneyToWallet,
        withdrawWinnings,
        registerForTournament,
        updateProfile,
        updateRoomCredentials,
        createTournament,
        completeTournament
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
};

export const useTournament = () => useContext(TournamentContext);
