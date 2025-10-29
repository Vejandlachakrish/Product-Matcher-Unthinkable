import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Collections() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Collections</h1>
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg">No collections yet</div>
          <p className="text-gray-500 mt-2">Save your favorite product matches here</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}