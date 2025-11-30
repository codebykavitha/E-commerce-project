import React, { useState } from "react";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { useContext } from "react";
import { CartContext } from "../../Contexts/CartContext";
import { useNavigate } from "react-router-dom";

function Kids() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("4-5Y");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // 12 Kids' Products with Proper Kids Wear Images
  const products = [
    {
      id: 1,
      title: "Cute Bear Hoodie",
      rating: 4.6,
      discount: 35,
      variants: [
        { color: "Light Brown", image: "https://m.media-amazon.com/images/I/71hzjKaUzoL._AC_UL480_FMwebp_QL65_.jpg", price: 699 },
        { color: "Soft Pink", image: "https://m.media-amazon.com/images/I/61cCJebC4QL._SX679_.jpg", price: 719 },
        { color: "Mint Green", image: "https://m.media-amazon.com/images/I/71PciAjDIjL._AC_UL480_FMwebp_QL65_.jpg", price: 729 },
      ],
    },
    {
      id: 2,
      title: "Revoltok",
      rating: 4.4,
      discount: 25,
      variants: [
        { color: "Baby Pink", image: "https://m.media-amazon.com/images/I/51qT9BR0rdL._SX679_.jpg", price: 399 },
        { color: "Ocean Blue", image: "https://m.media-amazon.com/images/I/51DxnTNSYhL._SX679_.jpg", price: 419 },
        { color: "Merune Red", image: "https://m.media-amazon.com/images/I/71Dv4BvmOtL._SX679_.jpg", price: 429 },
      ],
    },
    {
      id: 3,
      title: "Comfy Denim Jeans",
      rating: 4.5,
      discount: 30,
      variants: [
        { color: "Light Wash", image: "https://m.media-amazon.com/images/I/71W8xxl8OEL._SX679_.jpg", price: 819 },
        { color: "Classic Coffee", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRfu4D_lLUdpWLtjkyN8BLepClQfTbxfPSX0UABslI7GHYICDUvR_IYm7TxFpoIN2f_bfKarSjyXaYp_k9nmI1nA4rkyxs5JCORYhaQmHXMoo_sjVa2zM_xZg", price: 799 },
         { color: "Dark Denim", image: "https://m.media-amazon.com/images/I/31z9jt8Yb7L.jpg", price: 839 },
      ],
    },
    {
      id: 4,
      title: "Princess Party Dress",
      rating: 4.8,
      discount: 40,
      variants: [
        { color: "Baby blue", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRoc8_tAT5ArxnJwFHqrFCSab3RaSFy6L-D3d1hAVyzZerKmNha-aK-XUNHFdaL8jSPpWxH2UoO8dazHbT2Bob24hwwyxeF8TLpI9w5mZsr1tPjBBBWMBB1", price: 1299 },
        { color: "Pinky ", image: "https://images.meesho.com/images/products/500719430/78swm_512.webp?width=512", price: 1349 },
        { color: "Lavender Purple", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTCtYn7xEcLYcsm6d1_PHSisbk20ab0-dkZ6dGsgE7dXHqB7mXsOfsAugj8H0baHNFSLMns4GhdcOGt1CxVdNTbeu-TSOl91cidHzYtS55MVpVjSkihoK4Y4A", price: 1399 },
      ],
    },
    {
      id: 5,
      title: "Warm Winter Jacket",
      rating: 4.7,
      discount: 38,
      variants: [
        { color: "Navy Blue", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSmnnT4Ni94EjDq6LoYWoROaCvl4HqH8hJG7K1w8N4-Lc3zMhhgEiYgJ2SFCl0jjSeSGDDqblj_fzXarUgK_CptvSxQZlsgcnvGh895k-1fJUuiuzQbNayN4do", price: 1199 },
        { color: "Red", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop", price: 1249 },
        { color: "Black", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop", price: 1279 },
      ],
    },
    {
      id: 6,
      title: "Summer Cotton Shorts",
      rating: 4.3,
      discount: 22,
      variants: [
        { color: "Khaki Beige", image: "https://m.media-amazon.com/images/I/71zCM3KGBCL._UY1000_.jpg", price: 519 },
        { color: "Navy Blue", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=600&fit=crop", price: 499 },
        { color: "Grey", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&h=600&fit=crop", price: 529 },
      ],
    },
    {
      id: 7,
      title: "Classic Polo Shirt",
      rating: 4.5,
      discount: 28,
      variants: [
        { color: "Black&Grey", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQaEOksPv1TG1JvXE9otBHGQZPhbMqvqqZvzWlU62owYJXks_mUbiBuqPSGfn0pJaPURCtV09NBUm-sFSNBPErQrEFQi1m3zUpmyObW9RBRgk3gHJ2EyWzEDw", price: 599 },
        { color: "Navy Blue", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop", price: 619 },
        { color: "Green", image: "https://assets.ajio.com/medias/sys_master/root/20240808/HAwW/66b4f5626f60443f31f912db/-1117Wx1400H-469588382-green-MODEL.jpg", price: 639 },
      ],
    },
    {
      id: 8,
      title: "Cozy Sweatshirt",
      rating: 4.6,
      discount: 32,
      variants: [
        { color: "Heather Grey", image: "https://plus.unsplash.com/premium_photo-1758127229441-c976c33322e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 749 },
        { color: "Pink", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&h=600&fit=crop", price: 769 },
        { color: "Blue", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=600&fit=crop", price: 789 },
      ],
    },
    {
      id: 9,
      title: "Girls' Anarkali Dress",
      rating: 4.7,
      discount: 36,
      variants: [
        { color: "Royal Blue", image: "https://m.media-amazon.com/images/I/71TaA3dV2TL._SY741_.jpg", price: 1049 },
        { color: "Yellow", image: "https://m.media-amazon.com/images/I/61PCC6jAdYL._SY741_.jpg", price: 999 },
        { color: "Maroon", image: "https://m.media-amazon.com/images/I/71R9zOCMRML._SY741_.jpg", price: 1099 },
      ],
    },
    {
      id: 10,
      title: "Ethnic Festive Kurta",
      rating: 4.4,
      discount: 26,
      variants: [
        { color: "Navy blue", image: "https://m.media-amazon.com/images/I/71Mx1an7DKL._SY741_.jpg", price: 699 },
        { color: "Blue", image: "https://m.media-amazon.com/images/I/61NCkYPGqIL._SY741_.jpg", price: 719 },
        { color: "White", image: "https://m.media-amazon.com/images/I/61cAP7I0N4L._SY879_.jpg", price: 739 },
      ],
    },
    {
      id: 11,
      title: "Denim Dungaree",
      rating: 4.5,
      discount: 33,
      variants: [
        { color: "Classic Denim", image: "https://img.tatacliq.com/images/i17//437Wx649H/MP000000022236231_437Wx649H_202405121810031.jpeg", price: 899 },
        { color: "Black", image: "https://image.hm.com/assets/hm/d6/99/d699cfb8535521d5ebf31af43d32d90285f36647.jpg?imwidth=2160", price: 949 },
        { color: "Light Blue", image: "https://img.tatacliq.com/images/i14/437Wx649H/MP000000019635356_437Wx649H_202310122003001.jpeg", price: 929 },
      ],
    },
    {
      id: 12,
      title: "Cotton Pajama Set",
      rating: 4.3,
      discount: 24,
      variants: [
         { color: "Yellow", image: "https://m.media-amazon.com/images/I/51HLkh7WxaL._SX679_.jpg", price: 629 },
        { color: "Pink", image: "https://m.media-amazon.com/images/I/71Snb02QUKL._SY741_.jpg", price: 599 },
        { color: "Blue", image: "https://club96.in/cdn/shop/files/Sky_Blue_Pure_waffle_Cotton_kids_Girl_Pajama1_-_Club96.jpg?v=1745234433&width=533", price: 619 },
       
      ],
    },
  ];

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.variants[0].image);
    setSelectedPrice(product.variants[0].price);
    setQuantity(1);
    setSize("4-5Y");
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
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Kids' Fashion</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover adorable and comfortable clothing for kids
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
                  
                  {/* Thumbnails */}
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

                  {/* Color Selection */}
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
                      <option value="2-3Y">2-3 Years</option>
                      <option value="4-5Y">4-5 Years</option>
                      <option value="6-7Y">6-7 Years</option>
                      <option value="8-9Y">8-9 Years</option>
                      <option value="10-11Y">10-11 Years</option>
                      <option value="12-13Y">12-13 Years</option>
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
                      <li>Soft and comfortable fabric</li>
                      <li>Perfect fit for kids</li>
                      <li>Easy care - Machine washable</li>
                      <li>Safe and skin-friendly material</li>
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

export default Kids;