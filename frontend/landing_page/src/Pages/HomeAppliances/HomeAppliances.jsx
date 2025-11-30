import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function HomeAppliances() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [warranty, setWarranty] = useState("1 Year");

  // 12 Home Appliances Products with Better Images
  const products = [
    {
      id: 1,
      title: "Air Conditioner",
      rating: 4.6,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1631545806609-4b7f4f7f7f3f?w=500&h=600&fit=crop", price: 35000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=500&h=600&fit=crop", price: 36000 },
      ],
    },
    {
      id: 2,
      title: "Refrigerator",
      rating: 4.7,
      variants: [
        { color: "Silver", image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&h=600&fit=crop", price: 42000 },
        { color: "Black", image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&h=600&fit=crop", price: 43000 },
      ],
    },
    {
      id: 3,
      title: "Microwave Oven",
      rating: 4.4,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=500&h=600&fit=crop", price: 12000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500&h=600&fit=crop", price: 12500 },
      ],
    },
    {
      id: 4,
      title: "Washing Machine",
      rating: 4.6,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&h=600&fit=crop", price: 25000 },
        { color: "Grey", image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=500&h=600&fit=crop", price: 26000 },
      ],
    },
    {
      id: 5,
      title: "Dishwasher",
      rating: 4.5,
      variants: [
        { color: "Silver", image: "https://images.unsplash.com/photo-1585659722986-3a675dac6a0d?w=500&h=600&fit=crop", price: 28000 },
        { color: "Black", image: "https://images.unsplash.com/photo-1603712725038-0e69c6e6c6a5?w=500&h=600&fit=crop", price: 29000 },
      ],
    },
    {
      id: 6,
      title: "Water Purifier",
      rating: 4.4,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1595429197574-c0de6f200e34?w=500&h=600&fit=crop", price: 15000 },
        { color: "Blue", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=600&fit=crop", price: 15500 },
      ],
    },
    {
      id: 7,
      title: "Juicer Mixer Grinder",
      rating: 4.3,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&h=600&fit=crop", price: 5500 },
        { color: "Red", image: "https://images.unsplash.com/photo-1585659722984-3a675dac6b0e?w=500&h=600&fit=crop", price: 5800 },
      ],
    },
    {
      id: 8,
      title: "Electric Kettle",
      rating: 4.2,
      variants: [
        { color: "Silver", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=600&fit=crop", price: 2500 },
        { color: "Black", image: "https://images.unsplash.com/photo-1603709418587-5bc1e5b9c4b7?w=500&h=600&fit=crop", price: 2600 },
      ],
    },
    {
      id: 9,
      title: "Induction Cooktop",
      rating: 4.5,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1585659722985-3a675dac6b1f?w=500&h=600&fit=crop", price: 4500 },
        { color: "White", image: "https://images.unsplash.com/photo-1604335398591-e0cded7e9e3e?w=500&h=600&fit=crop", price: 4700 },
      ],
    },
    {
      id: 10,
      title: "Ceiling Fan",
      rating: 4.3,
      variants: [
        { color: "White", image: "https://images.unsplash.com/photo-1620799140143-4d8e5e4e3e5e?w=500&h=600&fit=crop", price: 3200 },
        { color: "Brown", image: "https://images.unsplash.com/photo-1604335398641-e0d7c6b9b8b1?w=500&h=600&fit=crop", price: 3400 },
      ],
    },
    {
      id: 11,
      title: "Smart LED TV",
      rating: 4.7,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&h=600&fit=crop", price: 38000 },
        { color: "Silver", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=600&fit=crop", price: 39000 },
      ],
    },
    {
      id: 12,
      title: "Steam Iron",
      rating: 4.2,
      variants: [
        { color: "Blue", image: "https://images.unsplash.com/photo-1574269910809-a5f93d0e3f05?w=500&h=600&fit=crop", price: 1800 },
        { color: "Black", image: "https://images.unsplash.com/photo-1585659722987-3a675dac6c2g?w=500&h=600&fit=crop", price: 1900 },
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setWarranty("1 Year");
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Home Appliances</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Upgrade your home with the latest appliances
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
                    {Math.round(((product.variants[0].price * 1.2 - product.variants[0].price) / (product.variants[0].price * 1.2)) * 100)}% OFF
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
                      ₹{Math.ceil(product.variants[0].price * 1.2).toLocaleString()}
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
                        ₹{Math.ceil(selectedPrice * 1.2).toLocaleString()}
                      </span>
                      <span style={{ backgroundColor: "#d4edda", color: "#155724", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                        {Math.round(((selectedPrice * 1.2 - selectedPrice) / (selectedPrice * 1.2)) * 100)}% OFF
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

                  {/* Warranty Selection */}
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Warranty
                    </label>
                    <select
                      className="form-select"
                      value={warranty}
                      onChange={(e) => setWarranty(e.target.value)}
                    >
                      <option value="1 Year">1 Year</option>
                      <option value="2 Years">2 Years</option>
                      <option value="3 Years">3 Years</option>
                      <option value="5 Years">5 Years</option>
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
                      max="3"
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
                    <button className="btn btn-primary" style={{ flex: 1, fontWeight: "600" }}>
                      Buy Now
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Details</h5>
                    <ul style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      <li>Brand warranty included</li>
                      <li>Energy efficient</li>
                      <li>Free installation service</li>
                      <li>EMI options available</li>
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

export default HomeAppliances;