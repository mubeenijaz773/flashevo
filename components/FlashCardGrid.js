import { LuCircleCheck, LuLoader } from 'react-icons/lu';
import FlashCard from './FlashCard';

export default function FlashCardGrid({ cards, onSave, onRegenerate, isLoading, count }) {
  if (isLoading) {
    return (
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-4 flex items-center justify-center gap-2">
          <LuLoader className="w-4 h-4 border-blue-500 animate-spin" />
          Generating your flashcards...
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[...Array(count || 6)].map((_, i) => (
            <div key={i} className="skeleton rounded-2xl" style={{ height: '240px' }} />
          ))}
        </div>
      </div>
    );
  }

  if (!cards || cards.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-2">
          <LuCircleCheck className="w-4 h-4 text-green-500" />
          {cards.length} flashcards generated
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">Click any card to flip</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((card, index) => (
          <FlashCard
            key={`${index}-${card.question.slice(0, 20)}`}
            card={card}
            index={index}
            onSave={onSave}
            onRegenerate={onRegenerate}
          />
        ))}
      </div>
    </div>
  );
}
