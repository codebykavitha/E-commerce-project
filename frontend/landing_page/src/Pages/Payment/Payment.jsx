import React, { useContext } from "react";
import { CartContext } from "../../Contexts/CartContext";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { motion } from "framer-motion";
import api from "../../api/axiosConfig"; // using axios baseURL

function Payment() {
  const { cartItems, getTotalPrice } = useContext(CartContext);
  const navigate = useNavigate();

  // 👉 Get user details from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // ----------------------------
  // 🚀 MAIN RAZORPAY PAYMENT LOGIC
  // ----------------------------
  const handleConfirmPayment = async () => {
    try {
      // 1️⃣ Create order on backend
      const { data } = await api.post("/api/payment/create-order", {
        amount: getTotalPrice(),
      });

      const { order } = data;

      // 2️⃣ Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // frontend key
        amount: order.amount,
        currency: order.currency,
        name: "VCart Store",
        description: "Test Transaction",
        order_id: order.id,

        handler: async function (response) {
          // 3️⃣ After payment verify
          const verification = await api.post("/api/payment/verify-payment", {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          });

          if (verification.data.success) {
            alert("Payment Successful!");
            navigate("/success"); // redirect
          } else {
            alert("Payment verification failed.");
          }
        },

        // ⭐ Prefill from user (name, email, phone)
        prefill: {
          name: user?.name || "Guest User",
          email: user?.email || "guest@example.com",
          contact: user?.phone || "0000000000",
        },

        theme: {
          color: "#5563DE",
        },
      };

      // 4️⃣ Open Razorpay window
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Payment Failed!");
    }
  };

  return (
    <>
      <StoreNavbar />

      <div
        className="min-vh-100 py-5"
        style={{
          background: "linear-gradient(135deg, #74ABE2, #5563DE)",
          color: "white",
        }}
      >
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-4">💳 Secure Checkout</h2>

          <div className="row justify-content-center">
            {/* Payment Section */}
            <div className="col-lg-7 mb-4">
              <motion.div
                className="card p-4 shadow-lg border-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h5 className="fw-bold mb-3 text-dark">Select Payment Method</h5>

                <div className="form-check mb-3">
                  <input className="form-check-input" type="radio" name="payment" defaultChecked />
                  <label className="form-check-label">🟢 UPI / Card / Netbanking</label>
                </div>

                <hr />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-success w-100 fw-bold py-2"
                  onClick={handleConfirmPayment}
                >
                  Proceed to Pay ₹{getTotalPrice()}
                </motion.button>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="col-lg-4">
              <motion.div
                className="card p-4 shadow-lg border-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h5 className="fw-bold mb-3 text-dark">🛍️ Order Summary</h5>

                <div className="overflow-auto" style={{ maxHeight: "250px" }}>
                  {cartItems.map((item) => (
                    <div key={item.id} className="d-flex align-items-center mb-3">
                      <img src={item.image} width="60" height="60" className="rounded me-3" />
                      <div>
                        <p className="mb-1 fw-semibold text-dark">{item.title}</p>
                        <p className="mb-0 text-muted">
                          ₹{item.price} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold text-dark">
                  <span>Total</span>
                  <span>₹{getTotalPrice()}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Payment;
