"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  FaSearch, FaShoppingCart, FaHeart, FaStar, 
  FaFilter, FaArrowRight, FaCheckCircle, FaClock,
  FaTruck, FaShieldAlt, FaUndo, FaCreditCard,
  FaFire, FaBolt, FaLeaf, FaDumbbell, FaApple,
  FaBicycle, FaWater, FaClock as FaRegClock,
  FaShoppingBag, FaBox, FaPercent, FaGift,
  FaUserFriends, FaAward, FaMedal, FaCrown
} from 'react-icons/fa';
import { GiStrong, GiWeightLiftingUp, GiVitamins } from 'react-icons/gi';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState([]);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  // Categories
  const categories = [
    { id: 'all', name: 'All Products', icon: <FaShoppingBag />, count: 156 },
    // { id: 'supplements', name: 'Supplements', icon: <GiProteinShake />, count: 45 },
    { id: 'equipment', name: 'Equipment', icon: <FaDumbbell />, count: 38 },
    { id: 'apparel', name: 'Apparel', icon: <FaShoppingBag />, count: 42 },
    { id: 'accessories', name: 'Accessories', icon: <FaBolt />, count: 31 },
    { id: 'nutrition', name: 'Nutrition', icon: <FaApple />, count: 28 },
    { id: 'recovery', name: 'Recovery', icon: <FaWater />, count: 19 },
    { id: 'gear', name: 'Gear & Bags', icon: <FaBox />, count: 23 }
  ];

  // Products data
  const products = [
    // Supplements
    {
      id: 1,
      name: 'Premium Whey Protein',
      brand: 'NutriFit',
      category: 'supplements',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.8,
      reviews: 1245,
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Bestseller', 'Protein'],
      flavors: ['Chocolate', 'Vanilla', 'Strawberry'],
      inStock: true,
      featured: true,
      description: '24g protein per serving, low sugar, fast absorbing'
    },
    {
      id: 2,
      name: 'BCAA 2:1:1 Powder',
      brand: 'Performance Lab',
      category: 'supplements',
      price: 34.99,
      originalPrice: 44.99,
      rating: 4.7,
      reviews: 892,
      image: 'https://images.unsplash.com/photo-1620916297397-6d97a04f1e58?w=800&auto=format',
      badge: 'New',
      badgeColor: 'blue',
      tags: ['BCAA', 'Recovery'],
      flavors: ['Blue Raspberry', 'Watermelon', 'Fruit Punch'],
      inStock: true,
      featured: true,
      description: 'Essential amino acids for muscle recovery'
    },
    {
      id: 3,
      name: 'Creatine Monohydrate',
      brand: 'Strength Series',
      category: 'supplements',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.9,
      reviews: 2156,
      image: 'https://images.unsplash.com/photo-1613918108466-292b78a8ef95?w=800&auto=format',
      badge: 'Bestseller',
      badgeColor: 'green',
      tags: ['Strength', 'Power'],
      inStock: true,
      featured: true,
      description: 'Micronized creatine for maximum absorption'
    },
    
    // Equipment
    {
      id: 4,
      name: 'Adjustable Dumbbell Set',
      brand: 'ProGear',
      category: 'equipment',
      price: 299.99,
      originalPrice: 399.99,
      rating: 4.8,
      reviews: 567,
      image: 'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Dumbbells', 'Home Gym'],
      inStock: true,
      featured: true,
      description: '5-50lbs adjustable dumbbells with storage rack'
    },
    {
      id: 5,
      name: 'Olympic Barbell',
      brand: 'Strength Pro',
      category: 'equipment',
      price: 249.99,
      originalPrice: 299.99,
      rating: 4.9,
      reviews: 432,
      image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&auto=format',
      badge: 'Premium',
      badgeColor: 'purple',
      tags: ['Barbell', 'Weightlifting'],
      inStock: true,
      featured: true,
      description: '20kg Olympic barbell, 1500lb capacity'
    },
    {
      id: 6,
      name: 'Kettlebell Set',
      brand: 'IronCore',
      category: 'equipment',
      price: 159.99,
      originalPrice: 199.99,
      rating: 4.7,
      reviews: 321,
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Kettlebells', 'Functional'],
      inStock: true,
      featured: false,
      description: '3-piece kettlebell set (10, 15, 25 lbs)'
    },
    
    // Apparel
    {
      id: 7,
      name: 'Men\'s Compression Shirt',
      brand: 'FlexFit',
      category: 'apparel',
      price: 34.99,
      originalPrice: 49.99,
      rating: 4.6,
      reviews: 678,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format',
      badge: 'New',
      badgeColor: 'blue',
      tags: ['Tops', 'Compression'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Navy', 'Gray'],
      inStock: true,
      featured: true,
      description: 'Moisture-wicking, 4-way stretch fabric'
    },
    {
      id: 8,
      name: 'Women\'s Training Leggings',
      brand: 'ActiveWear',
      category: 'apparel',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.9,
      reviews: 1123,
      image: 'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=800&auto=format',
      badge: 'Bestseller',
      badgeColor: 'green',
      tags: ['Bottoms', 'Yoga'],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Black', 'Purple', 'Blue'],
      inStock: true,
      featured: true,
      description: 'High-waisted, squat-proof, pocket design'
    },
    {
      id: 9,
      name: 'Performance Hoodie',
      brand: 'SportStyle',
      category: 'apparel',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.7,
      reviews: 445,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Hoodies', 'Outerwear'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Black', 'Gray', 'Navy'],
      inStock: true,
      featured: false,
      description: 'Lightweight, breathable athletic hoodie'
    },
    
    // Accessories
    {
      id: 10,
      name: 'Lifting Straps',
      brand: 'GripPro',
      category: 'accessories',
      price: 19.99,
      originalPrice: 29.99,
      rating: 4.8,
      reviews: 892,
      image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&auto=format',
      badge: 'Bestseller',
      badgeColor: 'green',
      tags: ['Straps', 'Grip'],
      inStock: true,
      featured: true,
      description: 'Heavy-duty cotton lifting straps'
    },
    {
      id: 11,
      name: 'Resistance Bands Set',
      brand: 'FlexBands',
      category: 'accessories',
      price: 39.99,
      originalPrice: 49.99,
      rating: 4.7,
      reviews: 567,
      image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Bands', 'Home Workout'],
      inStock: true,
      featured: true,
      description: '5-pack resistance bands with door anchor'
    },
    {
      id: 12,
      name: 'Foam Roller',
      brand: 'RecoverPro',
      category: 'recovery',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.8,
      reviews: 723,
      image: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=800&auto=format',
      badge: 'New',
      badgeColor: 'blue',
      tags: ['Recovery', 'Massage'],
      inStock: true,
      featured: true,
      description: 'High-density foam roller for muscle recovery'
    },
    
    // Nutrition
    {
      id: 13,
      name: 'Organic Pre-Workout',
      brand: 'NaturalEnergy',
      category: 'nutrition',
      price: 39.99,
      originalPrice: 49.99,
      rating: 4.7,
      reviews: 456,
      image: 'https://images.unsplash.com/photo-1613918108466-292b78a8ef95?w=800&auto=format',
      badge: 'Organic',
      badgeColor: 'green',
      tags: ['Pre-workout', 'Energy'],
      flavors: ['Green Apple', 'Berry', 'Citrus'],
      inStock: true,
      featured: true,
      description: 'Natural caffeine, beta-alanine, citrulline'
    },
    {
      id: 14,
      name: 'Collagen Peptides',
      brand: 'BeautyProtein',
      category: 'nutrition',
      price: 44.99,
      originalPrice: 54.99,
      rating: 4.8,
      reviews: 623,
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800&auto=format',
      badge: 'New',
      badgeColor: 'blue',
      tags: ['Collagen', 'Joint Health'],
      inStock: true,
      featured: true,
      description: 'Grass-fed collagen for skin, hair, and joints'
    },
    {
      id: 15,
      name: 'Electrolytes Powder',
      brand: 'Hydrate',
      category: 'nutrition',
      price: 24.99,
      originalPrice: 34.99,
      rating: 4.9,
      reviews: 345,
      image: 'https://images.unsplash.com/photo-1620916297397-6d97a04f1e58?w=800&auto=format',
      badge: 'Bestseller',
      badgeColor: 'green',
      tags: ['Hydration', 'Electrolytes'],
      flavors: ['Lemon-Lime', 'Orange', 'Fruit Punch'],
      inStock: true,
      featured: false,
      description: 'Sugar-free electrolyte powder for hydration'
    },
    
    // Gear & Bags
    {
      id: 16,
      name: 'Gym Duffle Bag',
      brand: 'GearUp',
      category: 'gear',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.8,
      reviews: 432,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format',
      badge: 'Sale',
      badgeColor: 'red',
      tags: ['Bags', 'Storage'],
      inStock: true,
      featured: true,
      description: 'Water-resistant gym bag with shoe compartment'
    },
    {
      id: 17,
      name: 'Shaker Bottle',
      brand: 'MixPro',
      category: 'accessories',
      price: 14.99,
      originalPrice: 19.99,
      rating: 4.6,
      reviews: 1245,
      image: 'https://images.unsplash.com/photo-1620916297397-6d97a04f1e58?w=800&auto=format',
      badge: 'Bestseller',
      badgeColor: 'green',
      tags: ['Bottles', 'Protein Mixing'],
      colors: ['Black', 'White', 'Red', 'Blue'],
      inStock: true,
      featured: false,
      description: 'Leak-proof shaker with mixing ball'
    },
    {
      id: 18,
      name: 'Lifting Belt',
      brand: 'HeavyLift',
      category: 'accessories',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.9,
      reviews: 567,
      image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&auto=format',
      badge: 'Premium',
      badgeColor: 'purple',
      tags: ['Belts', 'Support'],
      sizes: ['S', 'M', 'L', 'XL'],
      inStock: true,
      featured: true,
      description: 'Leather lifting belt for heavy lifts'
    }
  ];

  // Filter products based on category, search, and price
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0);
      default:
        return b.reviews - a.reviews;
    }
  });

  // Featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  // Add to cart function
  const addToCart = (product) => {
    setCartCount(prev => prev + 1);
    // Add your cart logic here
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Page Header */}
      <section className="relative h-[300px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Fitness Products"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Shop Fitness
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
                Gym & Health <span className="text-red-500">Products</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl">
                Premium supplements, equipment, and apparel to fuel your fitness journey
              </p>
            </motion.div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="absolute bottom-8 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Link href="/" className="hover:text-red-500 transition">Home</Link>
              <span>/</span>
              <span className="text-white">Shop</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Bar */}
      <div className="sticky top-20 z-30 bg-white border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition lg:hidden"
              >
                <FaFilter /> Filters
              </button>
              <div className="relative hidden md:block">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 w-64"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/wishlist" className="relative">
                <FaHeart className="text-2xl text-gray-600 hover:text-red-500 transition" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link href="/cart" className="relative">
                <FaShoppingCart className="text-2xl text-gray-600 hover:text-red-500 transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block fixed inset-0 z-40 bg-white p-6 overflow-y-auto lg:static lg:block' : 'hidden lg:block'}`}>
            {showFilters && (
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden absolute top-4 right-4 text-2xl"
              >
                ×
              </button>
            )}

            <h3 className="font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 mb-8">
              {categories.map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg transition ${
                      selectedCategory === cat.id
                        ? 'bg-red-500 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {cat.icon}
                      {cat.name}
                    </span>
                    <span className={`text-sm ${
                      selectedCategory === cat.id ? 'text-white/80' : 'text-gray-500'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-lg mb-4">Price Range</h3>
            <div className="space-y-4 mb-8">
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex items-center justify-between">
                <span className="text-gray-600">${priceRange[0]}</span>
                <span className="text-gray-600">${priceRange[1]}</span>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-4">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg mb-8"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>

            <h3 className="font-bold text-lg mb-4">Special Offers</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-red-500" />
                <span className="text-gray-700">On Sale</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-red-500" />
                <span className="text-gray-700">Bestsellers</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-red-500" />
                <span className="text-gray-700">New Arrivals</span>
              </label>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Featured Products */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden group relative"
                  >
                    <div className="relative h-48">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition duration-300"
                      />
                      {product.badge && (
                        <span className={`absolute top-2 left-2 bg-${product.badgeColor}-500 text-white text-xs px-2 py-1 rounded-full z-10`}>
                          {product.badge}
                        </span>
                      )}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 hover:text-white transition z-10"
                      >
                        <FaHeart className={`${wishlist.includes(product.id) ? 'text-red-500' : 'text-gray-400'}`} />
                      </button>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                      <h3 className="font-semibold mb-2 line-clamp-1">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center text-yellow-400">
                          <FaStar />
                          <span className="text-sm text-gray-700 ml-1">{product.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({product.reviews})</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-red-500">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through ml-2">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                        >
                          <FaShoppingCart />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* All Products */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">All Products</h2>
                <p className="text-gray-500">{sortedProducts.length} products</p>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="text-center py-12">
                  <FaBox className="text-6xl text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your filters</p>
                </div>
              ) : (
                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {sortedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={fadeInUp}
                      whileHover={{ y: -5 }}
                      className="bg-white rounded-xl shadow-lg overflow-hidden group relative"
                    >
                      <div className="relative h-48">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition duration-300"
                        />
                        {product.badge && (
                          <span className={`absolute top-2 left-2 bg-${product.badgeColor}-500 text-white text-xs px-2 py-1 rounded-full z-10`}>
                            {product.badge}
                          </span>
                        )}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 hover:text-white transition z-10"
                        >
                          <FaHeart className={`${wishlist.includes(product.id) ? 'text-red-500' : 'text-gray-400'}`} />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-sm text-gray-500">{product.brand}</p>
                            <h3 className="font-semibold">{product.name}</h3>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center text-yellow-400">
                            <FaStar />
                            <span className="text-sm text-gray-700 ml-1">{product.rating}</span>
                          </div>
                          <span className="text-sm text-gray-500">({product.reviews})</span>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {product.description}
                        </p>

                        {product.flavors && (
                          <div className="mb-3">
                            <p className="text-xs text-gray-500 mb-1">Flavors:</p>
                            <div className="flex gap-1 flex-wrap">
                              {product.flavors.slice(0, 3).map(flavor => (
                                <span key={flavor} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  {flavor}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-xl font-bold text-red-500">${product.price}</span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through ml-2">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Link
                              href={`/product/${product.id}`}
                              className="border border-red-500 text-red-500 px-3 py-2 rounded-lg hover:bg-red-50 transition"
                            >
                              View
                            </Link>
                            <button
                              onClick={() => addToCart(product)}
                              className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                            >
                              <FaShoppingCart />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Shop With <span className="text-red-500">Us</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Premium products, fast shipping, and excellent customer service
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <FaTruck />, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: <FaShieldAlt />, title: '100% Authentic', desc: 'Genuine products only' },
              { icon: <FaUndo />, title: '30-Day Returns', desc: 'Easy return policy' },
              { icon: <FaCreditCard />, title: 'Secure Payment', desc: 'SSL encrypted' }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl text-center hover:shadow-lg transition"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500 text-2xl">
                  {benefit.icon}
                </div>
                <h3 className="font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Get 10% Off Your First Order
            </h2>
            <p className="text-white/90 mb-6">
              Subscribe to our newsletter and get exclusive deals, fitness tips, and new arrivals
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-red-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {products.slice(0, 6).map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group text-center"
              >
                <div className="relative h-24 w-24 mx-auto mb-2 rounded-lg overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition"
                  />
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{product.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}