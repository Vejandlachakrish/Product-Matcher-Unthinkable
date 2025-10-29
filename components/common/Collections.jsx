import React from 'react';
import { motion } from 'framer-motion';
import { Heart, X, ShoppingCart, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate, getSimilarityColor } from '../../utils/helpers';

export default function Collections() {
  const { state, dispatch } = useApp();

  const removeFromCollection = (id) => {
    dispatch({ type: 'REMOVE_FROM_COLLECTION', payload: id });
  };

  if (state.collections.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No collections yet
        </h3>
        <p className="text-gray-600">
          Save your favorite product matches to see them here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">My Collections</h2>
            <p className="text-gray-600 text-sm">
              {state.collections.length} saved products
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.collections.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden group"
          >
            {/* Product Image */}
            <div className="relative aspect-square bg-gray-100 overflow-hidden">
              <img
                src={item.product.image_url}
                alt={item.product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Similarity Badge */}
              <div className="absolute top-3 left-3">
                <span className={`${getSimilarityColor(item.similarity)} px-3 py-1 rounded-full text-sm font-bold shadow-lg`}>
                  {item.similarity}% Match
                </span>
              </div>

              {/* Action Buttons */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110">
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110">
                  <Share2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => removeFromCollection(item.id)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 hover:bg-red-50 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.product.name}
              </h3>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg font-bold text-blue-600">
                  ${item.product.price}
                </span>
                <span className="text-sm text-gray-500">
                  {formatDate(item.addedAt)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.product.category}</span>
                <span className="text-gray-400">{item.product.brand}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}