import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

interface TriviaQuestionProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}

export function TriviaQuestion({ 
  question, 
  onAnswer, 
  questionNumber, 
  totalQuestions 
}: TriviaQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleSelectAnswer = (index: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(index);
    setHasAnswered(true);
    
    const isCorrect = index === question.correctAnswer;
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getOptionStyle = (index: number) => {
    if (!hasAnswered) {
      return 'hover:bg-blue-50 hover:border-blue-300 cursor-pointer';
    }
    
    if (index === question.correctAnswer) {
      return 'bg-green-50 border-green-500';
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return 'bg-red-50 border-red-500';
    }
    
    return 'opacity-50';
  };

  const getOptionIcon = (index: number) => {
    if (!hasAnswered) return null;
    
    if (index === question.correctAnswer) {
      return <CheckCircle2 className="w-6 h-6 text-green-600" />;
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return <XCircle className="w-6 h-6 text-red-600" />;
    }
    
    return null;
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
            {question.category}
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <h2 className="text-2xl mb-8">{question.question}</h2>
        
        <div className="space-y-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelectAnswer(index)}
              disabled={hasAnswered}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between ${getOptionStyle(index)}`}
            >
              <span className="text-left">{option}</span>
              {getOptionIcon(index)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
