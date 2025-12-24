import { Trophy, Flame, Zap, Star, Crown, TrendingUp, Lock } from 'lucide-react';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

interface AchievementBadgesProps {
  achievements: Achievement[];
}

export function AchievementBadges({ achievements }: AchievementBadgesProps) {
  const getIcon = (iconName: string, unlocked: boolean) => {
    const className = `w-8 h-8 ${unlocked ? 'text-yellow-500' : 'text-gray-300'}`;
    
    switch (iconName) {
      case 'trophy':
        return <Trophy className={className} />;
      case 'flame':
        return <Flame className={className} />;
      case 'zap':
        return <Zap className={className} />;
      case 'star':
        return <Star className={className} />;
      case 'crown':
        return <Crown className={className} />;
      case 'trending':
        return <TrendingUp className={className} />;
      default:
        return <Lock className={className} />;
    }
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl">Achievements</h2>
        <span className="text-sm text-gray-500">
          {unlockedCount} / {achievements.length}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`p-4 rounded-lg border-2 transition-all ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-300'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <div className={`p-3 rounded-full ${
                achievement.unlocked ? 'bg-yellow-100' : 'bg-gray-200'
              }`}>
                {getIcon(achievement.icon, achievement.unlocked)}
              </div>
              <h3 className={`text-sm ${
                achievement.unlocked ? 'text-gray-900' : 'text-gray-400'
              }`}>
                {achievement.name}
              </h3>
              <p className={`text-xs ${
                achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
              }`}>
                {achievement.description}
              </p>
              {achievement.unlocked && achievement.unlockedDate && (
                <span className="text-xs text-yellow-600">
                  Unlocked {achievement.unlockedDate}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
