import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function Electronics() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("Default");

  // 12 Electronics Products with Better Images
  const products = [
    {
      id: 1,
      title: "Smartphone",
      rating: 4.5,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=600&fit=crop", price: 15000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1592286927505-0d19c2bf2d11?w=500&h=600&fit=crop", price: 15500 },
      ],
    },
    {
      id: 2,
      title: "Laptop",
      rating: 4.7,
      variants: [
        { color: "Silver", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=600&fit=crop", price: 45000 },
        { color: "Space Grey", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=600&fit=crop", price: 46000 },
      ],
    },
    {
      id: 3,
      title: "Smartwatch",
      rating: 4.3,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop", price: 8000 },
        { color: "White", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=600&fit=crop", price: 8200 },
      ],
    },
    {
      id: 4,
      title: "Wireless Headphones",
      rating: 4.2,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop", price: 5000 },
        { color: "White", image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=600&fit=crop", price: 5200 },
      ],
    },
    {
      id: 5,
      title: "Bluetooth Speaker",
      rating: 4.4,
      variants: [
        { color: "Blue", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=600&fit=crop", price: 3500 },
        { color: "Black", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&h=600&fit=crop", price: 3600 },
      ],
    },
    {
      id: 6,
      title: "Tablet",
      rating: 4.6,
      variants: [
        { color: "Space Grey", image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=600&fit=crop", price: 20000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1585790050230-5dd28404f869?w=500&h=600&fit=crop", price: 20500 },
      ],
    },
    {
      id: 7,
      title: "Digital Camera",
      rating: 4.5,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=600&fit=crop", price: 30000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=600&fit=crop", price: 30500 },
      ],
    },
    {
      id: 8,
      title: "Gaming Console",
      rating: 4.8,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&h=600&fit=crop", price: 40000 },
        { color: "White", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=600&fit=crop", price: 40500 },
      ],
    },
    {
      id: 9,
      title: "VR Headset",
      rating: 4.3,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&h=600&fit=crop", price: 18000 },
        { color: "White", image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=500&h=600&fit=crop", price: 18500 },
      ],
    },
    {
      id: 10,
      title: "Wireless Mouse",
      rating: 4.1,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=600&fit=crop", price: 1500 },
        { color: "White", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=600&fit=crop", price: 1600 },
      ],
    },
    {
      id: 11,
      title: "Mechanical Keyboard",
      rating: 4.2,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=600&fit=crop", price: 2000 },
        { color: "RGB", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=600&fit=crop", price: 2200 },
      ],
    },
    {
      id: 12,
      title: "External Hard Drive",
      rating: 4.4,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=600&fit=crop", price: 6000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=600&fit=crop", price: 6200 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setVariant("Default");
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Electronics</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover the latest gadgets and technology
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
                    {Math.round(((product.variants[0].price * 1.15 - product.variants[0].price) / (product.variants[0].price * 1.15)) * 100)}% OFF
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
                    {" "}
                    <span style={{ fontSize: "14px", color: "#6c757d", textDecoration: "line-through" }}>
                      ₹{Math.ceil(product.variants[0].price * 1.15).toLocaleString()}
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
                      <span style={{ fontSize: "32px", fontWeight: "bold" }}>₹{selectedPrice?.toLocaleString()}</span>
                      <span style={{ fontSize: "20px", color: "#6c757d", textDecoration: "line-through" }}>
                        ₹{Math.ceil(selectedPrice * 1.15).toLocaleString()}
                      </span>
                      <span style={{ backgroundColor: "#d4edda", color: "#155724", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                        {Math.round(((selectedPrice * 1.15 - selectedPrice) / (selectedPrice * 1.15)) * 100)}% OFF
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

                  {/* Variant Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Variant
                    </label>
                    <select
                      className="form-select"
                      value={variant}
                      onChange={(e) => setVariant(e.target.value)}
                    >
                      <option value="Default">Default</option>
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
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
                      <li>Brand warranty included</li>
                      <li>High-quality construction</li>
                      <li>Latest technology</li>
                      <li>Free shipping on orders above ₹5000</li>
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

export default Electronics;