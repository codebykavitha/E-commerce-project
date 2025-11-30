import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function Groceries() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [weight, setWeight] = useState("500g");

  // 12 Grocery Products with Better Images
  const products = [
    {
      id: 1,
      title: "Organic Apples",
      rating: 4.5,
      variants: [
        { color: "Red", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&h=600&fit=crop", price: 120 },
        { color: "Green", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&h=600&fit=crop", price: 115 },
      ],
    },
    {
      id: 2,
      title: "Fresh Bananas",
      rating: 4.6,
      variants: [
        { color: "Yellow", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&h=600&fit=crop", price: 60 },
        { color: "Ripe", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&h=600&fit=crop", price: 55 },
      ],
    },
    {
      id: 3,
      title: "Fresh Broccoli",
      rating: 4.3,
      variants: [
        { color: "Green", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&h=600&fit=crop", price: 90 },
        { color: "Organic", image: "https://images.unsplash.com/photo-1628773822503-930a7eaecf80?w=500&h=600&fit=crop", price: 95 },
      ],
    },
    {
      id: 4,
      title: "Fresh Carrots",
      rating: 4.4,
      variants: [
        { color: "Orange", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&h=600&fit=crop", price: 70 },
        { color: "Organic", image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=500&h=600&fit=crop", price: 75 },
      ],
    },
    {
      id: 5,
      title: "Red Tomatoes",
      rating: 4.5,
      variants: [
        { color: "Red", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&h=600&fit=crop", price: 80 },
        { color: "Cherry", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500&h=600&fit=crop", price: 85 },
      ],
    },
    {
      id: 6,
      title: "Fresh Potatoes",
      rating: 4.2,
      variants: [
        { color: "Brown", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&h=600&fit=crop", price: 50 },
        { color: "White", image: "https://images.unsplash.com/photo-1587049352846-4a222e784bed?w=500&h=600&fit=crop", price: 48 },
      ],
    },
    {
      id: 7,
      title: " Fresh Onions",
      rating: 4.3,
      variants: [
        { color: "Red", image: "https://www.heddensofwoodtown.co.uk/wp-content/uploads/2020/05/red_onions_opt.jpg", price: 60 },
        { color: "White", image: "https://www.gardenhunt.com/wp-content/uploads/2020/08/ONION-WHI-1.jpg", price: 58 },
      ],
    },
    {
      id: 8,
      title: "Fresh Grapes",
      rating: 4.6,
      variants: [
        { color: "Black", image: "https://m.media-amazon.com/images/I/61nHWMMpylL._AC_UL480_FMwebp_QL65_.jpg", price: 160 },

        { color: "Green", image: "https://5.imimg.com/data5/SELLER/Default/2023/6/319562013/TD/ZR/MD/37116244/fresh-green-grapes-fruit-500x500.jpg", price: 150 },
      ],
    },
    {
      id: 9,
      title: "Juicy Oranges",
      rating: 4.5,
      variants: [
        { color: "Orange", image: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=500&h=600&fit=crop", price: 100 },
        { color: "Blood", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500&h=600&fit=crop", price: 110 },
      ],
    },
    {
      id: 10,
      title: "Fresh Strawberries",
      rating: 4.7,
      variants: [
        { color: "Red", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&h=600&fit=crop", price: 200 },
        { color: "Organic", image: "https://images.unsplash.com/photo-1543528176-61b239494933?w=500&h=600&fit=crop", price: 220 },
      ],
    },
    {
      id: 11,
      title: "Sweet Mangoes",
      rating: 4.6,
      variants: [
        { color: "Alphonso", image: "https://buyfreshindianmangoes.com/wp-content/uploads/2024/03/Alphonso-mangoes-4.jpeg", price: 200 },
        { color: "Yellow", image: "https://static.wixstatic.com/media/3781d0_88da2c16ddbc4b5f86cea53d09be38aa~mv2.jpg/v1/fill/w_3000,h_1686,al_c,q_90/close-up-view-mangoes-fruit-mango-cut-cu.jpg", price: 180 },
      ],
    },
    {
      id: 12,
      title: "Fresh Califlower",
      rating: 4.2,
      variants: [
        { color: "Green", image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500&h=600&fit=crop", price: 90 },
        { color: "English", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500&h=600&fit=crop", price: 95 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setWeight("500g");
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
    },
    badge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      backgroundColor: "#28a745",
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Fresh Groceries</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Farm-fresh produce delivered to your doorstep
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
                    FRESH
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
                    <span style={{ fontSize: "12px", color: "#6c757d", marginLeft: "4px" }}>
                      /kg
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
                      <span style={{ fontSize: "16px", color: "#6c757d" }}>/kg</span>
                    </div>
                    <div style={{ display: "inline-block", backgroundColor: "#d4edda", color: "#155724", padding: "4px 12px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                      Farm Fresh & Organic
                    </div>
                  </div>

                  {/* Variant Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Variant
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

                  {/* Weight Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Select Weight
                    </label>
                    <select
                      className="form-select"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    >
                      <option value="250g">250g</option>
                      <option value="500g">500g</option>
                      <option value="1kg">1kg</option>
                      <option value="2kg">2kg</option>
                      <option value="5kg">5kg</option>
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
                      max="20"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      style={{ width: "100px" }}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button className="btn btn-success" style={{ flex: 1, fontWeight: "600" }}>
                      Add to Cart
                    </button>
                    <button className="btn btn-primary" style={{ flex: 1, fontWeight: "600" }}>
                      Buy Now
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Details</h5>
                    <ul style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      <li>100% fresh and natural</li>
                      <li>No artificial preservatives</li>
                      <li>Delivered within 24 hours</li>
                      <li>Money-back guarantee on quality</li>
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

export default Groceries;