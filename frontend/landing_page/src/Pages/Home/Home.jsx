import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import Carousel from "../../Components/Carousel/Carousel";
import { CartContext } from "../../Contexts/CartContext";
import axios from "axios";

function Home() {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [storeProducts, setStoreProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Default");
  const [selectedSize, setSelectedSize] = useState("M");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Auto-scroll effect for Top Deals
  useEffect(() => {
    const container = document.getElementById('dealsContainer');
    if (!container) return;

    const autoScroll = setInterval(() => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      
      if (scrollPosition >= maxScroll) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
        setScrollPosition(0);
      } else {
        const newPosition = Math.min(scrollPosition + 300, maxScroll);
        container.scrollTo({ left: newPosition, behavior: 'smooth' });
        setScrollPosition(newPosition);
      }
    }, 5000);

    return () => clearInterval(autoScroll);
  }, [scrollPosition]);

  // Top Deals - Separate static products
  const topDeals = [
    {
      id: "deal1",
      title: "Premium Wireless Headphones",
      thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"],
      price: 1999,
      rating: 4.8,
      discountPercentage: 45,
      brand: "AudioMax",
      category: "Electronics",
      stock: 15,
      description: "Experience crystal-clear sound with our premium wireless headphones. Features include noise cancellation, 30-hour battery life, and comfortable over-ear design.",
      variants: [{ color: "Black", price: 1999, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal2",
      title: "Smart Fitness Watch",
      thumbnail: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop"],
      price: 2499,
      rating: 4.6,
      discountPercentage: 40,
      brand: "FitPro",
      category: "Wearables",
      stock: 20,
      description: "Track your fitness goals with this advanced smartwatch. Features heart rate monitoring, GPS tracking, sleep analysis, and waterproof design.",
      variants: [{ color: "Blue", price: 2499, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal3",
      title: "Leather Crossbody Bag",
      thumbnail: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop"],
      price: 1799,
      rating: 4.7,
      discountPercentage: 50,
      brand: "StyleCraft",
      category: "Fashion",
      stock: 12,
      description: "Elegant genuine leather crossbody bag perfect for everyday use. Multiple compartments, adjustable strap, and timeless design.",
      variants: [{ color: "Brown", price: 1799, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal4",
      title: "Portable Bluetooth Speaker",
      thumbnail: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop"],
      price: 1499,
      rating: 4.5,
      discountPercentage: 35,
      brand: "SoundWave",
      category: "Electronics",
      stock: 25,
      description: "Powerful portable speaker with 360-degree sound, waterproof design, and 12-hour battery life. Perfect for outdoor adventures.",
      variants: [{ color: "Black", price: 1499, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal5",
      title: "Digital Camera 4K",
      thumbnail: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop"],
      price: 3999,
      rating: 4.9,
      discountPercentage: 30,
      brand: "PhotoPro",
      category: "Electronics",
      stock: 8,
      description: "Capture stunning 4K videos and high-resolution photos. Perfect for vloggers and content creators.",
      variants: [{ color: "Black", price: 3999, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal6",
      title: "Gaming Mouse RGB",
      thumbnail: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop"],
      price: 899,
      rating: 4.4,
      discountPercentage: 25,
      brand: "GameGear",
      category: "Gaming",
      stock: 30,
      description: "Professional gaming mouse with customizable RGB lighting and programmable buttons for ultimate gaming experience.",
      variants: [{ color: "Black", price: 899, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal7",
      title: "Wireless Keyboard",
      thumbnail: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop"],
      price: 1299,
      rating: 4.6,
      discountPercentage: 28,
      brand: "TechType",
      category: "Electronics",
      stock: 18,
      description: "Slim wireless keyboard with ergonomic design and long battery life. Perfect for work and home.",
      variants: [{ color: "White", price: 1299, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal8",
      title: "Running Shoes Pro",
      thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"],
      price: 2299,
      rating: 4.8,
      discountPercentage: 42,
      brand: "SportMax",
      category: "Footwear",
      stock: 22,
      description: "Professional running shoes with advanced cushioning and breathable material for maximum comfort.",
      variants: [{ color: "Red", price: 2299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop" }],
      hasSize: true,
      isShoe: true
    },
    {
      id: "deal9",
      title: "Gitar ",
      thumbnail: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1550985616-10810253b84d?w=500&h=500&fit=crop"],
      price: 999,
      rating: 4.3,
      discountPercentage: 38,
      brand: "SmartHome",
      category: "Home",
      stock: 40,
      description: "WiFi-enabled smart bulbs with voice control and 16 million color options. Transform your home lighting.",
      variants: [{ color: "White", price: 999, image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal10",
      title: "Backpack Laptop 15.6",
      thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop"],
      price: 1599,
      rating: 4.5,
      discountPercentage: 33,
      brand: "TravelPro",
      category: "Bags",
      stock: 28,
      description: "Durable laptop backpack with multiple compartments, USB charging port, and water-resistant material.",
      variants: [{ color: "Black", price: 1599, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal11",
      title: "Coffee Maker Premium",
      thumbnail: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop"],
      price: 2799,
      rating: 4.7,
      discountPercentage: 36,
      brand: "BrewMaster",
      category: "Kitchen",
      stock: 10,
      description: "Automatic coffee maker with built-in grinder and programmable settings for perfect coffee every time.",
      variants: [{ color: "Silver", price: 2799, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal12",
      title: "Yoga Mat Pro",
      thumbnail: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop"],
      price: 799,
      rating: 4.6,
      discountPercentage: 31,
      brand: "FitZone",
      category: "Fitness",
      stock: 35,
      description: "Extra thick yoga mat with non-slip surface and carrying strap. Perfect for yoga and exercise.",
      variants: [{ color: "Purple", price: 799, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal13",
      title: "Power Bank 20000mAh",
      thumbnail: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop"],
      price: 1199,
      rating: 4.5,
      discountPercentage: 29,
      brand: "PowerUp",
      category: "Electronics",
      stock: 45,
      description: "High-capacity power bank with fast charging and dual USB ports. Never run out of battery again.",
      variants: [{ color: "Black", price: 1199, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop" }],
      hasSize: false
    },
    {
      id: "deal14",
      title: "Sunglasses UV Protection",
      thumbnail: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
      images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop"],
      price: 699,
      rating: 4.4,
      discountPercentage: 44,
      brand: "SunStyle",
      category: "Fashion",
      stock: 50,
      description: "Stylish polarized sunglasses with 100% UV protection and durable frame. Perfect for outdoor activities.",
      variants: [{ color: "Black", price: 699, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop" }],
      hasSize: false
    }
  ];

  useEffect(() => {
    async function getProducts() {
      try {
        let k = await axios.get("https://dummyjson.com/products");
        // Add variants structure to API products
        const productsWithVariants = k.data.products.map(product => ({
          ...product,
          variants: [{
            color: "Default",
            price: product.price,
            image: product.thumbnail
          }],
          hasSize: false
        }));
        setStoreProducts(productsWithVariants);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    getProducts();
  }, []);

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setMainImage(product.thumbnail);
    setSelectedPrice(product.price);
    setQuantity(1);
    setSelectedColor(product.variants?.[0]?.color || "Default");
    // Set default size based on product type
    if (product.isShoe) {
      setSelectedSize("8");
    } else {
      setSelectedSize("M");
    }
    setShowModal(true);
  };

  const handleAddToCart = () => {
    const selectedVariant = selectedProduct.variants?.find(v => v.color === selectedColor) || selectedProduct.variants?.[0];
    
    addToCart(selectedProduct, quantity, selectedVariant, selectedSize);
    
    // Show success message
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      setShowModal(false);
    }, 1500);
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
    successMessage: {
      position: "fixed",
      top: "20px",
      right: "20px",
      backgroundColor: "#28a745",
      color: "white",
      padding: "15px 25px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      zIndex: 10000,
      animation: "slideIn 0.3s ease",
      fontWeight: "600"
    }
  };

  return (
    <div style={styles.container}>
      {/* Success Message */}
      {showSuccessMessage && (
        <div style={styles.successMessage}>
          ✓ Added to cart successfully!
        </div>
      )}

      {/* Navbar */}
      <StoreNavbar />
      
      {/* Carousel */}
      <Carousel />
      
      {/* Top Deals Section */}
      <div style={{ backgroundColor: "#fff3cd", padding: "40px 0", marginBottom: "20px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <h2 style={{ 
              fontSize: "36px", 
              fontWeight: "bold", 
              color: "#e86823",
              marginBottom: "10px",
              textTransform: "uppercase",
              letterSpacing: "2px"
            }}>
              🔥 Top Deals of the Day 🔥
            </h2>
            <p style={{ fontSize: "18px", color: "#856404" }}>
              Limited time offers - Grab them before they're gone!
            </p>
          </div>

          {/* Scrollable Container */}
          <div style={{ position: "relative" }}>
            <div 
              id="dealsContainer"
              style={{ 
                display: "flex",
                gap: "20px",
                overflowX: "auto",
                scrollBehavior: "smooth",
                padding: "10px 0 20px 0",
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              }}
              className="deals-scroll"
            >
              {topDeals.map((product) => (
                <div 
                  key={product.id} 
                  style={{ 
                    minWidth: "280px",
                    flexShrink: 0
                  }}
                >
                  <div
                    className="card shadow-lg"
                    style={{
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      border: "none",
                      borderRadius: "12px",
                      overflow: "hidden",
                      position: "relative",
                      boxShadow: "0 8px 20px rgba(232, 104, 35, 0.5)",
                      height: "100%"
                    }}
                    onClick={() => handleImageClick(product)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.05) rotate(1deg)";
                      e.currentTarget.style.boxShadow = "0 12px 30px rgba(232, 104, 35, 0.7)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1) rotate(0deg)";
                      e.currentTarget.style.boxShadow = "0 8px 20px rgba(232, 104, 35, 0.5)";
                    }}
                  >
                    <div style={{ position: "relative" }}>
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={{
                          height: "250px",
                          objectFit: "cover",
                          width: "100%",
                          backgroundColor: "#f8f9fa",
                        }}
                      />
                      <div style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        padding: "8px 12px",
                        borderRadius: "25px",
                        fontSize: "14px",
                        fontWeight: "bold",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                        animation: "bounce 1s infinite"
                      }}>
                        {product.discountPercentage ? Math.round(product.discountPercentage) : "25"}% OFF
                      </div>
                      <div style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        backgroundColor: "#ffc107",
                        color: "#000",
                        padding: "5px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                      }}>
                        ⚡ HOT
                      </div>
                    </div>
                    
                    <div className="card-body" style={{ backgroundColor: "#fff", padding: "15px" }}>
                      <h6 className="card-title" style={{ 
                        fontSize: "15px", 
                        fontWeight: "700", 
                        marginBottom: "10px",
                        color: "#212529",
                        minHeight: "40px"
                      }}>
                        {product.title}
                      </h6>
                      
                      <div style={{ marginBottom: "10px" }}>
                        {renderStars(product.rating)}
                        <span style={{ fontSize: "13px", color: "#6c757d", marginLeft: "5px", fontWeight: "600" }}>
                          ({product.rating})
                        </span>
                      </div>
                      
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div>
                          <span style={{ fontSize: "22px", fontWeight: "bold", color: "#e86823" }}>
                            ₹{product.price}
                          </span>
                          {product.discountPercentage && (
                            <>
                              <br />
                              <span style={{ fontSize: "14px", color: "#6c757d", textDecoration: "line-through" }}>
                                ₹{Math.ceil(product.price * (100 / (100 - product.discountPercentage)))}
                              </span>
                            </>
                          )}
                        </div>
                        <button 
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#e86823",
                            color: "white",
                            fontWeight: "600",
                            border: "none",
                            padding: "8px 16px",
                            borderRadius: "20px"
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleImageClick(product);
                          }}
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <p style={{ fontSize: "16px", color: "#856404", fontWeight: "600" }}>
              ⏰ Hurry! These deals end in 24 hours
            </p>
          </div>
        </div>

        <style>{`
          .deals-scroll::-webkit-scrollbar {
            display: none;
          }
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}</style>
      </div>
      
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>Products</h1>
          <p style={{ color: "#6c757d", marginTop: "8px", marginBottom: 0 }}>
            Discover our amazing collection
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container">
        <div className="row g-4">
          {storeProducts.map((product) => (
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
                    src={product.thumbnail}
                    alt={product.title}
                    style={styles.productImage}
                  />
                  <div style={styles.badge}>
                    {product.discountPercentage ? Math.round(product.discountPercentage) : "20"}% OFF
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
                      ₹{product.price}
                    </span>
                    {product.discountPercentage && (
                      <>
                        {" "}
                        <span style={{ fontSize: "14px", color: "#6c757d", textDecoration: "line-through" }}>
                          ₹{Math.ceil(product.price * (100 / (100 - product.discountPercentage)))}
                        </span>
                      </>
                    )}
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
                  {selectedProduct?.images && selectedProduct.images.length > 1 && (
                    <div style={{ display: "flex", gap: "10px" }}>
                      {selectedProduct.images.slice(0, 4).map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`Image ${idx + 1}`}
                          style={{
                            ...styles.thumbnail,
                            border: mainImage === img ? "3px solid #0d6efd" : "2px solid #dee2e6",
                          }}
                          onClick={() => {
                            setMainImage(img);
                          }}
                        />
                      ))}
                    </div>
                  )}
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
                      {selectedProduct?.discountPercentage && (
                        <>
                          <span style={{ fontSize: "20px", color: "#6c757d", textDecoration: "line-through" }}>
                            ₹{Math.ceil(selectedPrice * (100 / (100 - selectedProduct.discountPercentage)))}
                          </span>
                          <span style={{ backgroundColor: "#d4edda", color: "#155724", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600" }}>
                            {Math.round(selectedProduct.discountPercentage)}% OFF
                          </span>
                        </>
                      )}
                    </div>
                    <p style={{ fontSize: "12px", color: "#6c757d" }}>Inclusive of all taxes</p>
                  </div>

                  {/* Brand & Category */}
                  <div style={{ marginBottom: "15px" }}>
                    <p style={{ fontSize: "14px", marginBottom: "5px" }}>
                      <strong>Brand:</strong> {selectedProduct?.brand || "Generic"}
                    </p>
                    <p style={{ fontSize: "14px", marginBottom: "5px" }}>
                      <strong>Category:</strong> {selectedProduct?.category}
                    </p>
                    <p style={{ fontSize: "14px", marginBottom: "5px" }}>
                      <strong>Stock:</strong> <span style={{ color: selectedProduct?.stock > 10 ? "#28a745" : "#dc3545" }}>
                        {selectedProduct?.stock > 0 ? `${selectedProduct.stock} available` : "Out of stock"}
                      </span>
                    </p>
                  </div>

                  {/* Color Selection */}
                  {selectedProduct?.variants && selectedProduct.variants.length > 0 && (
                    <div style={{ marginBottom: "15px" }}>
                      <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                        Color
                      </label>
                      <div style={{ display: "flex", gap: "10px" }}>
                        {selectedProduct.variants.map((variant, idx) => (
                          <button
                            key={idx}
                            className="btn btn-sm"
                            style={{
                              border: selectedColor === variant.color ? "2px solid #0d6efd" : "1px solid #dee2e6",
                              backgroundColor: selectedColor === variant.color ? "#e7f1ff" : "white",
                              padding: "8px 16px",
                              fontWeight: "600"
                            }}
                            onClick={() => {
                              setSelectedColor(variant.color);
                              setSelectedPrice(variant.price);
                              setMainImage(variant.image);
                            }}
                          >
                            {variant.color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Size Selection - Only for shoes */}
                  {selectedProduct?.isShoe && (
                    <div style={{ marginBottom: "15px" }}>
                      <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                        Size (Inches)
                      </label>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        {["6", "7", "8", "9", "10"].map((size) => (
                          <button
                            key={size}
                            className="btn btn-sm"
                            style={{
                              border: selectedSize === size ? "2px solid #0d6efd" : "1px solid #dee2e6",
                              backgroundColor: selectedSize === size ? "#e7f1ff" : "white",
                              padding: "8px 16px",
                              fontWeight: "600",
                              minWidth: "50px"
                            }}
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}"
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity */}
                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                      Quantity
                    </label>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        style={{ width: "35px", height: "35px" }}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="form-control"
                        min="1"
                        max={selectedProduct?.stock || 5}
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                        style={{ width: "80px", textAlign: "center" }}
                      />
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => setQuantity(Math.min(selectedProduct?.stock || 5, quantity + 1))}
                        style={{ width: "35px", height: "35px" }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button 
                      className="btn btn-warning" 
                      style={{ flex: 1, fontWeight: "600" }}
                      onClick={handleAddToCart}
                      disabled={selectedProduct?.stock === 0}
                    >
                      🛒 Add to Cart
                    </button>
                    <button 
                      className="btn btn-info" 
                      style={{ flex: 1, fontWeight: "600" }}
                      onClick={() => navigate("/cart")}
                    >
                      Go to Cart
                    </button>
                  </div>

                  {/* Product Info */}
                  <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "15px" }}>
                    <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>Product Description</h5>
                    <p style={{ fontSize: "14px", color: "#6c757d", lineHeight: "1.8" }}>
                      {selectedProduct?.description}
                    </p>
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

export default Home;