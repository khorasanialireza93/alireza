import { Calendar, Flame, Trophy, Target } from 'lucide-react';

interface DailyProgressProps {
  currentStreak: number;
  bestStreak: number;
  totalScore: number;
  completedToday: boolean;
}

export function DailyProgress({ 
  currentStreak, 
  bestStreak, 
  totalScore,
  completedToday 
}: DailyProgressProps) {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
      <h2 className="text-2xl mb-6">Your Progress</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5" />
            <span className="text-sm opacity-90">Current Streak</span>
          </div>
          <div className="text-3xl">{currentStreak}</div>
          <div className="text-xs opacity-75">days</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5" />
            <span className="text-sm opacity-90">Best Streak</span>
          </div>
          <div className="text-3xl">{bestStreak}</div>
          <div className="text-xs opacity-75">days</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5" />
            <span className="text-sm opacity-90">Total Score</span>
          </div>
          <div className="text-3xl">{totalScore}</div>
          <div className="text-xs opacity-75">points</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5" />
            <span className="text-sm opacity-90">Today</span>
          </div>
          <div className="text-3xl">{completedToday ? '✓' : '-'}</div>
          <div className="text-xs opacity-75">
            {completedToday ? 'Completed' : 'Pending'}
          </div>
        </div>
      </div>
    </div>
  );
}
