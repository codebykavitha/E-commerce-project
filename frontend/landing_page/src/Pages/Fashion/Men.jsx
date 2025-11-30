import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { useContext } from "react";
import { CartContext } from "../../Contexts/CartContext";
import { useNavigate } from "react-router-dom";

function Men() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // 12 Products with Completely Different Images
  const products = [
    {
      id: 1,
      title: "Classic Oxford Shirt",
      rating: 4.3,
      discount: 25,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop", price: 599 },
        { color: "Sky Blue", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&h=600&fit=crop", price: 619 },
        { color: "Pink", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500&h=600&fit=crop", price: 629 },
      ],
    },
    {
      id: 2,
      title: "Premium Cotton Hoodie",
      rating: 4.5,
      discount: 30,
      variants: [
        { color: "Brownie", image: "https://m.media-amazon.com/images/I/51p7GHjQfqL._SX679_.jpg", price: 920 },
        { color: "Charcoal Grey", image: "https://m.media-amazon.com/images/I/51pDNFHrn+L._SX679_.jpg", price: 899 },
        { color: "Forest Green", image: "https://m.media-amazon.com/images/I/71bwaS81+WL._SX679_.jpg", price: 929 },
      ],
    },
    {
      id: 3,
      title: "Athletic Performance Tee",
      rating: 4.2,
      discount: 20,
      variants: [
        { color: "Fire Black", image: "https://m.media-amazon.com/images/I/51ageXP6o3L._AC_UL480_FMwebp_QL65_.jpg", price: 399 },
        { color: "Ocean Blue", image: "https://m.media-amazon.com/images/I/61kqHdhK1TL._AC_UL480_FMwebp_QL65_.jpg", price: 419 },
        { color: "Lime Green", image: "https://m.media-amazon.com/images/I/41eVCqpfOnL._SY741_.jpg", price: 429 },
      ],
    },
    {
      id: 4,
      title: "Leather Bomber Jacket",
      rating: 4.7,
      discount: 40,
      variants: [
        { color: "Jet Black", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop", price: 2499 },
        { color: "Tan Brown", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop", price: 2599 },
        { color: "Dark Brown", image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&h=600&fit=crop", price: 2649 },
      ],
    },
    {
      id: 5,
      title: "Executive Formal Shirt",
      rating: 4.6,
      discount: 35,
      variants: [
        { color: "Crisp White", image: "https://m.media-amazon.com/images/I/719S21VbaDL._SY879_.jpg", price: 799 },
        { color: "Royal Blue", image: "https://m.media-amazon.com/images/I/714LaFEi6RL._SY879_.jpg", price: 829 },
        { color: "Grey", image: "https://m.media-amazon.com/images/I/61R59Ey7MBL._SX569_.jpg", price: 849 },
      ],
    },
    {
      id: 6,
      title: "Ethnic Silk Kurta",
      rating: 4.4,
      discount: 28,
      variants: [
        { color: "Marron", image: "https://m.media-amazon.com/images/I/71xULJlZzCL._SX679_.jpg", price: 1199 },
        { color: "Emerald Green", image: "https://m.media-amazon.com/images/I/61MUKT18xSL._SY741_.jpg", price: 1249 },
        { color: "Black", image: "https://m.media-amazon.com/images/I/71Ilq5FTJuL._SX679_.jpg", price: 1279 },
      ],
    },
    {
      id: 7,
      title: "Tailored Slim Fit Blazer",
      rating: 4.8,
      discount: 45,
      variants: [
        { color: "Classic Black", image: "https://m.media-amazon.com/images/I/61ST57lSRFL._SX679_.jpg", price: 3299 },
        { color: "Deep Navy", image: "https://m.media-amazon.com/images/I/81J+M+9oy5L._SY741_.jpg", price: 3399 },
        { color: "Pure White", image: "https://m.media-amazon.com/images/I/71z1XC4lreL._SY879_.jpg", price: 3449 },
          { color: "Charcoal", image: "https://m.media-amazon.com/images/I/71kgBRHdBdL._SX569_.jpg", price: 3449 },


      ],
    },
    {
      id: 8,
      title: "Slim Fit Stretch Jeans",
      rating: 4.5,
      discount: 32,
      variants: [
        { color: "Dark Indigo", image: "https://m.media-amazon.com/images/I/61bc5YNuoLL._SX679_.jpg", price: 1099 },
        { color: "Midnight Black", image: "https://m.media-amazon.com/images/I/4190zD40jyL._SY741_.jpg", price: 1149 },
        { color: "Light Blue", image: "https://m.media-amazon.com/images/I/51qFsQHFdaL._AC_UL480_FMwebp_QL65_.jpg", price: 1099 },
      ],
    },
    {
      id: 9,
      title: "Smart Casual Chinos",
      rating: 4.3,
      discount: 26,
      variants: [
        { color: "Stone Grey", image: "https://m.media-amazon.com/images/I/71roJPdmbSL._SX569_.jpg", price: 849 },
        { color: "Onyx Black", image: "https://m.media-amazon.com/images/I/611c0X4N5GL._SX569_.jpg", price: 879 },
        { color: "Khaki Beige", image: "https://m.media-amazon.com/images/I/61t0sCnhwFL._AC_UL480_FMwebp_QL65_.jpg", price: 859 },
      ],
    },
    {
      id: 10,
      title: "Cozy Fleece Sweatshirt",
      rating: 4.4,
      discount: 22,
      variants: [
                { color: "Carbon Black", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=600&fit=crop&sat=-100", price: 729 },
                { color: "Burgundy", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&h=600&fit=crop", price: 739 },
      ],
    },
    {
      id: 11,
      title: "US Polo t-Shirt",
      rating: 4.3,
      discount: 24,
      variants: [
         { color: "Navy Stripe", image: "https://m.media-amazon.com/images/I/71dyuXHMCEL._SX569_.jpg", price: 589 },
        { color: "Crimson Red", image: "https://m.media-amazon.com/images/I/61QPcYWdUrL._SX569_.jpg", price: 549 },
        { color: "Pearl White", image: "https://m.media-amazon.com/images/I/61ka0By5A2L._SX569_.jpg", price: 569 },
       
      ],
    },
    {
      id: 12,
      title: "Vintage Denim Jacket",
      rating: 4.6,
      discount: 38,
      variants: [
        { color: "Classic Blue", image: "https://m.media-amazon.com/images/I/71SrC7VC5UL._SY741_.jpg", price: 1599 },
        { color: "Washed Black", image: "https://m.media-amazon.com/images/I/61d9g1zQzYL._SY741_.jpg", price: 1649 },
        { color: "Light Wash", image: "https://m.media-amazon.com/images/I/71BBY3bj4OL._SX679_.jpg", price: 1629 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setSize("M");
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

  const calculateOriginalPrice = (price, discount) => {
    return Math.ceil(price / (1 - discount / 100));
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
    badge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      backgroundColor: "#dc3545",
      color: "white",
      padding: "5px 10px",
      borderRadius: "4px",
      fontSize: "12px",
      fontWeight: "600",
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
    thumbnail: {
      width: "70px",
      height: "70px",
      objectFit: "cover",
      cursor: "pointer",
      borderRadius: "4px",
    },
    colorBtn: {
      padding: "8px 16px",
      border: "2px solid #dee2e6",
      borderRadius: "4px",
      cursor: "pointer",
      backgroundColor: "white",
      marginRight: "8px",
      marginBottom: "8px",
      transition: "all 0.2s",
    },
    colorBtnActive: {
      border: "2px solid #0d6efd",
      backgroundColor: "#e7f1ff",
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <StoreNavbar />
      
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Men's Fashion</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover the latest trends in men's clothing
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container">
        <div className="row g-4">
          {products.map((product) => (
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
                  <div style={styles.badge}>
                    {product.discount}% OFF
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
                      ₹{product.variants[0].price}
                    </span>
                    {" "}
                    <span style={{ fontSize: "14px", color: "#6c757d", textDecoration: "line-through" }}>
                      ₹{calculateOriginalPrice(product.variants[0].price, product.discount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={styles.modal} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setShowModal(false)}>
              ×
            </button>
            
            <div className="p-4">
              <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
                {selectedProduct?.title}
              </h2>

              <div className="row">
                {/* Image Section */}
                <div className="col-md-6">
                  <img
                    src={mainImage}
                    alt={selectedProduct?.title}
                    style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px" }}
                  />
                  
                  {/* Thumbnails - Shows all color variant images */}
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {selectedProduct?.variants.map((v, idx) => (
                      <img
                        key={idx}
                        src={v.image}
                        alt={v.color}
                        style={{
                          ...styles.thumbnail,
                          border: mainImage === v.image ? "3px solid #0d6efd" : "2px solid #dee2e6",
                        }}
                        onClick={() => {
                          setMainImage(v.image);
                          setSelectedPrice(v.price);
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Product Details */}
                <div className="col-md-6">
                  <div style={{ marginBottom: "15px" }}>
                    {renderStars(selectedProduct?.rating)}
                    <span style={{ marginLeft: "8px", color: "#6c757d" }}>
                      ({selectedProduct?.rating} / 5)
                    </span>
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "32px", fontWeight: "bold" }}>₹{selectedPrice}</span>
                      <span style={{ fontSize: "20px", color: "#6c757d", textDecoration: "line-through" }}>
                        ₹{calculateOriginalPrice(selectedPrice, selectedProduct?.discount)}
                      </span>
                      <span style={{ backgroundColor: "#d4edda", color: "#155724", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                        {selectedProduct?.discount}% OFF
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: "#6c757d" }}>Inclusive of all taxes</p>
                  </div>

                  {/* Color Selection - With color names as buttons */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Color
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {selectedProduct?.variants.map((v, idx) => (
                        <button
                          key={idx}
                          style={mainImage === v.image ? { ...styles.colorBtn, ...styles.colorBtnActive } : styles.colorBtn}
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

                  {/* Size Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Size
                    </label>
                    <select
                      className="form-select"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                    >
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                    </select>
                  </div>

                  {/* Quantity */}
                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Quantity
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      max="10"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      style={{ width: "100px" }}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button
                      className="btn btn-warning"
                      style={{ flex: 1, fontWeight: "600" }}
                      onClick={() => {
                        addToCart(selectedProduct, quantity, selectedProduct.variants.find(v => v.image === mainImage), size);
                        navigate("/cart");
                      }}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-primary"
                      style={{ flex: 1, fontWeight: "600" }}
                      onClick={() => {
                        addToCart(selectedProduct, quantity, selectedProduct.variants.find(v => v.image === mainImage), size);
                        navigate("/checkout");
                      }}
                    >
                      ⚡ Buy Now
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Details</h5>
                    <ul style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      <li>Premium quality fabric</li>
                      <li>Comfortable fit</li>
                      <li>Easy care - Machine washable</li>
                      <li>Perfect for casual and semi-formal occasions</li>
                    </ul>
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

export default Men;