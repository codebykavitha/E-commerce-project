import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig"; // <-- FIXED PATH
import StoreNavbar from "../Components/Navbar/StoreNavbar";

function JoinGroup() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const inviteToken = params.get("token");

  const handleJoin = async () => {
    try {
      const res = await api.post(
        "/api/group-cart/join",
        { token: inviteToken },     // <-- send token in JSON body
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,  // <-- send JWT
          },
        }
      );

      // Save groupId for collaborative cart
      localStorage.setItem("groupId", res.data.groupId);

      navigate("/group-cart-view");
    } catch (err) {
  console.log("JOIN FRONTEND ERROR RESPONSE:", err.response);
  alert("Join failed");
}
console.log("Invite Token in URL:", inviteToken);

  };

  return (
<>
    <StoreNavbar />
      <div className="container mt-5">
        <h2>Join Collaborative Cart</h2>
  
        <p>Invite Token:</p>
        <input className="form-control mb-3" value={inviteToken} readOnly />
  
        <button className="btn btn-primary" onClick={handleJoin}>
          Join Cart
        </button>
      </div>
</>
 
  );
}

export default JoinGroup;
