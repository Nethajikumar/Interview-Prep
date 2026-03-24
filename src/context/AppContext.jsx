import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useLocalStorage('interview-bookmarks', []);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('dark-mode', true);
  const [progress, setProgress] = useLocalStorage('interview-progress', {});

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const toggleBookmark = (questionId) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const updateProgress = (topicId, questionId, completed) => {
    setProgress((prev) => {
      const topicProgress = prev[topicId] || [];
      const updatedTopicProgress = completed
        ? [...new Set([...topicProgress, questionId])]
        : topicProgress.filter((id) => id !== questionId);
      
      return {
        ...prev,
        [topicId]: updatedTopicProgress,
      };
    });
  };

  return (
    <AppContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        isDarkMode,
        toggleDarkMode,
        progress,
        updateProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
