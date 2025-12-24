import { Trophy, Star, TrendingUp, Calendar } from 'lucide-react';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  earnedPoints: number;
  newAchievements: string[];
  onContinue: () => void;
}

export function Results({ 
  score, 
  totalQuestions, 
  earnedPoints, 
  newAchievements,
  onContinue 
}: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const isPerfect = score === totalQuestions;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
          isPerfect 
            ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
            : percentage >= 70 
            ? 'bg-gradient-to-br from-green-400 to-emerald-500'
            : 'bg-gradient-to-br from-blue-400 to-purple-500'
        }`}>
          <Trophy className="w-12 h-12 text-white" />
        </div>

        <h2 className="text-3xl mb-2">
          {isPerfect ? 'Perfect Score!' : percentage >= 70 ? 'Great Job!' : 'Good Try!'}
        </h2>
        <p className="text-gray-600 mb-8">You've completed today's challenge</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Score</span>
            </div>
            <div className="text-2xl text-blue-600">{score}/{totalQuestions}</div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">Points</span>
            </div>
            <div className="text-2xl text-green-600">+{earnedPoints}</div>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">Accuracy</span>
            </div>
            <div className="text-2xl text-purple-600">{percentage}%</div>
          </div>
        </div>

        {newAchievements.length > 0 && (
          <div className="mb-8 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-300">
            <h3 className="flex items-center justify-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-yellow-600" />
              <span className="text-yellow-900">New Achievements!</span>
            </h3>
            <div className="space-y-2">
              {newAchievements.map((achievement, index) => (
                <div key={index} className="text-yellow-800">
                  🏆 {achievement}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 text-gray-500 mb-6">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">Come back tomorrow for a new challenge!</span>
        </div>

        <button
          onClick={onContinue}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
        >
          View Dashboard
        </button>
      </div>
    </div>
  );
}
