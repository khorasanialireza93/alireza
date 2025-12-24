import { Trophy, Medal, Award, User } from 'lucide-react';

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  streak: number;
  isCurrentUser?: boolean;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentUserId: string;
}

export function Leaderboard({ entries, currentUserId }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 text-center text-gray-500">#{rank}</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-6 h-6 text-yellow-500" />
        <h2 className="text-2xl">Leaderboard</h2>
      </div>

      <div className="space-y-3">
        {entries.map((entry, index) => {
          const rank = index + 1;
          const isCurrentUser = entry.id === currentUserId;
          
          return (
            <div
              key={entry.id}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                isCurrentUser 
                  ? 'bg-blue-50 border-2 border-blue-500' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex-shrink-0 w-8 flex justify-center">
                {getRankIcon(rank)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {isCurrentUser ? (
                    <User className="w-4 h-4 text-blue-600" />
                  ) : null}
                  <span className={isCurrentUser ? 'text-blue-600' : ''}>
                    {entry.name}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {entry.streak} day streak 🔥
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-xl">{entry.score}</div>
                <div className="text-sm text-gray-500">points</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
