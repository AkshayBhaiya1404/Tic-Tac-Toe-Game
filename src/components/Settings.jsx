import React, { useState, useEffect } from 'react';
import soundManager from '../utils/soundEffects';

/**
 * Settings Component
 * Manages game settings like sound, theme, and difficulty
 */
const Settings = ({ onDifficultyChange, currentDifficulty }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(soundManager.isEnabled());
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'gradient');

  useEffect(() => {
    // Apply theme on mount and when it changes
    document.body.className = `theme-${theme}`;
  }, [theme]);

  /**
   * Toggle sound on/off
   */
  const toggleSound = () => {
    const newState = soundManager.toggle();
    setSoundEnabled(newState);
    soundManager.play('click');
  };

  /**
   * Change theme
   */
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.className = `theme-${newTheme}`;
    soundManager.play('click');
  };

  /**
   * Handle difficulty change
   */
  const handleDifficultyChange = (difficulty) => {
    if (onDifficultyChange) {
      onDifficultyChange(difficulty);
      soundManager.play('click');
    }
  };

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          soundManager.play('click');
        }}
        className="fixed top-4 right-4 z-40 p-3 bg-white bg-opacity-20 backdrop-blur-md rounded-full hover:bg-opacity-30 transition-all duration-200 transform hover:scale-110"
        aria-label="Settings"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 transform animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  soundManager.play('click');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Sound Setting */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Sound</h3>
              <button
                onClick={toggleSound}
                className={`flex items-center justify-between w-full p-3 rounded-lg transition-all duration-200 ${
                  soundEnabled ? 'bg-green-100 hover:bg-green-200' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <span className="font-medium">Sound Effects</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  soundEnabled ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'
                }`}>
                  {soundEnabled ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>

            {/* Theme Setting */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Theme</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => changeTheme('gradient')}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    theme === 'gradient' 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="w-full h-12 rounded bg-gradient-to-r from-purple-400 to-pink-400 mb-2"></div>
                  <span className="text-sm font-medium">Gradient</span>
                </button>
                
                <button
                  onClick={() => changeTheme('dark')}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    theme === 'dark' 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="w-full h-12 rounded bg-gray-900 mb-2"></div>
                  <span className="text-sm font-medium">Dark</span>
                </button>
              </div>
            </div>

            {/* AI Difficulty Setting */}
            {onDifficultyChange && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">AI Difficulty</h3>
                <div className="grid grid-cols-3 gap-2">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleDifficultyChange(level)}
                      className={`py-2 px-4 rounded-lg font-medium capitalize transition-all duration-200 ${
                        currentDifficulty === level
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* About Section */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-center text-gray-600 text-sm">
                Made with ❤️ using React & Tailwind CSS
              </p>
              <p className="text-center text-gray-500 text-xs mt-1">
                Version 1.0.0
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Settings;
