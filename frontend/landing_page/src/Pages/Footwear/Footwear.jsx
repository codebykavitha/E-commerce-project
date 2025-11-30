import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function Footwear() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("8");

  // 12 Footwear Products with Better Images
  const products = [
    {
      id: 1,
      title: "Running Shoes",
      rating: 4.5,
      variants: [
        { color: "Blue", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop", price: 2499 },
        { color: "Black", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=600&fit=crop", price: 2599 },
      ],
    },
    {
      id: 2,
      title: "Casual Sneakers",
      rating: 4.3,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=600&fit=crop", price: 3199 },
        { color: "Grey", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=600&fit=crop", price: 3299 },
      ],
    },
    {
      id: 3,
      title: "Leather Boots",
      rating: 4.7,
      variants: [
        { color: "Brown", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&h=600&fit=crop", price: 2799 },
        { color: "Black", image: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500&h=600&fit=crop", price: 2899 },
      ],
    },
    {
      id: 4,
      title: "Sports Sandals",
      rating: 4.2,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&h=600&fit=crop", price: 3499 },
        { color: "Blue", image: "https://images.unsplash.com/photo-1600692927866-8a67f2e0e238?w=500&h=600&fit=crop", price: 3599 },
      ],
    },
    {
      id: 5,
      title: "Flip Flops",
      rating: 4.0,
      variants: [
        { color: "Blue", image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500&h=600&fit=crop", price: 2999 },
        { color: "Black", image: "https://images.unsplash.com/photo-1622720748474-f8e5a0b0e72f?w=500&h=600&fit=crop", price: 3099 },
      ],
    },
    {
      id: 6,
      title: "Canvas Shoes",
      rating: 4.4,
      variants: [
        { color: "Red", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&h=600&fit=crop", price: 3299 },
        { color: "White", image: "https://images.unsplash.com/photo-1600181516474-a0ba2c79e670?w=500&h=600&fit=crop", price: 3399 },
      ],
    },
    {
      id: 7,
      title: "Trail Shoes",
      rating: 4.6,
      variants: [
        { color: "Grey", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&h=600&fit=crop", price: 2599 },
        { color: "Green", image: "https://images.unsplash.com/photo-1612576742092-1e72a8f5d3e2?w=500&h=600&fit=crop", price: 2699 },
      ],
    },
    {
      id: 8,
      title: "High Tops",
      rating: 4.5,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1627516072816-e7f07d074165?w=500&h=600&fit=crop", price: 3099 },
        { color: "Red", image: "https://images.unsplash.com/photo-1585900981256-2c6f53003d9d?w=500&h=600&fit=crop", price: 3199 },
      ],
    },
    {
      id: 9,
      title: "Slip On Shoes",
      rating: 4.3,
      variants: [
        { color: "Navy", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae78?w=500&h=600&fit=crop", price: 3399 },
        { color: "Grey", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=600&fit=crop", price: 3499 },
      ],
    },
    {
      id: 10,
      title: "Formal Shoes",
      rating: 4.6,
      variants: [
        { color: "Brown", image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&h=600&fit=crop", price: 2999 },
        { color: "Black", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=600&fit=crop", price: 3099 },
      ],
    },
    {
      id: 11,
      title: "Boat Shoes",
      rating: 4.4,
      variants: [
        { color: "Beige", image: "https://images.unsplash.com/photo-1603808033176-6e52a63de722?w=500&h=600&fit=crop", price: 2799 },
        { color: "Navy", image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&h=600&fit=crop", price: 2899 },
      ],
    },
    {
      id: 12,
      title: "Running Trainers",
      rating: 4.7,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=500&h=600&fit=crop", price: 3199 },
        { color: "White", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=600&fit=crop", price: 3299 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setSize("8");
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
      backgroundColor: "#f8f9fa",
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
      backgroundColor: "#f8f9fa",
    },
    colorBtn: {
      padding: "8px 16px",
      border: "2px solid #dee2e6",
      borderRadius: "4px",
      cursor: "pointer",
      backgroundColor: "white",
      marginRight: "8px",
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Footwear</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Step into style with our latest collection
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
                    {Math.round(((product.variants[0].price * 1.3 - product.variants[0].price) / (product.variants[0].price * 1.3)) * 100)}% OFF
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
                      ₹{Math.ceil(product.variants[0].price * 1.3)}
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
                    style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px", backgroundColor: "#f8f9fa" }}
                  />
                  
                  {/* Thumbnails */}
                  <div style={{ display: "flex", gap: "10px" }}>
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
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>
                      <span style={{ fontSize: "32px", fontWeight: "bold" }}>₹{selectedPrice}</span>
                      <span style={{ fontSize: "20px", color: "#6c757d", textDecoration: "line-through" }}>
                        ₹{Math.ceil(selectedPrice * 1.3)}
                      </span>
                      <span style={{ backgroundColor: "#d4edda", color: "#155724", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                        {Math.round(((selectedPrice * 1.3 - selectedPrice) / (selectedPrice * 1.3)) * 100)}% OFF
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: "#6c757d" }}>Inclusive of all taxes</p>
                  </div>

                  {/* Color Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Color
                    </label>
                    <div>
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
                      Select Size (UK)
                    </label>
                    <select
                      className="form-select"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                    >
                      <option value="6">UK 6</option>
                      <option value="7">UK 7</option>
                      <option value="8">UK 8</option>
                      <option value="9">UK 9</option>
                      <option value="10">UK 10</option>
                      <option value="11">UK 11</option>
                      <option value="12">UK 12</option>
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
                      max="5"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      style={{ width: "100px" }}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button className="btn btn-warning" style={{ flex: 1, fontWeight: "600" }}>
                      🛒 Add to Cart
                    </button>
                    <button className="btn btn-primary" style={{ flex: 1, fontWeight: "600" }}>
                      ⚡ Buy Now
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Details</h5>
                    <ul style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      <li>Durable and comfortable design</li>
                      <li>High-quality materials</li>
                      <li>Easy to clean and maintain</li>
                      <li>Perfect for everyday wear</li>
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

export default Footwear;