export const CATEGORIES = [
  'Fashion',
  'Electronics', 
  'Accessories',
  'Footwear',
  'Bags',
  'Watches',
  'Home Decor',
  'Beauty',
  'Sports',
  'Toys'
];

export const SORT_OPTIONS = [
  { value: 'similarity', label: 'Best Match' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'name', label: 'Name A-Z' }
];

export const SIMILARITY_THRESHOLDS = {
  min: 50,
  max: 100,
  step: 5
};

export const PRICE_RANGES = {
  min: 0,
  max: 1000,
  step: 10
};

export const FEATURE_FLAGS = {
  ENABLE_COLLECTIONS: true,
  ENABLE_HISTORY: true,
  ENABLE_ANALYTICS: true,
  ENABLE_SHARING: true
};

export const API_ENDPOINTS = {
  SEARCH: '/api/search',
  UPLOAD: '/api/upload',
  PRODUCTS: '/api/products'
};