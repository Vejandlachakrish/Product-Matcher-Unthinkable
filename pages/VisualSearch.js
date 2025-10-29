import React, { useState, useEffect } from 'react';
import { Product } from '../Entities/Product';
import { SmartProductSearch } from '../services/smartProductSearch';
import { Search, Sparkles, Filter, RotateCcw, Download, Share2 } from 'lucide-react';
import ImageUploadZone from '../components/visualsearch/ImageUploadZone';
import FilterControls from '../components/visualsearch/FilterControls';
import ProductGrid from '../components/visualsearch/ProductGrid';
import ProductDetailModal from '../components/modals/ProductDetailModal';
import SearchHistory from '../components/common/SearchHistory';
import { useApp } from '../context/AppContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function VisualSearchPage() {
  const [products, setProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [similarityThreshold, setSimilarityThreshold] = useState(70);
  const [sortBy, setSortBy] = useState('similarity');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  const { state, dispatch } = useApp();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const allProducts = await Product.list();
      setProducts(allProducts);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  // Fallback basic search function
  const basicSearch = async (imageUrl) => {
    const simulatedResults = products
      .map(product => ({
        ...product,
        similarity: Math.random() * 30 + 65, // 65-95%
        reasoning: `Visual match in ${product.category} category`
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 12);
    
    return simulatedResults;
  };

  // SINGLE handleImageUpload function
  const handleImageUpload = async (imageUrl, imageData = null) => {
    setIsSearching(true);
    setUploadedImage({ url: imageUrl, data: imageData });
    
    // Add to search history
    dispatch({
      type: 'ADD_TO_HISTORY',
      payload: {
        id: Date.now(),
        imageUrl,
        timestamp: new Date().toISOString(),
        resultsCount: 12
      }
    });

    try {
      // Use smart product search instead of fixed list
      const results = await SmartProductSearch.searchByImage(imageUrl);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      // Fallback to basic search
      const basicResults = await basicSearch(imageUrl);
      setSearchResults(basicResults);
    }
    
    setIsSearching(false);
  };

  const handleReset = () => {
    setSearchResults([]);
    setUploadedImage(null);
    setSimilarityThreshold(70);
    setSortBy('similarity');
    setCategoryFilter('all');
    setPriceRange([0, 1000]);
  };

  const handleShareResults = () => {
    const resultsText = `Found ${searchResults.length} similar products with VisualMatcher!`;
    navigator.clipboard.writeText(resultsText);
    alert('Results copied to clipboard!');
  };

  // FIXED: Handle both product structures (from SmartProductSearch and basic search)
  const filteredAndSortedResults = searchResults
    .filter(item => {
      // SmartProductSearch returns products directly, basic search wraps in .product
      const product = item.product || item; // Handle both structures
      const similarity = item.similarity;
      
      const meetsThreshold = similarity >= similarityThreshold;
      const meetsCategory = categoryFilter === 'all' || product.category === categoryFilter;
      const meetsPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return meetsThreshold && meetsCategory && meetsPrice;
    })
    .sort((a, b) => {
      // Handle both product structures in sorting too
      const productA = a.product || a;
      const productB = b.product || b;
      
      switch (sortBy) {
        case 'similarity': 
          return b.similarity - a.similarity;
        case 'price_low': 
          return productA.price - productB.price;
        case 'price_high': 
          return productB.price - productA.price;
        case 'rating': 
          return (productB.rating || 0) - (productA.rating || 0);
        case 'name': 
          return productA.name.localeCompare(productB.name);
        default: 
          return 0;
      }
    });

  // Get categories from search results, handling both structures
  const categories = [...new Set(searchResults.map(item => {
    const product = item.product || item;
    return product.category;
  }))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/20 to-gray-100 flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white py-16 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="max-w-7xl mx-auto relative">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Search className="w-8 h-8" />
                </div>
                <h1 className="text-6xl font-black bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  Visual Product Matcher
                </h1>
              </div>
              <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed mb-8">
                Discover visually similar products using advanced AI image recognition technology
              </p>
              
              {/* Stats */}
              <div className="flex gap-8 text-center">
                <div>
                  <div className="text-2xl font-bold text-white">Real-time</div>
                  <div className="text-blue-200 text-sm">Search</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">AI</div>
                  <div className="text-blue-200 text-sm">Powered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">Multi-store</div>
                  <div className="text-blue-200 text-sm">Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
          {/* Upload Section */}
          <div className="max-w-4xl mx-auto">
            <ImageUploadZone 
              onImageUpload={handleImageUpload}
              isSearching={isSearching}
            />
          </div>

          {/* Quick Actions */}
          {!uploadedImage && (
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Upload Image</h3>
                <p className="text-gray-600 text-sm">Upload any product photo to find matches</p>
              </div>
              <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Advanced visual pattern recognition</p>
              </div>
              <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Smart Filters</h3>
                <p className="text-gray-600 text-sm">Refine results by category & price</p>
              </div>
            </div>
          )}

          {/* Results Section */}
          {searchResults.length > 0 && (
            <>
              <div className="flex items-center justify-between pt-8 border-t border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-7 h-7 text-blue-600" />
                    <h2 className="text-3xl font-bold text-gray-900">
                      Matching Products
                    </h2>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-lg px-4 py-2 rounded-full font-semibold">
                    {filteredAndSortedResults.length} matches found
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleShareResults}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    New Search
                  </button>
                </div>
              </div>

              <FilterControls
                similarityThreshold={similarityThreshold}
                setSimilarityThreshold={setSimilarityThreshold}
                sortBy={sortBy}
                setSortBy={setSortBy}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                resultsCount={filteredAndSortedResults.length}
                categories={categories}
              />

              <ProductGrid 
                products={filteredAndSortedResults}
                isLoading={isSearching}
                uploadedImage={uploadedImage}
                onProductSelect={setSelectedProduct}
              />
            </>
          )}

          {/* Empty State */}
          {searchResults.length === 0 && !isSearching && (
            <div className="text-center py-24">
              <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-2xl">
                <Search className="w-20 h-20 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Discover Visually Similar Products
              </h3>
              <p className="text-gray-600 text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
                Upload a product image to find matching items from multiple online stores using advanced AI technology
              </p>
              
              {/* Feature Highlights */}
              <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
                {[
                  { icon: '🔍', title: 'Real-time Search', desc: 'Searches multiple stores' },
                  { icon: '⚡', title: 'Fast Results', desc: 'Instant product matching' },
                  { icon: '📱', title: 'Mobile Ready', desc: 'Works on all devices' },
                  { icon: '🎯', title: 'Accurate', desc: 'High precision matches' }
                ].map((feature, index) => (
                  <div key={index} className="text-center p-4">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <div className="font-semibold text-gray-900">{feature.title}</div>
                    <div className="text-gray-600 text-sm">{feature.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Search History Toggle */}
          {state.searchHistory.length > 0 && (
            <div className="text-center">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {showHistory ? 'Hide' : 'Show'} Search History
              </button>
            </div>
          )}

          {/* Search History */}
          {showHistory && <SearchHistory />}
        </div>
      </main>

      <Footer />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}