import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(initialValue);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    }
  }, [key]);

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export const useSearchHistory = () => {
  const [history, setHistory] = useLocalStorage('searchHistory', []);

  const addToHistory = (searchData) => {
    const newSearch = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...searchData
    };
    
    setHistory(prev => [newSearch, ...prev.slice(0, 9)]); // Keep last 10 searches
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const removeFromHistory = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  return {
    history,
    addToHistory,
    clearHistory,
    removeFromHistory
  };
};

export const useCollections = () => {
  const [collections, setCollections] = useLocalStorage('collections', []);

  const addToCollection = (product, similarity, imageUrl) => {
    const newCollection = {
      id: Date.now(),
      product,
      similarity,
      imageUrl,
      addedAt: new Date().toISOString()
    };
    
    setCollections(prev => [newCollection, ...prev]);
  };

  const removeFromCollection = (id) => {
    setCollections(prev => prev.filter(item => item.id !== id));
  };

  const clearCollections = () => {
    setCollections([]);
  };

  return {
    collections,
    addToCollection,
    removeFromCollection,
    clearCollections
  };
};