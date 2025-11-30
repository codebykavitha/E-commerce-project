import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function Women() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");

  // 12 Women's Products with Better Images
  const products = [
    {
      id: 1,
      title: "Women Anarkali kurtha pant with dupatta",
      rating: 4.5,
      variants: [
                { color: "White", image: "https://m.media-amazon.com/images/I/81IYgyx4TjL._SX569_.jpg", price: 1220 },
                { color: "Green", image: "https://m.media-amazon.com/images/I/81afFb7cJuL._SY741_.jpg", price: 1250 },
                { color: "Red", image: "https://m.media-amazon.com/images/I/61IhrjrcrLL._SX569_.jpg", price: 1200 },
      ],
    },
    {
      id: 2,
      title: "Women's Blouse",
      rating: 4.2,
      variants: [
        { color: "Red", image: "https://m.media-amazon.com/images/I/81xF+jaAApL._SX569_.jpg", price: 800 },
        {color: "White", image: "https://m.media-amazon.com/images/I/81dVFsN2O4L._SY741_.jpg", price: 820 },
        { color: "Rama Green", image: "https://m.media-amazon.com/images/I/813iOrzvR7L._SX569_.jpg", price: 820 },
        { color: "light yellow", image: "https://m.media-amazon.com/images/I/815vAoGZtmL._SX679_.jpg", price: 820 },

      ],
    },
    {
      id: 3,
      title: "Women's Skirt",
      rating: 4.3,
      variants: [
        { color: "Coffee Black", image: "https://m.media-amazon.com/images/I/71Pm5eoBvEL._SY741_.jpg", price: 900 },
        { color: "Black", image: "https://m.media-amazon.com/images/I/81KHheX5bML._SY741_.jpg", price: 920 },
      ],
    },
    {
      id: 4,
      title: "Women's Winter Jacket",
      rating: 4.6,
      variants: [
           {color: "Black", image: "https://m.media-amazon.com/images/I/710nH9KGeFL._SX569_.jpg", price: 1520 },
        { color: "Brown", image: "https://m.media-amazon.com/images/I/71Y6BBo-4SL._SX569_.jpg", price: 1520 },
        { color: "Blue", image: "https://m.media-amazon.com/images/I/71FFginHl1L._SY741_.jpg", price: 1500 },
     
      ],
    },
    {
      id: 5,
      title: "Women's Cardigan",
      rating: 4.4,
      variants: [
         { color: "Brown Beige", image: "https://m.media-amazon.com/images/I/81-xLVBmtsL._SY741_.jpg", price: 1120 },
        { color: "Maroon", image: "https://m.media-amazon.com/images/I/71ZxN4i3-oL._SY741_.jpg", price: 1100 },

        { color: "Baby Pink", image: "https://m.media-amazon.com/images/I/51lIhKUS8TL._AC_UL480_FMwebp_QL65_.jpg", price: 1150 },
        { color: "Black", image: "https://m.media-amazon.com/images/I/71yWnGApq4L._SX679_.jpg", price: 1130 },
      ],
    },
    {
      id: 6,
      title: "Women's Tunic",
      rating: 4.2,
      variants: [
        { color: "Magenta", image: "https://m.media-amazon.com/images/I/61AIj9q2pAL._SY879_.jpg", price: 950 },
        { color: "Black", image: "https://m.media-amazon.com/images/I/61tnUQ5DNnL._SY741_.jpg", price: 970 },
      ],
    },
    {
      id: 7,
      title: "Women's Formal Shirt",
      rating: 4.5,
      variants: [
        { color: "White", image: "https://m.media-amazon.com/images/I/61HvZWS20aL._SY741_.jpg", price: 1300 },
        { color: "Blue", image: "https://m.media-amazon.com/images/I/61U9r+0U33L._SY741_.jpg", price: 1320 },
      ],
    },
    {
      id: 8,
      title: "Women's Maxi Dress",
      rating: 4.7,
      variants: [
        { color: "Green", image: "https://m.media-amazon.com/images/I/71KhV79Lh-L._SY741_.jpg", price: 1700 },
        { color: "Yellow", image: "https://m.media-amazon.com/images/I/81j0l1uK7UL._SY741_.jpg", price: 1750 },
      ],
    },
    {
      id: 9,
      title: "Women's Crop Top",
      rating: 4.1,
      variants: [
        { color: "Yellow", image: "https://m.media-amazon.com/images/I/51sVTjqDkOL._SY741_.jpg", price: 700 },
        { color: "White", image: "https://m.media-amazon.com/images/I/511m+wuyKYL._SY741_.jpg", price: 720 },
      ],
    },
    {
      id: 10,
      title: "Women's Hoodie",
      rating: 4.3,
      variants: [
        { color: "Heather Grey", image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500&h=600&fit=crop", price: 699 },
        { color: "Grey", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=600&fit=crop", price: 900 },


      ],
    },
    {
      id: 11,
      title: "Women's Jeans",
      rating: 4.5,
      variants: [
        { color: "Blue", image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&h=600&fit=crop", price: 1400 },
        { color: "Black", image: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=500&h=600&fit=crop", price: 1420 },
      ],
    },
    {
      id: 12,
      title: "Women's Palazzo Pants",
      rating: 4.4,
      variants: [
        { color: "Black", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop", price: 1200 },
        { color: "Navy", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop", price: 1220 },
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Women's Fashion</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover the latest trends in women's clothing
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
                      Select Size
                    </label>
                    <select
                      className="form-select"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                    >
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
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
                      <li>Premium quality fabric</li>
                      <li>Comfortable fit</li>
                      <li>Easy care - Machine washable</li>
                      <li>Perfect for casual and formal occasions</li>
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

export default Women;