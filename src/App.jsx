import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./Main/Navbar";
import Footer from "./Main/Footer";
import Home from "./Home/Home";
import Login from "./Main/Login";
import Register from "./Main/Register";
import Profile from "./Main/Profile";
import Cart from "./Main/Cart";
// Products
import CategoryDetail from "./Products/CategoryDetail";
import ProductDetail from "./Products/ProductDetail";


export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="max-w-6xl mx-auto px-4">
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />

          {/* Category */}
          <Route path="/category" element={<Navigate to="/category/all" replace />} />
          <Route path="/category/:category" element={<CategoryDetail />} />

          <Route path="/product/:pid" element={<ProductDetail />} />

        </Routes>
      </div>

      <Footer />

    </BrowserRouter>
  );
}