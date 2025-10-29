import { useState, useCallback } from 'react';
import { debounce } from '../utils/helpers';

export const useSearch = () => {
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [error, setError] = useState(null);

  const performSearch = useCallback(async (imageUrl, products, options = {}) => {
    setIsSearching(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Enhanced similarity calculation
      const simulatedResults = products
        .map(product => {
          let baseScore = Math.random() * 30 + 65; // 65-95% base
          
          // Category bonus if we had category detection
          if (options.categoryHint === product.category) {
            baseScore += 10;
          }
          
          // Price proximity bonus
          const priceDiff = Math.abs((options.estimatedPrice || 0) - product.price);
          if (priceDiff < 50) baseScore += 5;
          
          return {
            product,
            similarity: Math.min(98, Math.round(baseScore)),
            reasoning: `Strong visual match in ${product.category} category with complementary design elements`
          };
        })
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, options.limit || 12);

      setSearchResults(simulatedResults);
      return simulatedResults;
    } catch (err) {
      setError(err.message);
      console.error('Search error:', err);
      return [];
    } finally {
      setIsSearching(false);
    }
  }, []);

  const debouncedSearch = useCallback(
    debounce((imageUrl, products, options) => {
      return performSearch(imageUrl, products, options);
    }, 300),
    [performSearch]
  );

  const clearResults = () => {
    setSearchResults([]);
    setError(null);
  };

  return {
    isSearching,
    searchResults,
    error,
    performSearch,
    debouncedSearch,
    clearResults
  };
};