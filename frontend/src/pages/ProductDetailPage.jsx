import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

// --- SVG Icons (included for self-containment) ---
const StarIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

import { ThumbsUpIcon, ThumbsDownIcon } from '../components/Icons.jsx';


const ProductDetailPage = () => {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <Navbar />

      {/* --- Main Content --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-6">
          <a href="#" className="hover:underline">Home</a> / <a href="#" className="hover:underline">Electronics</a> / <span className="text-gray-700">Smartphones</span>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="bg-orange-50 p-8 rounded-lg flex justify-center items-center">
              {/* Replace with your product image */}
              <img src="https://www.pngmart.com/files/15/Apple-iPhone-12-PNG-Image.png" alt="Smartphone" className="max-h-96" />
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Latest Smartphone with Advanced Features</h2>
            <p className="text-gray-600 mb-6">
              Experience the future with this cutting-edge smartphone, featuring a revolutionary camera system, lightning-fast processor, and stunning display. Available in multiple colors and storage options.
            </p>
            <div className="text-4xl font-extrabold text-gray-900 mb-6">$799.99</div>
            <div className="border-t border-b py-4 mb-6">
              <p className="text-sm font-medium text-gray-500 mb-2">Seller</p>
              <div className="flex items-center">
                <img src="https://i.pravatar.cc/40?img=2" alt="Seller Avatar" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <p className="font-semibold">Tech Emporium</p>
                  <p className="text-xs text-gray-500">Active since 2021</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <button className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">Buy Now</button>
              <button className="w-full bg-green-100 text-green-700 py-3 rounded-lg font-semibold hover:bg-green-200 transition-colors">Chat with Seller</button>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Overall Rating */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-baseline">
                <p className="text-5xl font-bold">4.5</p>
                <p className="text-gray-500 ml-2">out of 5</p>
              </div>
              <div className="flex text-yellow-400 my-2">
                {[...Array(4)].map((_, i) => <StarIcon key={i} className="w-5 h-5" />)}
                <StarIcon className="w-5 h-5 text-gray-300" />
              </div>
              <p className="text-sm text-gray-500">Based on 125 reviews</p>
            </div>

            {/* Rating Breakdown */}
            <div className="col-span-2">
              {[ {stars:5, percent:"40%"}, {stars:4, percent:"30%"}, {stars:3, percent:"15%"}, {stars:2, percent:"10%"}, {stars:1, percent:"5%"} ].map(rating => (
                <div key={rating.stars} className="flex items-center space-x-2 text-sm mb-1">
                  <span className="text-gray-600">{rating.stars}</span>
                  <StarIcon className="w-4 h-4 text-yellow-400" />
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: rating.percent}}></div>
                  </div>
                  <span className="text-gray-500 w-10 text-right">{rating.percent}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="mt-8 border-t pt-8 space-y-8">
            {[
              {img:3, name:"Sophia Carter", time:"2 weeks ago", rating:5, comment:"This smartphone exceeded my expectations! The camera quality is superb, and the battery life lasts all day. Highly recommend!", likes:35, dislikes:6},
              {img:4, name:"Ethan Bennett", time:"1 month ago", rating:4, comment:"Great phone overall, but the user interface could be more intuitive. The performance is top-notch, and the display is vibrant.", likes:18, dislikes:3}
            ].map(review => (
              <div key={review.name}>
                <div className="flex items-start">
                  <img src={"https://i.pravatar.cc/40?img=${review.img}"} alt="Reviewer" className="w-10 h-10 rounded-full mr-4" />
                  <div>
                    <div className="flex items-center">
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-xs text-gray-500 ml-2">{review.time}</p>
                    </div>
                    <div className="flex text-yellow-400 my-1">
                      {[...Array(review.rating)].map((_, i) => <StarIcon key={i} className="w-4 h-4" />)}
                      {[...Array(5-review.rating)].map((_,i) => <StarIcon key={i} className="w-4 h-4 text-gray-300" />)}
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-gray-700 pl-14">{review.comment}</p>
                <div className="flex items-center text-gray-500 text-sm mt-3 pl-14 space-x-4">
                  <div className="flex items-center cursor-pointer hover:text-green-600"><ThumbsUpIcon /> {review.likes}</div>
                  <div className="flex items-center cursor-pointer hover:text-red-600"><ThumbsDownIcon /> {review.dislikes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;