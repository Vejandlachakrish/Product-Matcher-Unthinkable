import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  searchHistory: [],
  collections: [],
  recentSearches: [],
  userPreferences: {
    similarityThreshold: 70,
    defaultSort: 'similarity',
    enableAnalytics: true
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_HISTORY':
      return {
        ...state,
        searchHistory: [action.payload, ...state.searchHistory.slice(0, 9)]
      };
    case 'REMOVE_FROM_HISTORY':
      return {
        ...state,
        searchHistory: state.searchHistory.filter(item => item.id !== action.payload)
      };
    case 'CLEAR_HISTORY':
      return {
        ...state,
        searchHistory: []
      };
    case 'ADD_TO_COLLECTION':
      return {
        ...state,
        collections: [...state.collections, action.payload]
      };
    case 'REMOVE_FROM_COLLECTION':
      return {
        ...state,
        collections: state.collections.filter(item => item.id !== action.payload)
      };
    case 'CLEAR_COLLECTIONS':
      return {
        ...state,
        collections: []
      };
    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        userPreferences: { ...state.userPreferences, ...action.payload }
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};