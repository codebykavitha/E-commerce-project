import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import StoreNavbar from "../Components/Navbar/StoreNavbar";  // ✅ FIXED IMPORT

function GroupCartView() {
  const [items, setItems] = useState([]);
  const [members, setMembers] = useState([]);

  const groupId = localStorage.getItem("groupId");

  const fetchGroupCart = async () => {
    try {
      const res = await api.get(`/api/group-cart/${groupId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setItems(res.data.items);
      setMembers(res.data.members);
    } catch (error) {
      console.error(error);
      alert("Unable to load group cart");
    }
  };

  useEffect(() => {
    fetchGroupCart();
  }, []);

  return (
    <>
      <StoreNavbar />   {/* ✅ Navbar will now load correctly */}

      <div className="container mt-4">
        <h2 className="mb-3">Group Cart Items 🛒</h2>

        <h4>Members</h4>
        <ul>
          {members.map((m) => (
            <li key={m.user_id}>{m.name}</li>
          ))}
        </ul>

        <h4 className="mt-4">Items in Cart</h4>
        <div>
          {items.map((i) => (
            <div key={i.id} className="card mb-3 p-3">
              <h5>{i.name}</h5>
              <p>Price: ₹{i.price}</p>
              <p>Qty: {i.qty}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default GroupCartView;
