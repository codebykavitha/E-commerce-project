import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Auth pages
import Login from "./login/User/Login";
import Signup from "./login/User/Signup";
import "./auth.css";
// Components
import Footer from "./Components/Footer/Footer";

// Pages
import Home from "./Pages/Home/Home";
import Men from "./Pages/Fashion/Men";
import Women from "./Pages/Fashion/Women";
import Kids from "./Pages/Fashion/Kids";
import Beauty from "./Pages/Beauty/Beauty";
import Electronics from "./Pages/Electronics/Electronics";
import Footwear from "./Pages/Footwear/Footwear";
import HomeAppliances from "./Pages/HomeAppliances/HomeAppliances";
import Groceries from "./Pages/Groceries/Groceries";
import SearchResults from "./Pages/SearchResults/SearchResults";
import Cart from "./Pages/Cart/Cart";
import Payment from "./Pages/Payment/Payment";
import CollaborativeCart from "./Pages/CollaborativeCart/CollaborativeCart";
import JoinGroup from "./Pages/JoinGroup";
import GroupCartView from "./Pages/GroupCartView";

// ✅ Private Route Component
const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("auth"); // saved after login
  return isAuth ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Protected routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/fashion/men"
          element={
            <PrivateRoute>
              <Men />
            </PrivateRoute>
          }
        />
        <Route
          path="/fashion/women"
          element={
            <PrivateRoute>
              <Women />
            </PrivateRoute>
          }
        />
        <Route
          path="/fashion/kids"
          element={
            <PrivateRoute>
              <Kids />
            </PrivateRoute>
          }
        />
        <Route
          path="/beauty"
          element={
            <PrivateRoute>
              <Beauty />
            </PrivateRoute>
          }
        />
        <Route
          path="/electronics"
          element={
            <PrivateRoute>
              <Electronics />
            </PrivateRoute>
          }
        />
        <Route
          path="/footwear"
          element={
            <PrivateRoute>
              <Footwear />
            </PrivateRoute>
          }
        />
        <Route
          path="/home-appliances"
          element={
            <PrivateRoute>
              <HomeAppliances />
            </PrivateRoute>
          }
        />
        <Route
          path="/groceries"
          element={
            <PrivateRoute>
              <Groceries />
            </PrivateRoute>
          }
        />
        <Route
          path="/search"
          element={
            <PrivateRoute>
              <SearchResults />
            </PrivateRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <PrivateRoute>
              <Payment />
            </PrivateRoute>
          }
        />
        <Route
          path="/collaborative-cart"
          element={
            <PrivateRoute>
              <CollaborativeCart />
            </PrivateRoute>
          }
        />
        <Route path="/join-group" element={<JoinGroup />} />
        <Route path="/group-cart-view" element={<GroupCartView />} />
      </Routes>

      {/* ✅ Show footer only when logged in */}
      {localStorage.getItem("auth") && <Footer />}
    </Router>
  );
}

export default App;
