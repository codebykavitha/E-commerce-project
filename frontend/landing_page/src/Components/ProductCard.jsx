import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import axios from "axios"; // 🚀 Added missing import
import api from "../../api/axiosConfig";


function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(0);

  const increaseQty = () => setQuantity(quantity + 1);
  const decreaseQty = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };

  // -----------------------------
  // ADD TO COLLABORATIVE CART
  // -----------------------------
  const addToGroupCart = async () => {
    const groupId = localStorage.getItem("groupId");

    if (!groupId) {
      alert("⚠️ Please create or join a Collaborative Cart first!");
      return;
    }

    try {
      await api.post(
        `/api/group-cart/${groupId}/add-item`,
        {
          product_id: product.id,
          name: product.title,
          price: product.price,
          qty: quantity === 0 ? 1 : quantity, // If qty=0 → add 1 item
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("✔ Added to Collaborative Cart!");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to add item to Collaborative Cart");
    }
  };

  return (
    <Card style={{ width: "18rem" }} className="m-2 shadow-sm">
      <Card.Img
        variant="top"
        src={product.thumbnail}
        alt={product.title}
        style={{ height: "180px", objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>Price: ₹{product.price}</Card.Text>

        {/* ----------------------- */}
        {/* QTY SELECTOR */}
        {/* ----------------------- */}
        {quantity === 0 ? (
          <Button variant="primary" onClick={increaseQty}>
            Add
          </Button>
        ) : (
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Button variant="secondary" size="sm" onClick={decreaseQty}>
              -
            </Button>
            <strong>{quantity}</strong>
            <Button variant="primary" size="sm" onClick={increaseQty}>
              +
            </Button>
          </div>
        )}

        {/* ----------------------- */}
        {/* ADD TO COLLAB CART BTN */}
        {/* ----------------------- */}
        <Button
          className="btn btn-warning mt-2 w-100"
          onClick={addToGroupCart}
        >
          🛒 Add to Collaborative Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
