// src/Pages/SearchResults/SearchResults.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { searchProducts, filterByCategory, sortProducts } from "../../services/searchService";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("relevance");
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);

  useEffect(() => {
    // Search products when query changes
    const results = searchProducts(query);
    setProducts(results);
    setFilteredProducts(results);
  }, [query]);

  useEffect(() => {
    // Apply filters and sorting
    let filtered = filterByCategory(products, selectedCategory);
    filtered = sortProducts(filtered, sortBy);
    setFilteredProducts(filtered);
  }, [selectedCategory, sortBy, products]);

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setShowModal(true);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{ color: i < Math.floor(rating) ? "#ffc107" : "#dee2e6", fontSize: "16px" }}
      >
        ★
      </span>
    ));
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f8f9fa",
    },
    header: {
      backgroundColor: "white",
      borderBottom: "1px solid #dee2e6",
      padding: "20px 0",
      marginBottom: "20px",
    },
    filterSection: {
      backgroundColor: "white",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "20px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    productCard: {
      cursor: "pointer",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      border: "none",
      borderRadius: "8px",
      overflow: "hidden",
    },
    productImage: {
      height: "280px",
      objectFit: "cover",
      width: "100%",
    },
    modal: {
      display: showModal ? "block" : "none",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)",
      zIndex: 9999,
      overflowY: "auto",
    },
    modalContent: {
      backgroundColor: "white",
      margin: "30px auto",
      maxWidth: "900px",
      borderRadius: "8px",
      position: "relative",
    },
    closeBtn: {
      position: "absolute",
      right: "15px",
      top: "15px",
      fontSize: "28px",
      fontWeight: "bold",
      cursor: "pointer",
      background: "none",
      border: "none",
      zIndex: 1,
    },
  };

  return (
    <div style={styles.container}>
      <StoreNavbar />
      
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>
            Search Results for "{query}"
          </h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Found {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="container">
        {/* Filters and Sort */}
        <div style={styles.filterSection}>
          <div className="row g-3 align-items-center">
            <div className="col-md-6">
              <label style={{ marginRight: "10px", fontWeight: "600" }}>Category:</label>
              <select
                className="form-select d-inline-block w-auto"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
                <option value="electronics">Electronics</option>
                <option value="beauty">Beauty</option>
                <option value="footwear">Footwear</option>
                <option value="groceries">Groceries</option>
                <option value="home appliances">Home Appliances</option>
              </select>
            </div>
            <div className="col-md-6">
              <label style={{ marginRight: "10px", fontWeight: "600" }}>Sort By:</label>
              <select
                className="form-select d-inline-block w-auto"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="row g-4 mb-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div
                  className="card shadow-sm"
                  style={styles.productCard}
                  onClick={() => handleImageClick(product)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <img
                      src={product.variants[0].image}
                      alt={product.title}
                      style={styles.productImage}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        backgroundColor: "#e86823",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontWeight: "600",
                      }}
                    >
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <h6 className="card-title" style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      {product.title}
                    </h6>
                    
                    <div style={{ marginBottom: "8px" }}>
                      {renderStars(product.rating)}
                      <span style={{ fontSize: "12px", color: "#6c757d", marginLeft: "4px" }}>
                        ({product.rating})
                      </span>
                    </div>
                    
                    <div>
                      <span style={{ fontSize: "18px", fontWeight: "bold", color: "#212529" }}>
                        ₹{product.variants[0].price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <h3 style={{ color: "#6c757d" }}>No products found</h3>
            <p style={{ color: "#adb5bd" }}>Try searching with different keywords</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedProduct && (
        <div style={styles.modal} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setShowModal(false)}>
              ×
            </button>
            
            <div className="p-4">
              <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
                {selectedProduct.title}
              </h2>

              <div className="row">
                <div className="col-md-6">
                  <img
                    src={mainImage}
                    alt={selectedProduct.title}
                    style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "8px" }}
                  />
                </div>

                <div className="col-md-6">
                  <div style={{ marginBottom: "15px" }}>
                    {renderStars(selectedProduct.rating)}
                    <span style={{ marginLeft: "8px", color: "#6c757d" }}>
                      ({selectedProduct.rating} / 5)
                    </span>
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <span style={{ fontSize: "32px", fontWeight: "bold" }}>
                      ₹{selectedPrice?.toLocaleString()}
                    </span>
                  </div>

                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Available Colors
                    </label>
                    <div>
                      {selectedProduct.variants.map((v, idx) => (
                        <button
                          key={idx}
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => {
                            setMainImage(v.image);
                            setSelectedPrice(v.price);
                          }}
                        >
                          {v.color}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn btn-warning flex-grow-1">Add to Cart</button>
                    <button className="btn btn-primary flex-grow-1">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchResults;