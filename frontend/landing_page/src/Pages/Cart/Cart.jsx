import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { CartContext } from "../../Contexts/CartContext";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div>
      {/* Navbar */}
      <StoreNavbar />

      <div className="container my-4">
        <h2 className="mb-4">Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="text-center p-5 bg-light rounded">
            <h5>Your cart is empty</h5>
            <p>Add some products to proceed!</p>
          </div>
        ) : (
          <div className="row">
            {/* Left Side - Cart Items */}
            <div className="col-lg-8 col-md-7 mb-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className="mb-3 p-3"
                  style={{ 
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)", 
                    borderRadius: "8px",
                    backgroundColor: "white"
                  }}
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      width="120"
                      className="me-3 rounded"
                    />
                    <div className="flex-grow-1">
                      <h6>{item.title}</h6>
                   <p className="mb-2">
                      Color: <strong>{item.color || "N/A"}</strong>
                     {item.size && <> | Size: <strong>{item.size}</strong></>}
                   </p>
                      <p className="mb-2">₹{item.price}</p>

                      <div className="d-flex align-items-center mb-2">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateQuantity(item.id, item.color, item.size, item.quantity - 1)
                          }
                          disabled={item.quantity === 1}
                        >
                          −
                        </button>
                        <span className="mx-3">{item.quantity}</span>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateQuantity(item.id, item.color, item.size, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFromCart(item.id, item.color, item.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Price Summary & Actions */}
            <div className="col-lg-4 col-md-5">
              <div 
                className="sticky-top" 
                style={{ 
                  top: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)", 
                  borderRadius: "8px",
                  backgroundColor: "white",
                  padding: "20px",
                  zIndex: 1
                }}
              >
                  <h5 className="mb-3">Price Details</h5>
                  
                  <div className="d-flex justify-content-between mb-2">
                    <span>Price ({cartItems.length} items)</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  
                  <div className="d-flex justify-content-between mb-2">
                    <span>Delivery Charges</span>
                    <span className="text-success">FREE</span>
                  </div>
                  
                  <hr />
                  
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total Amount</strong>
                    <strong>₹{totalPrice}</strong>
                  </div>
                  
                  <small className="text-muted d-block mb-3">
                    Inclusive of all taxes
                  </small>

                  <button
                    className="btn btn-primary w-100 mb-2"
                    onClick={() => navigate("/payment")}
                  >
                    Proceed to Payment
                  </button>

                  <button
                    className="btn btn-outline-secondary w-100"
                    onClick={() => clearCart()}
                  >
                    Clear Cart
                  </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;