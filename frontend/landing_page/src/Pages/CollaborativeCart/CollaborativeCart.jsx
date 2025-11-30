import React, { useState } from "react";
import api from "../../api/axiosConfig";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";

function CollaborativeCart() {
  const [inviteLink, setInviteLink] = useState("");
  const [loading, setLoading] = useState(false);

  const createGroupCart = async () => {
    try {
      setLoading(true);

      const res = await api.post(
        "/api/group-cart/create",
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      const { groupId, inviteToken } = res.data;

      localStorage.setItem("groupId", groupId);

      setInviteLink(`${window.location.origin}/join-group?token=${inviteToken}`);
    } catch (err) {
      console.error(err);
      alert("Failed to create cart");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StoreNavbar /> {/* 🚀 Correct navbar */}
     

      <div className="container mt-5">
        <h2>Collaborative Cart</h2>

        {!inviteLink ? (
          <>
            <p>Create a shared cart and invite your friends.</p>
            <button className="btn btn-primary" onClick={createGroupCart} disabled={loading}>
              {loading ? "Creating..." : "Create Group Cart"}
            </button>
          </>
        ) : (
          <>
            <h5>Your Invite Link</h5>
            <input className="form-control" value={inviteLink} readOnly />

            <button
              className="btn btn-secondary mt-2"
              onClick={() => navigator.clipboard.writeText(inviteLink)}
            >
              Copy Invite Link
            </button>

            <a href="/group-cart-view" className="btn btn-success mt-3 w-100">
              Go to Group Cart
            </a>
          </>
        )}
      </div>
    </>
  );
}

export default CollaborativeCart;
