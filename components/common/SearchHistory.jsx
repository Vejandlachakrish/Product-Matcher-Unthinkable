import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, X, Search, Calendar, Image } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/helpers';

export default function SearchHistory() {
  const { state, dispatch } = useApp();

  const clearHistory = () => {
    dispatch({ type: 'CLEAR_HISTORY' });
  };

  const removeSearch = (id) => {
    dispatch({ type: 'REMOVE_FROM_HISTORY', payload: id });
  };

  if (state.searchHistory.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <History className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Recent Searches</h3>
            <p className="text-gray-600 text-sm">Your last 10 visual searches</p>
          </div>
        </div>
        
        <button
          onClick={clearHistory}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid gap-4">
        <AnimatePresence>
          {state.searchHistory.map((search, index) => (
            <motion.div
              key={search.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
            >
              <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={search.imageUrl}
                  alt="Search preview"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {formatDate(search.timestamp)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900 font-medium">
                    {search.resultsCount || 12} matches found
                  </span>
                </div>
              </div>

              <button
                onClick={() => removeSearch(search.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-center text-gray-500 text-sm">
          {state.searchHistory.length} of 10 searches stored
        </p>
      </div>
    </motion.div>
  );
}