import { useLocalStorage } from './useLocalStorage';

export const useAnalytics = () => {
  const [analytics, setAnalytics] = useLocalStorage('searchAnalytics', {
    totalSearches: 0,
    averageSimilarity: 0,
    mostSearchedCategory: null,
    searchTimeline: []
  });

  const trackSearch = (results, searchData) => {
    const categories = results.map(item => item.product.category);
    const mostFrequentCategory = categories.reduce((acc, category) => {
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});
    
    const mostSearched = Object.keys(mostFrequentCategory).reduce((a, b) => 
      mostFrequentCategory[a] > mostFrequentCategory[b] ? a : b
    );

    const averageSimilarity = results.length > 0 
      ? results.reduce((sum, item) => sum + item.similarity, 0) / results.length
      : 0;

    setAnalytics(prev => ({
      totalSearches: prev.totalSearches + 1,
      averageSimilarity: (prev.averageSimilarity * prev.totalSearches + averageSimilarity) / (prev.totalSearches + 1),
      mostSearchedCategory: mostSearched,
      searchTimeline: [
        ...prev.searchTimeline.slice(-49), // Keep last 50
        {
          timestamp: new Date().toISOString(),
          resultsCount: results.length,
          averageSimilarity: Math.round(averageSimilarity),
          imageUrl: searchData.imageUrl
        }
      ]
    }));
  };

  const getSearchStats = () => {
    return {
      ...analytics,
      averageSimilarity: Math.round(analytics.averageSimilarity)
    };
  };

  return {
    trackSearch,
    getSearchStats,
    analytics
  };
};