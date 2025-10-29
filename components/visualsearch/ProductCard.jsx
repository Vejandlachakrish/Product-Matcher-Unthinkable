import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star, Heart, ShoppingCart } from 'lucide-react';
import { Card } from '../ui/card';  // Changed from '@/components/ui/card'
import { Badge } from '../ui/badge';  // Changed from '@/components/ui/badge'

export default function ProductCard({ product, similarity }) {
  const getSimilarityColor = (score) => {
    if (score >= 90) return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
    if (score >= 80) return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white';
    if (score >= 70) return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white';
    if (score >= 60) return 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white';
    return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Fashion': 'bg-purple-100 text-purple-800 border-purple-200',
      'Electronics': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'Accessories': 'bg-pink-100 text-pink-800 border-pink-200',
      'Footwear': 'bg-orange-100 text-orange-800 border-orange-200',
      'Bags': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Watches': 'bg-amber-100 text-amber-800 border-amber-200',
      'Home Decor': 'bg-emerald-100 text-emerald-800 border-emerald-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // In a real app, this would add to cart
    console.log('Added to cart:', product.name);
  };

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    // In a real app, this would add to wishlist
    console.log('Added to wishlist:', product.name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          
          {/* Similarity Badge */}
          <div className="absolute top-3 left-3">
            <span className={`${getSimilarityColor(similarity)} px-3 py-2 rounded-full text-sm font-bold shadow-lg`}>
              {similarity}% Match
            </span>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleAddToWishlist}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 hover:bg-red-50 hover:text-red-500"
            >
              <Heart className="w-4 h-4" />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 hover:bg-blue-50 hover:text-blue-500"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>

          {/* Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <div className="p-4 w-full">
              <button className="w-full bg-white text-gray-900 py-2 px-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Quick View
              </button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Category & Brand */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(product.category)}`}>
              {product.category}
            </span>
            {product.brand && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                {product.brand}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2 line-clamp-2 flex-1">
            {product.name}
          </h3>

          {/* Description */}
          {product.description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
              {product.description}
            </p>
          )}

          {/* Rating and Price */}
          <div className="mt-auto pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-blue-600">
                  {formatPrice(product.price)}
                </span>
                
                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium text-gray-700">
                    {(4 + Math.random() * 0.9).toFixed(1)}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({Math.floor(10 + Math.random() * 100)})
                  </span>
                </div>
              </div>
            </div>

            {/* Similarity Indicator */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Similarity</span>
                <span>{similarity}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${getSimilarityColor(similarity)}`}
                  style={{ width: `${similarity}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}