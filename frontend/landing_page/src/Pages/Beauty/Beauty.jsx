import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function Beauty() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("Regular");

  // 12 Beauty Products with Better Images
  const products = [
    {
      id: 1,
      title: "Lipstick Classic Red",
      rating: 4.6,
      variants: [
        { color: "Red", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=600&fit=crop", price: 499 },
        { color: "Pink", image: "https://images.unsplash.com/photo-1631214524020-7e18db7f2ab0?w=500&h=600&fit=crop", price: 499 },
      ],
    },
    {
      id: 2,
      title: "Moisturizing Cream",
      rating: 4.5,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=600&fit=crop", price: 799 },
        { color: "Natural", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=600&fit=crop", price: 799 },
      ],
    },
    {
      id: 3,
      title: "Nail Polish Set",
      rating: 4.4,
      variants: [
        { color: "Pink", image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500&h=600&fit=crop", price: 699 },
        { color: "Red", image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=500&h=600&fit=crop", price: 699 },
      ],
    },
    {
      id: 4,
      title: "Perfume Blossom",
      rating: 4.7,
      variants: [
        { color: "Rose", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=600&fit=crop", price: 1200 },
        { color: "Lavender", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&h=600&fit=crop", price: 1200 },
      ],
    },
    {
      id: 5,
      title: "Face Wash Gentle",
      rating: 4.3,
      variants: [
        { color: "Green", image: "https://images.unsplash.com/photo-1556228852-80c7ae2a1505?w=500&h=600&fit=crop", price: 599 },
        { color: "Blue", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&h=600&fit=crop", price: 599 },
      ],
    },
    {
      id: 6,
      title: "Hair Serum",
      rating: 4.6,
      variants: [
        { color: "Golden", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500&h=600&fit=crop", price: 999 },
        { color: "Clear", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=600&fit=crop", price: 999 },
      ],
    },
    {
      id: 7,
      title: "Shampoo Herbal",
      rating: 4.4,
      variants: [
        { color: "Natural", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&h=600&fit=crop", price: 449 },
        { color: "Herbal", image: "https://images.unsplash.com/photo-1608248597346-033d716a3c5f?w=500&h=600&fit=crop", price: 449 },
      ],
    },
    {
      id: 8,
      title: "Conditioner Smooth",
      rating: 4.5,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=600&fit=crop", price: 499 },
        { color: "Pearl", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&h=600&fit=crop", price: 499 },
      ],
    },
    {
      id: 9,
      title: "Eye Shadow Palette",
      rating: 4.6,
      variants: [
        { color: "Neutral", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=600&fit=crop", price: 699 },
        { color: "Smokey", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=600&fit=crop", price: 699 },
      ],
    },
    {
      id: 10,
      title: "Makeup Brush Set",
      rating: 4.7,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=500&h=600&fit=crop", price: 799 },
        { color: "Rose Gold", image: "https://images.unsplash.com/photo-1590393800019-0750d3b5c689?w=500&h=600&fit=crop", price: 799 },
      ],
    },
    {
      id: 11,
      title: "Face Serum",
      rating: 4.5,
      variants: [
        { color: "Clear", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=600&fit=crop", price: 899 },
        { color: "Gold", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=600&fit=crop", price: 899 },
      ],
    },
    {
      id: 12,
      title: "Lip Balm Natural",
      rating: 4.3,
      variants: [
        { color: "Pink", image: "https://images.unsplash.com/photo-1608241803215-37d6e86f8ae1?w=500&h=600&fit=crop", price: 299 },
        { color: "Natural", image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&h=600&fit=crop", price: 299 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setVariant("Regular");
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
      backgroundColor: "#fff",
    },
    badge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      backgroundColor: "#e91e63",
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
      backgroundColor: "#fff",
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
      border: "2px solid #e91e63",
      backgroundColor: "#fce4ec",
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <StoreNavbar />
      
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Beauty & Cosmetics</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover premium beauty products for your daily routine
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
                    {Math.round(((product.variants[0].price * 1.4 - product.variants[0].price) / (product.variants[0].price * 1.4)) * 100)}% OFF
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
                      ₹{Math.ceil(product.variants[0].price * 1.4)}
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
                    style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px", backgroundColor: "#fff" }}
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
                          border: mainImage === v.image ? "3px solid #e91e63" : "2px solid #dee2e6",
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
                        ₹{Math.ceil(selectedPrice * 1.4)}
                      </span>
                      <span style={{ backgroundColor: "#fce4ec", color: "#e91e63", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                        {Math.round(((selectedPrice * 1.4 - selectedPrice) / (selectedPrice * 1.4)) * 100)}% OFF
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: "#6c757d" }}>Inclusive of all taxes</p>
                  </div>

                  {/* Variant Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Shade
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

                  {/* Size/Type Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Size
                    </label>
                    <select
                      className="form-select"
                      value={variant}
                      onChange={(e) => setVariant(e.target.value)}
                    >
                      <option value="Regular">Regular (50ml)</option>
                      <option value="Travel">Travel Size (30ml)</option>
                      <option value="Jumbo">Jumbo (100ml)</option>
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
                    <button className="btn btn-warning" style={{ flex: 1, fontWeight: "600" }}>
                      Add to Cart
                    </button>
                    <button className="btn" style={{ flex: 1, fontWeight: "600", backgroundColor: "#e91e63", color: "white", border: "none" }}>
                      Buy Now
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Details</h5>
                    <ul style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      <li>Dermatologically tested</li>
                      <li>Cruelty-free and vegan</li>
                      <li>Premium quality ingredients</li>
                      <li>Free shipping on orders above ₹500</li>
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

export default Beauty;