import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Package, Search, Filter } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, isLoading, uploadedImage, onProductSelect }) {
  // Loading State
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="relative">
          <Loader2 className="w-16 h-16 animate-spin text-blue-600 mb-6" />
          <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <motion.h3
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-gray-900 mb-3"
        >
          Searching Online Stores...
        </motion.h3>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-lg mb-2"
        >
          Scanning Amazon, Best Buy, Walmart, and more...
        </motion.p>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 text-sm"
        >
          Finding the best matches for your image
        </motion.p>
        
        {/* Loading Progress Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60%" }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="mt-8 w-1/2 bg-gray-200 rounded-full h-2 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full"></div>
        </motion.div>
      </motion.div>
    );
  }

  // Empty State - No products found
  if (!products || products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full flex items-center justify-center mb-8 shadow-lg">
          <Package className="w-16 h-16 text-gray-400" />
        </div>
        
        <h3 className="text-3xl font-bold text-gray-900 mb-4">
          No Matching Products Found
        </h3>
        
        <p className="text-gray-600 text-lg max-w-md mx-auto mb-8 leading-relaxed">
          {uploadedImage 
            ? "We couldn't find any products that match your image. Try uploading a different image or adjusting your filters."
            : "Upload an image to find visually similar products from our catalog."
          }
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-3 text-sm text-gray-500 bg-gray-50 px-4 py-3 rounded-lg">
            <Search className="w-4 h-4" />
            <span>Try different product categories</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-500 bg-gray-50 px-4 py-3 rounded-lg">
            <Filter className="w-4 h-4" />
            <span>Adjust similarity threshold</span>
          </div>
        </div>
      </motion.div>
    );
  }

  // Results Grid
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Results Summary */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-3 h-8 bg-blue-600 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">
            Recommended Products
          </h2>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
            {products.length} matches found
          </span>
          <span className="text-gray-400">•</span>
          <span>From multiple online stores</span>
        </div>
      </motion.div>

      {/* Products Grid */}
      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { 
                  delay: index * 0.1,
                  duration: 0.4,
                  type: "spring",
                  stiffness: 300
                }
              }}
              exit={{ 
                opacity: 0, 
                y: -20, 
                scale: 0.95,
                transition: { duration: 0.2 }
              }}
              whileHover={{ 
                y: -4,
                transition: { duration: 0.2 }
              }}
              onClick={() => onProductSelect(item)}
              className="cursor-pointer"
            >
              <ProductCard
                product={item}
                similarity={item.similarity}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}