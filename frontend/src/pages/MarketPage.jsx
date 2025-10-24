import React from 'react';
import { Search, Heart, ShoppingCart, User } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

// --- Mock Data ---
const recommendedProducts = [
  { name: 'Vintage Camera', price: '$45' },
  { name: 'Handmade Ceramic Mug', price: '$20' },
  { name: 'Leather Satchel', price: '$80' },
  { name: 'Acoustic Guitar', price: '$199' },
  { name: 'Water Bottle', price: '$35' },
];

const recentlyAddedProducts = [
  { name: 'Handmade Soap', price: '$10' },
  { name: 'Vintage Record Player', price: '$120' },
  { name: 'Knitted Scarf', price: '$25' },
  { name: 'Set of Board Games', price: '$40' },
  { name: 'Succulent Plants', price: '$15' },
  { name: 'Upcycled Furniture', price: '$300' },
];

const categories = [
  'Electronics', 'Home & Garden', 'Clothing & Accessories', 'Books', 
  'Sports & Outdoors', 'Toys & Games', 'Antiques', 'Other'
];

// --- Sub-Components (SearchBar, CategoryNav, ProductCard, ProductSection) ---

// SearchBar Component
const SearchBar = () => (
  <div className="my-8">
    <div className="relative">
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Search for items or sellers"
        className="w-full py-3 pl-12 pr-4 text-gray-700 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 shadow-inner"
      />
    </div>
  </div>
);

// CategoryNav Component
const CategoryNav = () => (
  <section className="my-8">
    <h2 className="text-xl font-semibold mb-4 text-gray-800">Categories</h2>
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          className={`
            px-4 py-2 text-sm font-medium rounded-full transition duration-150 ease-in-out
            ${category === 'Electronics' 
               ? 'bg-green-600 text-white shadow-md' 
               : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}
          `}
        >
          {category}
        </button>
      ))}
    </div>
  </section>
);

// ProductCard Component
const ProductCard = ({ product }) => {
  const getImagePlaceholder = (name) => {
    const initials = name.split(' ').map(n => n[0]).join('');
    return initials.slice(0, 3).toUpperCase();
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden transition duration-300 ease-in-out hover:shadow-xl cursor-pointer">
      <div className="aspect-[4/3] w-full bg-gray-200 flex items-center justify-center">
        <span className="text-xl font-bold text-gray-400">
          {getImagePlaceholder(product.name)}
        </span>
      </div>
      
      <div className="p-3">
        <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
        <p className="text-lg font-bold text-green-600 mt-1">{product.price}</p>
      </div>
    </div>
  );
};

// ProductSection Component
const ProductSection = ({ title, products, gridCols, showTwoRows = false, maxItems }) => {
  const displayProducts = maxItems ? products.slice(0, maxItems) : products;
  
  const splitIndex = 5;
  const firstRow = showTwoRows ? displayProducts.slice(0, splitIndex) : displayProducts;
  const secondRow = showTwoRows ? displayProducts.slice(splitIndex) : [];

  return (
    <section className="my-10">
      <h2 className="text-2xl font-semibold mb-5 text-gray-800">{title}</h2>
      
      <div className={`grid gap-4 ${gridCols}`}>
        {firstRow.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>

      {showTwoRows && secondRow.length > 0 && (
        <div className={`grid gap-4 mt-4 ${gridCols}`}>
          {secondRow.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

// --- Main Page Component ---
const MarketplacePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-7xl pt-20">
        <SearchBar />
        <CategoryNav />

        <ProductSection
          title="Recommended for You"
          products={recommendedProducts}
          gridCols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          maxItems={5}
        />

        <ProductSection
          title="Recently Added"
          products={recentlyAddedProducts}
          gridCols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          showTwoRows={true}
        />

      </main>

      <Footer />
    </div>
  );
}

export default MarketplacePage;