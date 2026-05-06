import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CategoryDetail() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [selectedSorts, setSelectedSorts] = useState([]);
  const [price, setPrice] = useState(800);
  const [filterOpen, setFilterOpen] = useState(false);

  const categories = [
    "all", "veg", "nonveg", "podis", "sweets", "snacks", "vadiyalu", "combos"
  ];

  // ✅ Added "createdAt" for proper latest sorting
 const baseProducts = [
    { id: 1, name: "Mango Pickle", price: 299, rating: 4.5, category: "veg", img: "/products/mango.png", createdAt: 5 },
    { id: 2, name: "Chicken Pickle", price: 599, rating: 4.7, category: "nonveg", img: "/products/chicken.png", createdAt: 4 },
    { id: 3, name: "Prawn Pickle", price: 799, rating: 4.8, category: "nonveg", img: "/products/prawn.png", createdAt: 3 },
    { id: 4, name: "Gongura Pickle", price: 349, rating: 4.4, category: "veg", img: "/products/gongura.png", createdAt: 2 },
    { id: 5, name: "Karivepaku Podi", price: 199, rating: 4.3, category: "podis", img: "/products/podi.png", createdAt: 1 },
  ];
  const products = [...baseProducts, ...baseProducts, ...baseProducts];

  // ✅ FILTER
  let filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.price <= price
  );

  // ✅ FIXED SORTING (stable sorting)
  if (selectedSorts.length > 0) {
    filtered = [...filtered].sort((a, b) => {
      if (selectedSorts.includes("latest")) {
        return b.createdAt - a.createdAt;
      }
      if (selectedSorts.includes("low")) {
        return a.price - b.price;
      }
      if (selectedSorts.includes("high")) {
        return b.price - a.price;
      }
      if (selectedSorts.includes("rating")) {
        return b.rating - a.rating;
      }
      return 0;
    });
  }

  const toggleSort = (value) => {
    setSelectedSorts((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  return (
    <section className="bg-cream min-h-screen py-6">

      <div className="max-w-7xl mx-auto px-3">

        {/* 🔥 MOBILE CATEGORY SCROLL */}
        <div className="md:hidden mb-4">

          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-semibold capitalize">
              {category} Products
            </h2>

            <button
              onClick={() => setFilterOpen(true)}
              className="bg-white px-3 py-1.5 rounded-full text-xs shadow border hover:border-primary"
            >
              🔍 Filters
            </button>
          </div>

          {/* ONLY CATEGORY SCROLL */}
          <div className="overflow-x-auto">
            <div className="flex gap-2 w-max">

              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => navigate(`/category/${cat}`)}
                  className={`
                    px-3 py-1.5 text-xs rounded-full whitespace-nowrap
                    border transition
                    ${category === cat
                      ? "bg-primary text-white border-primary"
                      : "bg-white border-gray-200"}
                  `}
                >
                  {cat}
                </button>
              ))}

            </div>
          </div>

        </div>

        {/* 🔥 MAIN */}
        <div className="flex gap-6">

          {/* ✅ SIDEBAR (FIXED, NOT SCROLLING) */}
          <div className="hidden md:block w-64 shrink-0">
            <div className="sticky top-24 space-y-5">

              {/* CATEGORY */}
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-sm font-semibold mb-3">Categories</h3>

                {categories.map((cat) => (
                  <div
                    key={cat}
                    onClick={() => navigate(`/category/${cat}`)}
                    className={`
                      px-4 py-2 rounded-lg text-sm cursor-pointer
                      ${category === cat
                        ? "bg-primary text-white"
                        : "hover:bg-orange-50"}
                    `}
                  >
                    {cat}
                  </div>
                ))}
              </div>

              {/* PRICE */}
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-sm font-semibold mb-3">Price</h3>

                <input
                  type="range"
                  min="100"
                  max="800"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full accent-orange-500"
                />

                <p className="text-sm mt-2 text-primary font-semibold">
                  Up to ₹{price}
                </p>
              </div>

              {/* SORT */}
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-sm font-semibold mb-3">Sort By</h3>

                {[
                  { label: "Latest", value: "latest" },
                  { label: "Low → High", value: "low" },
                  { label: "High → Low", value: "high" },
                  { label: "Top Rated", value: "rating" },
                ].map((item) => (
                  <div
                    key={item.value}
                    onClick={() => toggleSort(item.value)}
                    className="flex items-center gap-3 mb-2 cursor-pointer"
                  >
                    <div className={`
                      w-5 h-5 rounded border flex items-center justify-center
                      ${selectedSorts.includes(item.value)
                        ? "bg-primary border-primary"
                        : "border-gray-300"}
                    `}>
                      {selectedSorts.includes(item.value) && (
                        <span className="text-white text-xs">✓</span>
                      )}
                    </div>

                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* ✅ PRODUCTS SCROLL ONLY */}
          <div className="flex-1 overflow-y-auto">

            {/* DESKTOP HEADER */}
            <div className="hidden md:flex justify-between mb-6">
              <h2 className="text-lg font-semibold capitalize">
                {category} Products
              </h2>

              <span className="text-sm text-gray-500">
                {filtered.length} items
              </span>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {filtered.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 shadow-soft text-center hover:shadow-xl transition"
                >
                  <div className="h-40 flex items-center justify-center">
                    <img
                      src={item.img}
                      className="max-h-full object-contain"
                    />
                  </div>

                  <h3 className="text-sm font-medium mt-2">
                    {item.name}
                  </h3>

                  <p className="text-primary font-semibold text-sm">
                    ₹{item.price}
                  </p>

                  <div className="text-yellow-500 text-xs">
                    {"★".repeat(Math.floor(item.rating))}
                  </div>

                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="mt-3 w-full bg-primary/10 text-primary py-2 rounded-full text-sm hover:bg-primary hover:text-white"
                  >
                    View Product
                  </button>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

      {/* 🔥 MOBILE FILTER MODAL */}
      {filterOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-5">

            <div className="flex justify-between mb-4">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setFilterOpen(false)}>✕</button>
            </div>

            {/* PRICE */}
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2">Price</h4>
              <input
                type="range"
                min="100"
                max="800"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full accent-orange-500"
              />
              <p className="text-sm text-primary mt-1">₹{price}</p>
            </div>

            {/* SORT */}
            <div>
              <h4 className="text-sm font-medium mb-2">Sort By</h4>

              {[
                { label: "Latest", value: "latest" },
                { label: "Low → High", value: "low" },
                { label: "High → Low", value: "high" },
                { label: "Top Rated", value: "rating" },
              ].map((item) => (
                <div
                  key={item.value}
                  onClick={() => toggleSort(item.value)}
                  className="flex items-center gap-3 mb-2 cursor-pointer"
                >
                  <div className={`
                    w-5 h-5 rounded border flex items-center justify-center
                    ${selectedSorts.includes(item.value)
                      ? "bg-primary border-primary"
                      : "border-gray-300"}
                  `}>
                    {selectedSorts.includes(item.value) && (
                      <span className="text-white text-xs">✓</span>
                    )}
                  </div>

                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

