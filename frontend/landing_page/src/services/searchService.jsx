// src/services/searchService.js
import { getAllProductsArray } from '../Data/allProducts';


/**
 * Search products by query string
 * @param {string} query - Search query
 * @returns {Array} - Filtered products
 */
export const searchProducts = (query) => {
  if (!query || query.trim() === '') {
    return [];
  }

  const allProducts = getAllProductsArray();
  const searchQuery = query.toLowerCase().trim();

  const results = allProducts.filter((product) => {
    // Search in title
    const titleMatch = product.title.toLowerCase().includes(searchQuery);
    
    // Search in category
    const categoryMatch = product.category.toLowerCase().includes(searchQuery);
    
    // Search in color variants
    const colorMatch = product.variants.some((variant) =>
      variant.color.toLowerCase().includes(searchQuery)
    );

    return titleMatch || categoryMatch || colorMatch;
  });

  return results;
};

/**
 * Filter products by category
 * @param {Array} products - Products array
 * @param {string} category - Category name
 * @returns {Array} - Filtered products
 */
export const filterByCategory = (products, category) => {
  if (!category || category === 'all') {
    return products;
  }
  return products.filter((product) => 
    product.category.toLowerCase() === category.toLowerCase()
  );
};

/**
 * Sort products
 * @param {Array} products - Products array
 * @param {string} sortBy - Sort type (price-low, price-high, rating)
 * @returns {Array} - Sorted products
 */
export const sortProducts = (products, sortBy) => {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sortedProducts.sort((a, b) => 
        a.variants[0].price - b.variants[0].price
      );
    case 'price-high':
      return sortedProducts.sort((a, b) => 
        b.variants[0].price - a.variants[0].price
      );
    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    default:
      return sortedProducts;
  }
};