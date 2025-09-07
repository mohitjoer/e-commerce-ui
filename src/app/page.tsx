"use client";

import React, { useState } from 'react';
import { Heart, Star, Truck, Shield, RotateCcw, Award, ChevronDown } from 'lucide-react';

const JewelryProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const productImages = [
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400'
  ];

  const similarProducts = [
    { id: 1, name: 'Diamond Ring', price: '₹899', image: '/api/placeholder/200/200' },
    { id: 2, name: 'Gold Necklace', price: '₹1,299', image: '/api/placeholder/200/200' },
    { id: 3, name: 'Pearl Earrings', price: '₹749', image: '/api/placeholder/200/200' },
    { id: 4, name: 'Silver Bracelet', price: '₹649', image: '/api/placeholder/200/200' }
  ];

  const topPicks = [
    { id: 1, name: 'Emerald Ring', price: '₹1,899', originalPrice: '₹2,299', image: '/api/placeholder/200/200' },
    { id: 2, name: 'Ruby Pendant', price: '₹1,599', originalPrice: '₹1,899', image: '/api/placeholder/200/200' },
    { id: 3, name: 'Sapphire Earrings', price: '₹2,199', originalPrice: '₹2,599', image: '/api/placeholder/200/200' },
    { id: 4, name: 'Diamond Bracelet', price: '₹3,299', originalPrice: '₹3,899', image: '/api/placeholder/200/200' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className='bg-pink-300 p-2 flex items-center justify-center'><p>50% off on all items Only Limited Time Deals Offer Ending In 03:34:15</p></div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-black">LOGO</div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 ">Collections <ChevronDown className="inline text-gray-700" strokeWidth={1.5} /></a>
              <a href="#" className="text-gray-700">Categories<ChevronDown className="inline text-gray-700" strokeWidth={1.5} /></a>
              <a href="#" className="text-gray-700">Hot Picks</a>
              <a href="#" className="text-gray-700">Gifts</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className='bg-pink-500 px-6 py-1 font-semibold tracking-tight text-white'>LOGIN</button>
              <button className='border-pink-500 border px-4 py-1 font-semibold tracking-tight text-pink-500'>REGISTER</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img 
                src={productImages[selectedImage]} 
                alt="Product" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-red-500' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Gold Plated Sleek Necklace</h1>
              <p className="text-gray-600">SKU: JWL-NK-001</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-600">(24 reviews)</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-red-600">₹1,600</span>
                <span className="text-lg text-gray-500 line-through">₹2,000</span>
                <span className="bg-red-100 text-red-800 text-sm px-2 py-1 rounded">20% OFF</span>
              </div>
              <p className="text-sm text-gray-600">Inclusive of all taxes</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border-x border-gray-300">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 font-medium">
                  Add to Cart
                </button>
                <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Heart className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <Truck className="h-6 w-6 text-red-600" />
                <div>
                  <p className="font-medium text-sm">Free Delivery</p>
                  <p className="text-xs text-gray-600">On orders above ₹1000</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-red-600" />
                <div>
                  <p className="font-medium text-sm">Quality Assured</p>
                  <p className="text-xs text-gray-600">Certified products</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw className="h-6 w-6 text-red-600" />
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-gray-600">30-day return policy</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="h-6 w-6 text-red-600" />
                <div>
                  <p className="font-medium text-sm">1 Year Warranty</p>
                  <p className="text-xs text-gray-600">Manufacturing defects</p>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-semibold mb-3">Product Details</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Material: Gold Plated Brass</li>
                <li>• Length: 16 inches with 2 inch extender</li>
                <li>• Weight: 12 grams</li>
                <li>• Closure: Lobster clasp</li>
                <li>• Care: Keep away from water and perfume</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Products Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Similar to this</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {similarProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <p className="text-red-600 font-semibold">{product.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Top Picks Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Top picks for you</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {topPicks.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3 relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                    SALE
                  </div>
                </div>
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <div className="flex items-center space-x-2">
                  <p className="text-red-600 font-semibold">{product.price}</p>
                  <p className="text-gray-500 text-sm line-through">{product.originalPrice}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">About Us</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Our Story</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Customer Care</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Policies</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Refund Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-white">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Your Jewelry Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JewelryProductPage;