
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ProductDetail() {
  const { pid } = useParams();
  const navigate = useNavigate();

  const baseProducts = [
    { id: 1, name: "Mango Pickle", price: 299, rating: 4.5, img: "/products/mango.png" },
    { id: 2, name: "Chicken Pickle", price: 599, rating: 4.7, img: "/products/chicken.png" },
    { id: 3, name: "Prawn Pickle", price: 799, rating: 4.8, img: "/products/prawn.png" },
    { id: 4, name: "Garlic Pickle", price: 399, rating: 4.3, img: "/products/garlic.png" },
    { id: 5, name: "Gongura Pickle", price: 349, rating: 4.4, img: "/products/gongura.png" },
  ];

  const products = [...baseProducts, ...baseProducts, ...baseProducts];
  const product = products.find((p) => p.id === Number(pid)) || products[0];

  const [qty, setQty] = useState(1);
  const [weight, setWeight] = useState(500);

  const weights = [100, 250, 500, 1000, 2000, 5000];

  // ✅ PRICE ONLY BASED ON WEIGHT
  const price = ((product.price / 1000) * weight).toFixed(0);
const handleAddToCart = () => {
  const cartItem = {
    ...product,
    weight,
    qty,
    finalPrice: price,
  };

  // 🔥 GET EXISTING CART
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

  // 🔥 CHECK IF SAME PRODUCT + SAME WEIGHT
  const index = existingCart.findIndex(
    (item) => item.id === product.id && item.weight === weight
  );

  if (index !== -1) {
    // ✅ UPDATE QTY
    existingCart[index].qty += qty;
  } else {
    // ✅ ADD NEW ITEM
    existingCart.push(cartItem);
  }

  // 🔥 SAVE BACK
  localStorage.setItem("cart", JSON.stringify(existingCart));

  navigate("/cart");
};
  return (
    <section className="bg-cream py-10">

      <div className="max-w-6xl mx-auto px-4">

        <div className="grid md:grid-cols-2 gap-10">

          {/* IMAGE */}
          <div className="bg-white rounded-3xl shadow-soft p-6 flex items-center justify-center">
            <img src={product.img} className="max-h-[350px] object-contain" />
          </div>

          {/* 🔥 RIGHT SIDE (IMPROVED UI) */}
          <div className="bg-white rounded-3xl shadow-soft p-6">

            {/* TITLE */}
            <h1 className="text-2xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* RATING */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-500 text-sm">
                {"★".repeat(Math.floor(product.rating))}
              </span>
              <span className="text-gray-500 text-sm">
                ({product.rating})
              </span>
            </div>

            {/* PRICE */}
            <div className="mt-4">
              <p className="text-3xl font-bold text-primary">
                ₹{price}
              </p>
              <p className="text-xs text-gray-500">
                (₹{product.price}/KG)
              </p>
            </div>

            {/* DESCRIPTION */}
            <p className="text-sm text-gray-600 mt-4 leading-relaxed border-t pt-4">
              Authentic homemade {product.name.toLowerCase()} with rich traditional taste.
              Made with premium ingredients and no preservatives.
            </p>

            {/* WEIGHT */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-2">Select Weight</h3>

              <div className="flex flex-wrap gap-2">
                {weights.map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeight(w)}
                    className={`
                      px-3 py-1.5 rounded-full text-xs border transition
                      ${weight === w
                        ? "bg-primary text-white border-primary"
                        : "bg-white border-gray-300 hover:border-primary"}
                    `}
                  >
                    {w >= 1000 ? `${w / 1000}kg` : `${w}g`}
                  </button>
                ))}
              </div>
            </div>

            {/* QTY */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-2">Quantity</h3>

              <div className="flex items-center gap-3">

                <button
                  onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                  className="w-9 h-9 rounded-full border hover:bg-orange-50"
                >
                  -
                </button>

                <span className="font-semibold text-lg">{qty}</span>

                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-9 h-9 rounded-full border hover:bg-orange-50"
                >
                  +
                </button>

              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3 mt-8">

              <button
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
              >
                Buy Now
              </button>

              <button
                onClick={handleAddToCart}
                className="flex-1 border border-primary text-primary py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </div>
        
        {/* 🔥 SIMILAR PRODUCTS */}
        <div className="mt-14">

          <h2 className="text-lg font-semibold mb-5">
            Similar Products
          </h2>

          <div className="flex gap-5 overflow-x-auto pb-3">

            {products.slice(0, 10).map((item, i) => (
              <div
                key={i}
                onClick={() => navigate(`/product/${item.id}`)}
                className="
                  min-w-[180px]
                  bg-white rounded-2xl p-4 text-center
                  shadow-soft cursor-pointer
                  hover:-translate-y-1 hover:shadow-xl transition
                "
              >

                <div className="h-32 flex items-center justify-center">
                  <img
                    src={item.img}
                    className="max-h-full object-contain"
                  />
                </div>

                <h3 className="text-xs mt-2 font-medium">
                  {item.name}
                </h3>

                <p className="text-primary text-sm font-semibold">
                  ₹{item.price}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}