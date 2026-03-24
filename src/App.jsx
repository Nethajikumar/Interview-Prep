import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import TopicView from './pages/TopicView';
import topicsData from './data/topics.json';
import './App.css';

function AppContent() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = useMemo(() => {
    if (!searchTerm) return topicsData;
    
    return topicsData.filter(topic => {
      const titleMatch = topic.title.toLowerCase().includes(searchTerm.toLowerCase());
      const questionMatch = topic.questions.some(q => 
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return titleMatch || questionMatch;
    });
  }, [searchTerm]);

  // If searching and not in topic view, and there are matches, we might want to show results.
  // For now, let's just keep it simple.

  return (
    <div className="min-h-screen">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <main className="container mx-auto">
        <AnimatePresence mode="wait">
          {!selectedTopic ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard 
                topics={filteredTopics} 
                onSelectTopic={setSelectedTopic} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="topic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TopicView 
                topic={selectedTopic} 
                onBack={() => setSelectedTopic(null)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <footer className="py-10 text-center text-slate-400 text-sm">
        <p>© 2026 iPrepDash • Built for Developers</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
