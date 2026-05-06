import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // ✅ LIVE SYNC LOGIN + CART
  useEffect(() => {
    const updateState = () => {
      const user = localStorage.getItem("user");
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      setIsLoggedIn(!!user);
      setCartCount(cart.length);
    };

    updateState();

    window.addEventListener("storage", updateState);
    window.addEventListener("focus", updateState);

    return () => {
      window.removeEventListener("storage", updateState);
      window.removeEventListener("focus", updateState);
    };
  }, []);

  // ✅ SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (path) => {
    navigate(path);
    setMenuOpen(false);
    setSearchOpen(false);
    setMoreOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/");
  };

  const mainCategories = [
    { name: "Veg Pickles", path: "/category/veg" },
    { name: "Non-Veg Pickles", path: "/category/nonveg" },
    { name: "Podis", path: "/category/podis" },
    { name: "Sweets", path: "/category/sweets" },
  ];

  const moreCategories = [
    { name: "Snacks", path: "/category/snacks" },
    { name: "Vadiyalu", path: "/category/vadiyalu" },
    { name: "Combos", path: "/category/combos" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition ${
        scrolled ? "shadow-sm border-b" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* 🔥 TOP */}
        <div className="flex items-center justify-between py-3">

          {/* LOGO */}
          <div
            onClick={() => go("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img src="/logo.png" className="h-9" />
            <h1 className="font-bold text-lg text-primary">
              PickleBowl
            </h1>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-700">

            {mainCategories.map((cat) => (
              <button
                key={cat.path}
                onClick={() => go(cat.path)}
                className="hover:text-primary"
              >
                {cat.name}
              </button>
            ))}

            {/* MORE */}
            <div className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 hover:text-primary"
              >
                More <ChevronDown size={14} />
              </button>

              {moreOpen && (
                <div className="absolute top-8 w-44 bg-orange-50 border rounded-xl shadow">
                  {moreCategories.map((item) => (
                    <div
                      key={item.path}
                      onClick={() => go(item.path)}
                      className="px-4 py-2 text-sm hover:bg-primary hover:text-white cursor-pointer"
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2">

            {/* SEARCH */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Search size={18} />
            </button>

            {/* CART */}
            <button
              onClick={() => go("/cart")}
              className="relative p-2 hover:bg-gray-100 rounded-full"
            >
              <ShoppingCart size={20} />

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] px-1.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* 🔥 LOGIN / PROFILE (ONLY ONE BUTTON) */}
            {!isLoggedIn ? (
              <button
                onClick={() => go("/login")}
                className="hidden md:flex items-center gap-1 px-4 py-1.5 border rounded-full text-sm hover:border-primary hover:text-primary"
              >
                <User size={16} />
                Login
              </button>
            ) : (
              <div className="hidden md:flex items-center gap-2">

                <button
                  onClick={() => go("/profile")}
                  className="flex items-center gap-1 px-4 py-1.5 border rounded-full text-sm hover:border-primary hover:text-primary"
                >
                  <User size={16} />
                  Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-4 py-1.5 border rounded-full text-sm hover:border-red-500 hover:text-red-500"
                >
                  <LogOut size={16} />
                  Logout
                </button>

              </div>
            )}

            {/* MOBILE MENU */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

          </div>

        </div>

        {/* 🔍 SEARCH BAR */}
        {searchOpen && (
          <div className="pb-3">
            <input
              placeholder="Search pickles..."
              className="w-full px-4 py-2 border rounded-xl bg-gray-50"
            />
          </div>
        )}

        {/* 📱 MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-white border rounded-xl mt-2 overflow-hidden">

            {[...mainCategories, ...moreCategories].map((item) => (
              <button
                key={item.path}
                onClick={() => go(item.path)}
                className="block w-full px-4 py-3 text-left text-sm hover:bg-gray-50"
              >
                {item.name}
              </button>
            ))}

            <div className="border-t">

              {!isLoggedIn ? (
                <button
                  onClick={() => go("/login")}
                  className="w-full px-4 py-3 text-left"
                >
                  Login
                </button>
              ) : (
                <>
                  <button
                    onClick={() => go("/profile")}
                    className="w-full px-4 py-3 text-left"
                  >
                    Profile
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-red-500"
                  >
                    Logout
                  </button>
                </>
              )}

            </div>

          </div>
        )}

      </div>
    </header>
  );
}