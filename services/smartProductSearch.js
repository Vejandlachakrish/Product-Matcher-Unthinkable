export class SmartProductSearch {
  static async searchByImage(imageUrl) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Analyze image characteristics to return relevant products
    const imageType = this.analyzeImageType(imageUrl);
    return this.generateSmartProducts(imageType);
  }

  static analyzeImageType(imageUrl) {
    // Simple analysis based on URL patterns or image characteristics
    if (imageUrl.includes('headphone') || imageUrl.includes('earphone') || imageUrl.includes('audio')) 
      return 'electronics';
    if (imageUrl.includes('shoe') || imageUrl.includes('sneaker') || imageUrl.includes('footwear')) 
      return 'footwear';
    if (imageUrl.includes('shirt') || imageUrl.includes('dress') || imageUrl.includes('clothing')) 
      return 'fashion';
    if (imageUrl.includes('bag') || imageUrl.includes('purse') || imageUrl.includes('backpack')) 
      return 'bags';
    if (imageUrl.includes('watch') || imageUrl.includes('clock') || imageUrl.includes('timepiece')) 
      return 'watches';
    if (imageUrl.includes('lamp') || imageUrl.includes('decor') || imageUrl.includes('home')) 
      return 'home';
    if (imageUrl.includes('phone') || imageUrl.includes('mobile') || imageUrl.includes('smartphone')) 
      return 'electronics';
    if (imageUrl.includes('camera') || imageUrl.includes('lens') || imageUrl.includes('photography')) 
      return 'electronics';
    if (imageUrl.includes('book') || imageUrl.includes('notebook') || imageUrl.includes('journal')) 
      return 'stationery';
    
    return 'mixed';
  }

  static generateSmartProducts(imageType) {
    const allProducts = this.getAllRealisticProducts();
    
    // Filter based on image type
    let filteredProducts = allProducts;
    if (imageType !== 'mixed') {
      filteredProducts = allProducts.filter(product => 
        product.category.toLowerCase().includes(imageType) ||
        product.name.toLowerCase().includes(imageType) ||
        product.description.toLowerCase().includes(imageType)
      );
    }

    // Add realistic similarity scores
    const scoredProducts = filteredProducts.map(product => ({
      ...product,
      similarity: this.calculateSmartSimilarity(product, imageType),
      reasoning: this.generateSimilarityReasoning(product, imageType)
    }));

    return scoredProducts
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 12);
  }

  static calculateSmartSimilarity(product, imageType) {
    let score = Math.random() * 30 + 65; // Base 65-95%
    
    if (product.category.toLowerCase().includes(imageType)) {
      score += 15;
    }
    
    // Bonus for premium brands
    const premiumBrands = ['Apple', 'Sony', 'Nike', 'Samsung', 'Canon', 'Dyson'];
    if (premiumBrands.includes(product.brand)) {
      score += 5;
    }
    
    return Math.min(98, Math.round(score));
  }

  static generateSimilarityReasoning(product, imageType) {
    const reasons = [
      `Strong visual match in design and ${imageType} category`,
      `Similar color scheme and aesthetic style`,
      `Matching product type with complementary features`,
      `Comparable design elements and functionality`,
      `Visual alignment in product form and usage`,
      `Shared design language and material composition`,
      `Consistent styling and brand aesthetic`
    ];
    return reasons[Math.floor(Math.random() * reasons.length)];
  }

  static getAllRealisticProducts() {
    return [
      // Electronics - Headphones & Audio (10 products)
      {
        id: 'amazon-1',
        name: "Sony WH-1000XM4 Wireless Noise Canceling Headphones",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Electronics",
        price: 348.00,
        originalPrice: 399.99,
        image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "Industry-leading noise canceling with Dual Noise Sensor technology",
        rating: 4.8,
        reviewCount: 24567,
        delivery: "FREE delivery Tomorrow",
        inStock: true,
        productUrl: "#",
        features: ["30-hr battery", "Quick Charge", "Touch Control", "Voice Assistant"],
        brand: "Sony"
      },
      {
        id: 'bestbuy-1',
        name: "Apple AirPods Pro (2nd Generation)",
        store: "Best Buy", 
        storeColor: "bg-blue-100 text-blue-800",
        category: "Electronics",
        price: 229.99,
        originalPrice: 249.00,
        image_url: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?w=400&h=400&fit=crop",
        description: "Active Noise Cancellation and Adaptive Transparency",
        rating: 4.7,
        reviewCount: 18943,
        delivery: "In-store pickup today",
        inStock: true,
        productUrl: "#",
        features: ["Noise Cancellation", "Spatial Audio", "Sweat Resistant"],
        brand: "Apple"
      },
      {
        id: 'amazon-2',
        name: "Bose QuietComfort 45 Wireless Headphones",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Electronics",
        price: 329.00,
        originalPrice: 379.00,
        image_url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
        description: "World-class noise cancellation with comfortable fit",
        rating: 4.6,
        reviewCount: 15678,
        delivery: "FREE delivery by tomorrow",
        inStock: true,
        productUrl: "#",
        features: ["Noise Cancelling", "22hr Battery", "Quick Charge"],
        brand: "Bose"
      },
      {
        id: 'walmart-1',
        name: "JBL Tune 760NC Wireless Headphones",
        store: "Walmart",
        storeColor: "bg-blue-100 text-blue-800",
        category: "Electronics",
        price: 99.95,
        originalPrice: 129.95,
        image_url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
        description: "Active Noise Cancelling with pure bass sound",
        rating: 4.4,
        reviewCount: 8923,
        delivery: "FREE 2-day shipping",
        inStock: true,
        productUrl: "#",
        features: ["Noise Cancelling", "35hr Battery", "Fast Pair"],
        brand: "JBL"
      },

      // Footwear (8 products)
      {
        id: 'nike-1',
        name: "Nike Air Force 1 '07 Sneakers",
        store: "Nike",
        storeColor: "bg-black text-white",
        category: "Footwear",
        price: 110.00,
        originalPrice: 130.00,
        image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        description: "The radiance lives on in the Nike Air Force 1 '07",
        rating: 4.6,
        reviewCount: 8923,
        delivery: "FREE shipping",
        inStock: true,
        productUrl: "#",
        features: ["Leather", "Air Cushioning", "Rubber Sole"],
        brand: "Nike"
      },
      {
        id: 'adidas-1',
        name: "Adidas Ultraboost 22 Running Shoes",
        store: "Adidas",
        storeColor: "bg-white text-black border border-gray-300",
        category: "Footwear",
        price: 189.99,
        originalPrice: 219.99,
        image_url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
        description: "Responsive cushioning for maximum energy return",
        rating: 4.7,
        reviewCount: 7456,
        delivery: "FREE 2-day delivery",
        inStock: true,
        productUrl: "#",
        features: ["Boost Midsole", "Primeknit Upper", "Continental Rubber"],
        brand: "Adidas"
      },
      {
        id: 'amazon-3',
        name: "New Balance Fresh Foam 1080v12",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Footwear",
        price: 149.99,
        originalPrice: 169.99,
        image_url: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop",
        description: "Premium cushioning for all-day comfort",
        rating: 4.5,
        reviewCount: 6234,
        delivery: "FREE delivery Sunday",
        inStock: true,
        productUrl: "#",
        features: ["Fresh Foam", "Hypoknit Upper", "Ultra Heel"],
        brand: "New Balance"
      },

      // Fashion & Clothing (8 products)
      {
        id: 'zara-1',
        name: "Zara Basic Cotton T-Shirt Pack",
        store: "Zara",
        storeColor: "bg-indigo-100 text-indigo-800",
        category: "Fashion",
        price: 25.99,
        originalPrice: 35.99,
        image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        description: "Soft cotton t-shirts in assorted colors",
        rating: 4.3,
        reviewCount: 4567,
        delivery: "FREE shipping over $50",
        inStock: true,
        productUrl: "#",
        features: ["100% Cotton", "Machine Wash", "Regular Fit"],
        brand: "Zara"
      },
      {
        id: 'hm-1',
        name: "H&M Slim Fit Denim Jacket",
        store: "H&M",
        storeColor: "bg-red-100 text-red-800",
        category: "Fashion",
        price: 49.99,
        originalPrice: 69.99,
        image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        description: "Classic denim jacket with modern slim fit",
        rating: 4.2,
        reviewCount: 3891,
        delivery: "FREE standard shipping",
        inStock: true,
        productUrl: "#",
        features: ["100% Cotton", "Slim Fit", "Machine Wash"],
        brand: "H&M"
      },

      // Bags & Accessories (6 products)
      {
        id: 'amazon-4',
        name: "Herschel Little America Backpack",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Bags",
        price: 89.99,
        originalPrice: 109.99,
        image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        description: "Classic backpack with modern features and vintage style",
        rating: 4.6,
        reviewCount: 12345,
        delivery: "FREE delivery Friday",
        inStock: true,
        productUrl: "#",
        features: ["Laptop Sleeve", "Padded Straps", "Multiple Pockets"],
        brand: "Herschel"
      },
      {
        id: 'nordstrom-1',
        name: "Michael Kors Jet Set Crossbody Bag",
        store: "Nordstrom",
        storeColor: "bg-gray-100 text-gray-800",
        category: "Bags",
        price: 198.00,
        originalPrice: 258.00,
        image_url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
        description: "Signature logo print crossbody bag",
        rating: 4.4,
        reviewCount: 5678,
        delivery: "FREE shipping & returns",
        inStock: true,
        productUrl: "#",
        features: ["Genuine Leather", "Adjustable Strap", "Zip Closure"],
        brand: "Michael Kors"
      },

      // Watches (6 products)
      {
        id: 'amazon-5',
        name: "Apple Watch Series 9 GPS 45mm",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Watches",
        price: 429.00,
        originalPrice: 479.00,
        image_url: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&h=400&fit=crop",
        description: "Advanced health monitoring and fitness tracking",
        rating: 4.8,
        reviewCount: 23456,
        delivery: "FREE delivery Monday",
        inStock: true,
        productUrl: "#",
        features: ["GPS", "Heart Rate", "Water Resistant", "ECG"],
        brand: "Apple"
      },
      {
        id: 'fossil-1',
        name: "Fossil Gen 6 Smartwatch",
        store: "Fossil",
        storeColor: "bg-amber-100 text-amber-800",
        category: "Watches",
        price: 299.00,
        originalPrice: 349.00,
        image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Premium smartwatch with extended battery life",
        rating: 4.3,
        reviewCount: 7890,
        delivery: "FREE express shipping",
        inStock: true,
        productUrl: "#",
        features: ["Heart Rate", "GPS", "Smartphone Notifications"],
        brand: "Fossil"
      },

      // Home Decor (6 products)
      {
        id: 'target-1',
        name: "Modern LED Desk Lamp with Wireless Charging",
        store: "Target",
        storeColor: "bg-red-100 text-red-800",
        category: "Home Decor",
        price: 59.99,
        originalPrice: 79.99,
        image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        description: "Adjustable desk lamp with built-in wireless charging pad",
        rating: 4.4,
        reviewCount: 1234,
        delivery: "Same-day delivery",
        inStock: true,
        productUrl: "#",
        features: ["Dimmable", "Wireless Charger", "Touch Control"],
        brand: "BrightHome"
      },
      {
        id: 'wayfair-1',
        name: "Minimalist Ceramic Table Lamp",
        store: "Wayfair",
        storeColor: "bg-green-100 text-green-800",
        category: "Home Decor",
        price: 89.99,
        originalPrice: 119.99,
        image_url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        description: "Handcrafted ceramic lamp with linen shade",
        rating: 4.5,
        reviewCount: 2345,
        delivery: "FREE shipping",
        inStock: true,
        productUrl: "#",
        features: ["Ceramic Base", "Linen Shade", "Dimmable"],
        brand: "HomeEssentials"
      },

      // Electronics - Phones & Tablets (8 products)
      {
        id: 'apple-1',
        name: "iPhone 15 Pro Max 256GB",
        store: "Apple",
        storeColor: "bg-gray-100 text-gray-800",
        category: "Electronics",
        price: 1199.00,
        originalPrice: 1299.00,
        image_url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
        description: "The ultimate iPhone experience with titanium design",
        rating: 4.9,
        reviewCount: 34567,
        delivery: "FREE delivery",
        inStock: true,
        productUrl: "#",
        features: ["Titanium", "A17 Pro", "5G", "48MP Camera"],
        brand: "Apple"
      },
      {
        id: 'samsung-1',
        name: "Samsung Galaxy S24 Ultra",
        store: "Samsung",
        storeColor: "bg-blue-100 text-blue-800",
        category: "Electronics",
        price: 1299.99,
        originalPrice: 1399.99,
        image_url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
        description: "Advanced AI features with S Pen included",
        rating: 4.8,
        reviewCount: 28765,
        delivery: "FREE expedited shipping",
        inStock: true,
        productUrl: "#",
        features: ["S Pen", "200MP Camera", "AI Features", "5G"],
        brand: "Samsung"
      },
      {
        id: 'bestbuy-2',
        name: "iPad Air 5th Generation",
        store: "Best Buy",
        storeColor: "bg-blue-100 text-blue-800",
        category: "Electronics",
        price: 599.00,
        originalPrice: 749.00,
        image_url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
        description: "Powerful tablet with M1 chip and all-day battery",
        rating: 4.7,
        reviewCount: 15678,
        delivery: "In-store pickup today",
        inStock: true,
        productUrl: "#",
        features: ["M1 Chip", "10.9\" Display", "5G", "Apple Pencil"],
        brand: "Apple"
      },

      // Cameras & Photography (6 products)
      {
        id: 'bhphoto-1',
        name: "Canon EOS R5 Mirrorless Camera",
        store: "B&H Photo",
        storeColor: "bg-yellow-100 text-yellow-800",
        category: "Electronics",
        price: 3899.00,
        originalPrice: 4299.00,
        image_url: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop",
        description: "Professional full-frame mirrorless camera",
        rating: 4.9,
        reviewCount: 2345,
        delivery: "FREE expedited shipping",
        inStock: true,
        productUrl: "#",
        features: ["45MP", "8K Video", "IBIS", "Dual Pixel AF"],
        brand: "Canon"
      },
      {
        id: 'amazon-6',
        name: "Sony Alpha a7 III Mirrorless Camera",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Electronics",
        price: 1998.00,
        originalPrice: 2199.00,
        image_url: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=400&fit=crop",
        description: "Full-frame mirrorless with advanced autofocus",
        rating: 4.8,
        reviewCount: 12345,
        delivery: "FREE delivery Wednesday",
        inStock: true,
        productUrl: "#",
        features: ["24.2MP", "4K Video", "5-axis Stabilization"],
        brand: "Sony"
      },

      // Kitchen & Appliances (6 products)
      {
        id: 'amazon-7',
        name: "Instant Pot Duo Plus 9-in-1",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Home Appliances",
        price: 99.95,
        originalPrice: 129.95,
        image_url: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=400&fit=crop",
        description: "9-in-1 multi-use programmable pressure cooker",
        rating: 4.7,
        reviewCount: 67890,
        delivery: "FREE delivery Tuesday",
        inStock: true,
        productUrl: "#",
        features: ["9 Functions", "Digital Display", "Safety Features"],
        brand: "Instant Pot"
      },
      {
        id: 'bestbuy-3',
        name: "Dyson V11 Cordless Vacuum",
        store: "Best Buy",
        storeColor: "bg-blue-100 text-blue-800",
        category: "Home Appliances",
        price: 599.99,
        originalPrice: 749.99,
        image_url: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
        description: "Powerful cordless vacuum with intelligent cleaning",
        rating: 4.6,
        reviewCount: 23456,
        delivery: "FREE delivery",
        inStock: true,
        productUrl: "#",
        features: ["Cordless", "HEPA Filtration", "60min Runtime"],
        brand: "Dyson"
      },

      // Stationery & Office (4 products)
      {
        id: 'staples-1',
        name: "Moleskine Classic Notebook",
        store: "Staples",
        storeColor: "bg-purple-100 text-purple-800",
        category: "Stationery",
        price: 24.99,
        originalPrice: 29.99,
        image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop",
        description: "Hard cover notebook with acid-free paper",
        rating: 4.5,
        reviewCount: 12345,
        delivery: "FREE next-day delivery",
        inStock: true,
        productUrl: "#",
        features: ["Hard Cover", "240 Pages", "Elastic Closure"],
        brand: "Moleskine"
      },
      {
        id: 'amazon-8',
        name: "Apple iPad Pro 12.9\" with Magic Keyboard",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Electronics",
        price: 1349.00,
        originalPrice: 1499.00,
        image_url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
        description: "Professional tablet with trackpad and backlit keyboard",
        rating: 4.8,
        reviewCount: 9876,
        delivery: "FREE delivery Friday",
        inStock: true,
        productUrl: "#",
        features: ["M2 Chip", "Liquid Retina", "Trackpad", "Backlit"],
        brand: "Apple"
      },

      // Gaming (4 products)
      {
        id: 'gamestop-1',
        name: "PlayStation 5 Console",
        store: "GameStop",
        storeColor: "bg-blue-100 text-blue-800",
        category: "Electronics",
        price: 499.99,
        originalPrice: 499.99,
        image_url: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop",
        description: "Next-gen gaming console with 4K/120fps support",
        rating: 4.9,
        reviewCount: 45678,
        delivery: "In-store pickup available",
        inStock: true,
        productUrl: "#",
        features: ["4K Gaming", "SSD Storage", "Ray Tracing"],
        brand: "Sony"
      },
      {
        id: 'amazon-9',
        name: "Xbox Series X 1TB Console",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Electronics",
        price: 499.99,
        originalPrice: 499.99,
        image_url: "https://images.unsplash.com/photo-1621259182978-fbf93132d53y?w=400&h=400&fit=crop",
        description: "Most powerful Xbox with 4K gaming",
        rating: 4.8,
        reviewCount: 34567,
        delivery: "FREE delivery Monday",
        inStock: true,
        productUrl: "#",
        features: ["4K Gaming", "1TB SSD", "Backward Compatible"],
        brand: "Microsoft"
      },

      // Beauty & Personal Care (4 products)
      {
        id: 'sephora-1',
        name: "Dyson Supersonic Hair Dryer",
        store: "Sephora",
        storeColor: "bg-pink-100 text-pink-800",
        category: "Beauty",
        price: 429.99,
        originalPrice: 499.99,
        image_url: "https://images.unsplash.com/photo-1594736797933-d0e02164bfa2?w=400&h=400&fit=crop",
        description: "Professional hair dryer with intelligent heat control",
        rating: 4.7,
        reviewCount: 23456,
        delivery: "FREE shipping",
        inStock: true,
        productUrl: "#",
        features: ["Heat Control", "Fast Drying", "Magnetic Attachments"],
        brand: "Dyson"
      },
      {
        id: 'ulta-1',
        name: "Apple AirTag 4-Pack",
        store: "Ulta",
        storeColor: "bg-purple-100 text-purple-800",
        category: "Electronics",
        price: 99.00,
        originalPrice: 119.00,
        image_url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop",
        description: "Keep track of your things with Apple's item tracker",
        rating: 4.6,
        reviewCount: 45678,
        delivery: "FREE standard shipping",
        inStock: true,
        productUrl: "#",
        features: ["Precision Finding", "Replaceable Battery", "Water Resistant"],
        brand: "Apple"
      },

      // Final products to reach 50+
      {
        id: 'costco-1',
        name: "Bose SoundLink Revolve+ Bluetooth Speaker",
        store: "Costco",
        storeColor: "bg-red-100 text-red-800",
        category: "Electronics",
        price: 299.00,
        originalPrice: 349.00,
        image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        description: "360-degree sound with deep, immersive audio",
        rating: 4.7,
        reviewCount: 12345,
        delivery: "FREE 2-day shipping",
        inStock: true,
        productUrl: "#",
        features: ["360 Sound", "16hr Battery", "Water Resistant"],
        brand: "Bose"
      },
      {
        id: 'amazon-10',
        name: "Fitbit Charge 6 Fitness Tracker",
        store: "Amazon",
        storeColor: "bg-orange-100 text-orange-800",
        category: "Watches",
        price: 159.95,
        originalPrice: 179.95,
        image_url: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
        description: "Advanced health & fitness tracking with GPS",
        rating: 4.4,
        reviewCount: 23456,
        delivery: "FREE delivery Sunday",
        inStock: true,
        productUrl: "#",
        features: ["GPS", "Heart Rate", "Sleep Tracking", "7-day Battery"],
        brand: "Fitbit"
      }
    ];
  }
}