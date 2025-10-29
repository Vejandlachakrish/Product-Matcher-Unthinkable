import { CATEGORIES } from './constants';

// Format price with currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};

// Calculate similarity color
export const getSimilarityColor = (score) => {
  if (score >= 90) return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
  if (score >= 80) return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white';
  if (score >= 70) return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white';
  if (score >= 60) return 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white';
  return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
};

// Get category color
export const getCategoryColor = (category) => {
  const colors = {
    'Fashion': 'bg-purple-100 text-purple-800 border-purple-200',
    'Electronics': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    'Accessories': 'bg-pink-100 text-pink-800 border-pink-200',
    'Footwear': 'bg-orange-100 text-orange-800 border-orange-200',
    'Bags': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'Watches': 'bg-amber-100 text-amber-800 border-amber-200',
    'Home Decor': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Beauty': 'bg-rose-100 text-rose-800 border-rose-200',
    'Sports': 'bg-red-100 text-red-800 border-red-200',
    'Toys': 'bg-teal-100 text-teal-800 border-teal-200'
  };
  return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
};

// Generate random rating for demo
export const generateRandomRating = () => {
  return {
    rating: (4 + Math.random()).toFixed(1),
    reviewCount: Math.floor(10 + Math.random() * 1000)
  };
};

// Validate image URL
export const isValidImageUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
};

// Validate file type
export const isValidFileType = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  return validTypes.includes(file.type);
};

// Validate file size (max 10MB)
export const isValidFileSize = (file) => {
  return file.size <= 10 * 1024 * 1024; // 10MB
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Calculate average similarity
export const calculateAverageSimilarity = (results) => {
  if (!results.length) return 0;
  const sum = results.reduce((acc, item) => acc + item.similarity, 0);
  return Math.round(sum / results.length);
};