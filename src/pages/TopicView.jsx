import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiArrowLeft, 
  HiOutlineBookmark, 
  HiBookmark, 
  HiCheckCircle, 
  HiOutlineCheckCircle,
  HiStar,
  HiFilter
} from 'react-icons/hi';
import { useAppContext } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

const QuestionCard = ({ question, topicId }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  const { bookmarks, toggleBookmark, progress, updateProgress } = useAppContext();
  
  const isBookmarked = bookmarks.includes(question.id);
  const isCompleted = progress[topicId]?.includes(question.id);

  const getDifficultyVariant = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'error';
      default: return 'slate';
    }
  };

  return (
    <motion.div layout className="mb-6">
      <Card className="!p-0 overflow-hidden border-none shadow-lg">
        <div className="p-6">
          <div className="flex justify-between items-start gap-4 mb-4">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                {question.mostAsked && (
                  <Badge variant="warning">
                    <span className="flex items-center gap-1"><HiStar className="w-3 h-3" /> Most Asked</span>
                  </Badge>
                )}
                {question.difficulty && (
                  <Badge variant={getDifficultyVariant(question.difficulty)}>
                    {question.difficulty}
                  </Badge>
                )}
              </div>
              <h3 className="text-lg font-bold leading-tight">{question.question}</h3>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); toggleBookmark(question.id); }}
                className={`p-2 rounded-lg transition-colors ${isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                {isBookmarked ? <HiBookmark className="w-5 h-5" /> : <HiOutlineBookmark className="w-5 h-5" />}
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); updateProgress(topicId, question.id, !isCompleted); }}
                className={`p-2 rounded-lg transition-colors ${isCompleted ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                {isCompleted ? <HiCheckCircle className="w-5 h-5" /> : <HiOutlineCheckCircle className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="text-primary-500 font-semibold text-sm hover:underline flex items-center gap-1"
          >
            {showAnswer ? 'Hide Answer' : 'Show Answer'}
          </button>
        </div>

        <AnimatePresence>
          {showAnswer && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
            >
              <div className="p-6 text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 font-medium whitespace-pre-wrap">
                  {question.answer}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
};

const TopicView = ({ topic, onBack }) => {
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [showMostAskedOnly, setShowMostAskedOnly] = useState(false);

  const filteredQuestions = topic.questions.filter(q => {
    const matchesDifficulty = difficultyFilter === 'all' || q.difficulty?.toLowerCase() === difficultyFilter;
    const matchesMostAsked = !showMostAskedOnly || q.mostAsked;
    return matchesDifficulty && matchesMostAsked;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-primary-500 transition-colors mb-6 group"
      >
        <HiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6 flex-wrap">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{topic.title}</h1>
            <Badge variant="primary">{topic.questions.length} Concepts</Badge>
          </div>
          <p className="text-slate-500">Master {topic.title} with active recall.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 bg-slate-100 dark:bg-slate-800 p-2 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <HiFilter className="w-4 h-4" /> Filters
          </div>
          
          <div className="flex bg-white dark:bg-slate-900 rounded-xl p-1 shadow-sm">
            {['all', 'easy', 'medium', 'hard'].map(level => (
              <button
                key={level}
                onClick={() => setDifficultyFilter(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  difficultyFilter === level 
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' 
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowMostAskedOnly(!showMostAskedOnly)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 ${
              showMostAskedOnly 
                ? 'bg-amber-500 border-amber-500 text-white shadow-lg shadow-amber-500/20' 
                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-amber-400'
            }`}
          >
            <HiStar className={`w-4 h-4 ${showMostAskedOnly ? '' : 'text-amber-400'}`} />
            Most Asked
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map(q => (
            <QuestionCard key={q.id} question={q} topicId={topic.id} />
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-400 font-medium">No questions found matching your filters.</p>
            <button 
              onClick={() => { setDifficultyFilter('all'); setShowMostAskedOnly(false); }}
              className="mt-4 text-primary-500 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicView;
