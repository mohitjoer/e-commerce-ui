"use client";

import React, { useState } from 'react';
import {  Star, Award, ChevronDown, ChevronRight, Package, Scan, ShieldEllipsis, ArrowDownRight, CircleUserRound, Heart, Menu, Handbag, UserCheck, Plus } from 'lucide-react';
import Image from 'next/image';

const JewelryProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const productImages = [
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400'
  ];

  const similarProducts = [
    { id: 1, name: 'Diamond Ring', price: '₹899',preprice:"₹1,199", image: '/api/placeholder/200/200' },
    { id: 2, name: 'Gold Necklace', price: '₹1,299', preprice:"₹1,599", image: '/api/placeholder/200/200' },
    { id: 3, name: 'Pearl Earrings', price: '₹749', preprice:"₹999", image: '/api/placeholder/200/200' },
    { id: 4, name: 'Silver Bracelet', price: '₹649', preprice:"₹899", image: '/api/placeholder/200/200' }
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className='bg-[#CA8787] p-2 flex items-center justify-center'><p className="text-xs sm:text-sm text-center">50% off on all items Only Limited Time Deals Offer Ending In 03:34:15</p></div>
      
      <header className="bg-white shadow-sm border-b relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center">
                <button 
                  onClick={toggleSidebar}
                  className="md:hidden p-2 text-gray-700 hover:text-gray-900"
                >
                  <Menu size={24} />
                </button>
                <div className="text-2xl font-bold text-black">LOGO</div>
              </div>
              <div className="md:hidden p-2 flex flex-row space-x-4 text-gray-700 hover:text-gray-900">
                <Handbag />
                <Heart />
              </div>
            
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 ">Collections <ChevronDown className="inline text-gray-700" strokeWidth={1.5} /></a>
              <a href="#" className="text-gray-700">Categories<ChevronDown className="inline text-gray-700" strokeWidth={1.5} /></a>
              <a href="#" className="text-gray-700">Hot Picks</a>
              <a href="#" className="text-gray-700">Gifts</a>
            </nav>
            
            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button className='bg-[#FF8F9D] px-6 py-1 font-semibold tracking-tight text-white'>LOGIN</button>
              <button className='border-[#FF8F9D] border px-4 py-1 font-semibold tracking-tight text-[#FF8F9D]'>REGISTER</button>
            </div>
            
            </div>
          </div>
        </div>
        
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={toggleSidebar}
          />
        )}
        
        {/* Mobile Sidebar */}
        <div className={`fixed top-0 left-0 h-full w-80 bg-[#CA8787] shadow-lg transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          
          
          <nav className="flex flex-col p-4 space-y-4">
            <a href="#" className="text-white py-2 border-b  border-gray-100">
              <Plus className="inline  ml-2" strokeWidth={1.5} />
              Add Account 
            </a>
            <a href="#" className="text-white py-2 border-b border-gray-100">
              <ArrowDownRight className="inline text-white ml-2" strokeWidth={1.5} />
              Gold jewellery
            </a>
            <a href="#" className="text-white py-2 border-b border-gray-100">
              <ArrowDownRight className="inline text-white ml-2" strokeWidth={1.5} />
              Silver Jewellery
            </a>
            <a href="#" className="text-white py-2 border-b border-gray-100">
              <ArrowDownRight className="inline text-white ml-2" strokeWidth={1.5} />
              Trending Collection
            </a>
            <a href="#" className="text-white py-2 border-b border-gray-100">
              <ArrowDownRight className="inline text-white ml-2" strokeWidth={1.5} />
              Gifts
            </a>
            <a href="#" className="text-white py-2 border-b border-gray-100">
              <ArrowDownRight className="inline text-white ml-2" strokeWidth={1.5} />
              Shop by Occasion
            </a>
            <div className="flex flex-col space-y-3 pt-6">
             
                <button className='bg-white px-6 py-2 tracking-tight text-black rounded flex items-center'><UserCheck className='text-black mr-2'/> Login / SignUp</button>

            </div>
          </nav>
        </div>
      </header>

     
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
       <div className='text-sm text-gray-600/50 mb-4'>
        <p>Home <ChevronRight className="inline" strokeWidth={1.5} /> Jewelry <ChevronRight className="inline" strokeWidth={1.5} /> Gifts <ChevronRight className="inline" strokeWidth={1.5} /> Necklace <ChevronRight className="inline" strokeWidth={1.5} /> Chains <ChevronRight className="inline" strokeWidth={1.5} /> Shining Diva... <ChevronRight className="inline" strokeWidth={1.5} /> </p>
       </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <Image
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
                  <Image src={image} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 ">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 ">Gold-Plated Pearls Necklace</h1>
              <p className="text-gray-600/50 font-bold">Made with 925 Silver</p>
            </div>

            <div className="flex w-fit items-center gap-2">
              <div className='flex w-fit items-center space-x-2 px-1 py-0.5 bg-green-600'>
                <span className="text-sm text-white font-semibold">4.1</span>
                <Star className="text-white h-3 w-3 fill-current" />
              </div>
              <div><p className='text-black'>(23)</p></div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-black">₹1,600</span>
                <span className="text-lg text-gray-500 line-through">₹2,000</span>
                <span className="text-green-500 font-bold text-sm px-2 py-1 rounded">(20% OFF)</span>
              </div>


              <div className='flex justify-between w-3/4'>
                <div className='space-y-5'>
                  <div className='space-x-3'>
                  <Package className="inline mr-2 h-5 w-5 text-gray-600" />
                  <p className='inline text-black'>Easy 30 Days Return</p>
                  </div>
                  <div className='space-x-3'>
                    <Scan className="inline mr-2 h-5 w-5 text-gray-600" />
                    <p className='inline text-black'>925 Silver Plating</p>
                  </div>
                </div>
                <div className='space-y-5'>
                  <div className='space-x-3'>
                    <ShieldEllipsis className="inline mr-2 h-5 w-5 text-gray-600" />
                    <p className='inline text-black'>6-Month Warranty</p>
                  </div>  
                  <div className='space-x-3'>
                    <Award className="inline mr-2 h-5 w-5 text-gray-600" />
                    <p className='inline text-black'>Premium Gold</p>
                  </div>
                </div>
              </div>
            </div>


            <div className="flex items-center space-x-4">
                <button className='border-pink-500 border px-4 py-1 font-semibold tracking-tight text-pink-500 '>ADD TO CART</button>
                <button className='bg-pink-500 px-7 py-1 font-semibold tracking-tight text-white'>BUY NOW</button>
            </div>
           
            <div className="flex flex-col">
              <div className="flex items-center space-x-3">
                  <p className="font-medium  text-black ">Estimated Delivery Time</p>
              </div>
              <div  className='flex flex-row px-6 py-2 border border-gray-300 rounded  w-1/2'>
                <input
                  className='w-full outline-none text-black'
                  type="text"
                  placeholder='Enter Pincode'/>
                <p className='text-[#FF8F9D] text-semibold'>Check</p>
              </div>
              <div className="flex items-center justify-between mt-5 w-1/2">
                  <p className="font-medium  text-black ">Offers <span className='text-gray-500/70'>2 available</span></p>
                  <h3 className='text-[#FF8F9D] text-semibold'>Check</h3>
              </div>
              <p className='mt-2 text-black'>Coupon can be applied at checkout</p>
            </div>


            <div className="pt-6 border-t border-[#FF8F9D]">
              <h3 className="font-semibold mb-3 text-xl text-black">Product Description</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className='flex flex-row items-center'><ArrowDownRight className='text-green-500' /> <span className='font-semibold'>Material:</span> 925 Sterling Silver</li>
                <li className='flex flex-row items-center'><ArrowDownRight className='text-green-500' /> <span className='font-semibold'>Plating:</span> 18K Gold</li>
                <li className='flex flex-row items-center'><ArrowDownRight className='text-green-500' /> <span className='font-semibold'>Weight:</span> 10 grams</li>
                <li className='flex flex-row items-center'><ArrowDownRight className='text-green-500' /> <span className='font-semibold'>Stone Type:</span> Premium Jerkin</li>
              </ul>
            </div>
            <div className="">
              <h3 className="font-semibold mb-3 text-xl text-black">Shipping</h3>
              <p className="text-sm text-gray-600">Get it by <span className='font-semibold text-[#FF8F9D]'>25 Sept</span></p>
            </div>




            <div className=''>
              <div className='border-y border-[#FF8F9D]'>
                <h3 className="font-semibold p-3 text-xl text-black">Customer Ratings</h3>
              </div>

              <div>
                <div className='flex items-center space-x-2 mt-4'>
                  <CircleUserRound className='inline mr-2 h-5 w-5 text-gray-600' /> <p className='inline text-black'>Anu</p>
                </div>
                <div>
                  <h5 className='text-gray-500'>15/08/24</h5>
                  <p className='text-gray-600'>Great product! Highly recommend.</p>
                  <div className='flex space-x-2 mt-2'>
                    <div className='bg-gray-400 h-16 w-16'/>
                    <div className='bg-gray-400 h-16 w-16'/>
                  </div>
                </div>
              </div>
              <div className='border-t border--[#FF8F9D] mt-4 pt-4'>
                <div className='flex items-center space-x-2 mt-4'>
                  <CircleUserRound className='inline mr-2 h-5 w-5 text-gray-600' /> <p className='inline text-black'>Anu</p>
                </div>
                <div>
                  <h5 className='text-gray-500'>11/08/24</h5>
                  <p className='text-gray-600'>love it, looks beautiful go for it girls the quality is good.</p>
                  <div className='flex space-x-2 mt-2'>
                    <div className='bg-gray-400 h-16 w-16'/>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        

        <section className="mt-16">
          <h2 className="text-2xl text-center font-bold text-gray-900 mb-8">Similar to this</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {similarProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="aspect-square  bg-gray-400 rounded-lg overflow-hidden mb-3">
                  <div className='flex justify-between items-center'>
                    <div className='bg-red-800 w-fit px-7 py-0.5 rounded-r-full'>Best Seller</div>
                    <div className='p-4'><Heart/></div>
                  </div>
                </div>
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <div className='flex items-center space-x-2'>
                  <p className="text-black font-semibold">{product.price}</p>
                  <p className="inline text-gray-500 text-sm line-through">{product.preprice}</p>
                </div>
                <button className='mt-2 w-full bg-[#CA8787] text-white py-2 hover:bg-pink-600'>Add To Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl text-center font-bold text-gray-900 mb-8">Top picks for you</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {similarProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="aspect-square  bg-gray-400 rounded-lg overflow-hidden mb-3">
                  <div className='flex justify-between items-center'>
                    <div className='bg-red-800 w-fit px-7 py-0.5 rounded-r-full'>Best Seller</div>
                    <div className='p-4'><Heart/></div>
                  </div>
                </div>
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <div className='flex items-center space-x-2'>
                  <p className="text-black font-semibold">{product.price}</p>
                  <p className="inline text-gray-500 text-sm line-through">{product.preprice}</p>
                </div>
                <button className='mt-2 w-full bg-[#CA8787] text-white py-2 hover:bg-pink-600'>Add To Cart</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-300 pt-14 text-[#CA8787] mt-16">
        <div className="w-full border-t border-[#CA8787] mx-auto pt-14 flex flex-col items-center">
          <div className="w-4/5 flex-col md:flex-row flex items-center justify-between gap-8 ">
            <div className='flex gap-8 flex-row md:gap-20'>
              <div>
                <h3 className="font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm text-black">
                  <li><a href="#" className="hover:text-white">Customer Reviews</a></li>
                  <li><a href="#" className="hover:text-white">Our Location</a></li>
                  <li><a href="#" className="hover:text-white">Store Locator</a></li>
                  <li><a href="#" className="hover:text-white">Jewellery Care</a></li>
                  <li><a href="#" className="hover:text-white">Join Us</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Details</h3>
                <ul className="space-y-2 text-sm text-black">
                  <li><a href="#" className="hover:text-white">Shipping & Return</a></li>
                  <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white">International Shipping</a></li>
                  <li><a href="#" className="hover:text-white">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white">FAQ&apos;s and support</a></li>
                  <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Details</h3>
                <ul className="space-y-2 text-sm text-black">
                  <li><a href="#" className="hover:text-white">Shipping & Return</a></li>
                  <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white">International Shipping</a></li>
                  <li><a href="#" className="hover:text-white">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white">FAQ&apos;s and support</a></li>
                  <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact us</h3>
              <ul className="space-y-2 text-sm text-black">
                <li><p>Elegant Jewels <br />
                SF-11, Ansal Fortune Arcade, KBlock,K-27,<br />
                Sector 18, Noida, UP 201301</p></li>
                <li>For any suggestions, queries or complaints, please contact us:</li>
                <li>Elegantjewel Private Limited</li>
                <li>contact@elegantjewels.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className='flex flex-col gap-2 items-start w-4/5 mt-14'>
            <p className='text-black'>Our Social Links:</p>
            <div className='flex flex-row space-x-6'>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.26802 28.001H0.462818V9.30633H6.26802V28.001ZM3.36192 6.75624C1.50586 6.75624 -0.000198364 5.21819 -0.000198364 3.36212C-0.000198364 1.50605 1.50486 0 3.36192 0C5.21899 0 6.72404 1.50505 6.72404 3.36212C6.72404 5.21819 5.21799 6.75624 3.36192 6.75624ZM27.9948 28.001H22.2026V18.9007C22.2026 16.7316 22.1586 13.9505 19.1845 13.9505C16.1664 13.9505 15.7034 16.3066 15.7034 18.7447V28.001H9.90415V9.30633H15.4714V11.8564H15.5524C16.3274 10.3874 18.2205 8.83732 21.0446 8.83732C26.9198 8.83732 27.9998 12.7065 27.9998 17.7316V28.001H27.9948Z" fill="#A40303"/>
              </svg>
              <svg width="16" height="28" viewBox="0 0 16 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.1379 15.7491L14.9158 10.682H10.0534V7.39375C10.0534 6.00775 10.7324 4.65588 12.9103 4.65588H15.1206V0.342125C15.1206 0.342125 13.1151 0 11.1971 0C7.19307 0 4.57594 2.42725 4.57594 6.82063V10.6829H0.124817V15.75H4.57594V28H10.0534V15.75L14.1379 15.7491Z" fill="#A40303"/>
              </svg>
              <svg width="29" height="28" viewBox="0 0 29 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.4581 0C10.6523 0 10.178 0.0183773 8.68855 0.0813852C7.19299 0.154894 6.18136 0.386798 5.28875 0.733342C4.36813 1.09389 3.58404 1.57257 2.80956 2.35142C2.02984 3.12589 1.54678 3.90999 1.19149 4.8306C0.844944 5.72322 0.61304 6.73484 0.53953 8.2304C0.472147 9.72071 0.458145 10.1941 0.458145 14C0.458145 17.8059 0.476522 18.2802 0.53953 19.7696C0.61304 21.2608 0.844944 22.2768 1.19149 23.1694C1.55203 24.09 2.03072 24.8741 2.80956 25.6486C3.58404 26.4283 4.36813 26.9114 5.28875 27.2667C6.18136 27.6088 7.19736 27.8451 8.68855 27.9186C10.1789 27.986 10.6523 28 14.4581 28C18.264 28 18.7383 27.9816 20.2277 27.9186C21.7189 27.8451 22.7349 27.608 23.6275 27.2667C24.5482 26.9061 25.3323 26.4274 26.1067 25.6486C26.8864 24.8741 27.3695 24.0944 27.7248 23.1694C28.067 22.2768 28.3033 21.2608 28.3768 19.7696C28.4441 18.2793 28.4581 17.8059 28.4581 14C28.4581 10.1941 28.4398 9.71984 28.3768 8.2304C28.3033 6.73922 28.0661 5.71796 27.7248 4.8306C27.3643 3.90999 26.8856 3.12589 26.1067 2.35142C25.3323 1.5717 24.5525 1.08864 23.6275 0.733342C22.7349 0.386798 21.7189 0.154894 20.2277 0.0813852C18.7374 0.0140018 18.264 0 14.4581 0ZM14.4581 2.52031C18.1957 2.52031 18.642 2.53869 20.1192 2.6017C21.4818 2.66558 22.2239 2.89311 22.7166 3.08564C23.3738 3.34029 23.8332 3.64133 24.3303 4.13314C24.8177 4.62058 25.1187 5.08526 25.3734 5.74247C25.5659 6.23515 25.7934 6.97725 25.8573 8.33979C25.9203 9.81698 25.9387 10.2642 25.9387 14.0009C25.9387 17.7376 25.9203 18.1848 25.8521 19.662C25.7786 21.0245 25.551 21.7666 25.3594 22.2593C25.0942 22.9165 24.7984 23.3759 24.3101 23.873C23.8174 24.3604 23.3484 24.6615 22.6964 24.9161C22.2099 25.1086 21.4573 25.3362 20.0895 25.4C18.6044 25.4631 18.1669 25.4814 14.4196 25.4814C10.6724 25.4814 10.2357 25.4631 8.74893 25.3948C7.38639 25.3213 6.63467 25.0938 6.14198 24.9021C5.4769 24.637 5.02097 24.3412 4.53265 23.8529C4.03997 23.3602 3.72668 22.8911 3.48515 22.2392C3.28912 21.7526 3.0651 21 2.99246 19.6322C2.94258 18.1646 2.91895 17.7096 2.91895 13.9799C2.91895 10.2519 2.94258 9.79597 2.99246 8.31004C3.0651 6.94224 3.28912 6.1914 3.48515 5.70309C3.72668 5.03713 4.04084 4.58207 4.53265 4.08939C5.02009 3.60195 5.4769 3.28691 6.14198 3.04013C6.63467 2.84848 7.36801 2.62095 8.73581 2.55269C10.2209 2.49931 10.6584 2.48006 14.4004 2.48006L14.4581 2.52031ZM14.4581 6.81448C10.4843 6.81448 7.27087 10.0323 7.27087 14.0017C7.27087 17.9756 10.4887 21.189 14.4581 21.189C18.432 21.189 21.6454 17.9712 21.6454 14.0017C21.6454 10.0279 18.4276 6.81448 14.4581 6.81448ZM14.4581 18.6687C11.8783 18.6687 9.79119 16.5816 9.79119 14.0017C9.79119 11.4219 11.8783 9.33479 14.4581 9.33479C17.038 9.33479 19.1251 11.4219 19.1251 14.0017C19.1251 16.5816 17.038 18.6687 14.4581 18.6687ZM23.6153 6.52744C23.6153 7.45768 22.8583 8.20853 21.9325 8.20853C21.0022 8.20853 20.2514 7.45681 20.2514 6.52744C20.2514 5.60245 21.0075 4.84986 21.9325 4.84986C22.8574 4.84986 23.6153 5.60245 23.6153 6.52744Z" fill="#A40303"/>
              </svg>
            </div>
          </div>
          <div className="w-full bg-[#CA8787] mt-14 py-2 px-30 text-start text-sm text-white">
            <p>&copy; 2024 Your Jewelry Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JewelryProductPage;