import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Search, Target } from 'lucide-react';
import { useAnalytics } from '../../Hooks/useAnalytics';

export default function Analytics() {
  const { getSearchStats } = useAnalytics();
  const stats = getSearchStats();

  const analyticsCards = [
    {
      icon: Search,
      label: 'Total Searches',
      value: stats.totalSearches,
      color: 'blue'
    },
    {
      icon: Target,
      label: 'Avg. Similarity',
      value: `${stats.averageSimilarity}%`,
      color: 'green'
    },
    {
      icon: TrendingUp,
      label: 'Top Category',
      value: stats.mostSearchedCategory || 'N/A',
      color: 'purple'
    }
  ];

  if (stats.totalSearches === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <BarChart3 className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No analytics data yet
        </h3>
        <p className="text-gray-600">
          Start searching to see your analytics here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Search Analytics</h2>
          <p className="text-gray-600 text-sm">Your visual search insights</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {analyticsCards.map((card, index) => {
          const Icon = card.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600'
          };

          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{card.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[card.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      {stats.searchTimeline.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {stats.searchTimeline.slice(-5).reverse().map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={activity.imageUrl}
                      alt="Search"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Visual Search</p>
                    <p className="text-xs text-gray-500">
                      {activity.resultsCount} matches • {activity.averageSimilarity}% avg similarity
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(activity.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}