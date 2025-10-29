import React from 'react';
import { SlidersHorizontal, ArrowUpDown, Filter } from 'lucide-react';
import { Card } from '../ui/card';  // Changed from '@/components/ui/card'

export default function FilterControls({ 
  similarityThreshold, 
  setSimilarityThreshold,
  sortBy,
  setSortBy,
  categoryFilter,
  setCategoryFilter,
  resultsCount,
  categories = []
}) {
  return (
    <Card className="border border-gray-200 shadow-lg bg-white/95 backdrop-blur-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-900">Filters & Sorting</h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Showing {resultsCount} products
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Similarity Threshold */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Minimum Similarity
              </label>
              <span className="text-lg font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {similarityThreshold}%
              </span>
            </div>
            <input
              type="range"
              value={similarityThreshold}
              onChange={(e) => setSimilarityThreshold(Number(e.target.value))}
              min={50}
              max={100}
              step={5}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 px-1">
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="similarity">Best Match First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="name">Product Name A-Z</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-700">
              Filter by Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </Card>
  );
}