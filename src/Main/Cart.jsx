import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const weights = [100, 250, 500, 1000, 2000, 5000];

  // LOAD
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  // SAVE
  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // QTY
  const increaseQty = (i) => {
    const updated = [...cart];
    updated[i].qty += 1;
    updateCart(updated);
  };

  const decreaseQty = (i) => {
    const updated = [...cart];
    if (updated[i].qty > 1) {
      updated[i].qty -= 1;
      updateCart(updated);
    }
  };

  // DELETE
  const removeItem = (i) => {
    const updated = cart.filter((_, index) => index !== i);
    updateCart(updated);
  };

  // CHANGE WEIGHT
  const changeWeight = (i, w) => {
    const updated = [...cart];
    updated[i].weight = w;
    updateCart(updated);
  };

  // TOTAL
  const total = cart.reduce((acc, item) => {
    const price = (item.price / 1000) * item.weight;
    return acc + price * item.qty;
  }, 0);

  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);

  // EMPTY UI
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-center px-4">

        <div className="bg-white p-10 rounded-3xl shadow-soft max-w-sm w-full">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Your cart is empty 🛒
          </h2>

          <p className="text-gray-500 text-sm mb-6">
            Looks like you haven’t added anything yet.
          </p>

          <button
            onClick={() => navigate("/")}
            className="w-full bg-primary text-white py-3 rounded-full font-medium hover:scale-105 transition"
          >
            Buy Now
          </button>
        </div>

      </div>
    );
  }

  return (
    <section className="bg-cream min-h-screen py-10">

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-8">

        {/* 🛒 LEFT - PRODUCTS */}
        <div className="lg:col-span-2 space-y-6">

          {cart.map((item, i) => {
            const itemPrice = (item.price / 1000) * item.weight;

            return (
              <div
                key={i}
                className="bg-white rounded-3xl shadow-soft p-6 flex gap-5 items-center min-h-[150px]"
              >

                {/* IMAGE */}
                <div className="bg-cream rounded-2xl p-4">
                  <img
                    src={item.img}
                    className="w-24 h-24 object-contain"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1">

                  <h3 className="font-semibold text-gray-800 text-lg">
                    {item.name}
                  </h3>

                  {/* WEIGHTS */}
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {weights.map((w) => (
                      <button
                        key={w}
                        onClick={() => changeWeight(i, w)}
                        className={`
                          px-3 py-1 text-xs rounded-full border
                          ${item.weight === w
                            ? "bg-primary text-white border-primary"
                            : "bg-white border-gray-300"}
                        `}
                      >
                        {w >= 1000 ? `${w / 1000}kg` : `${w}g`}
                      </button>
                    ))}
                  </div>

                  {/* PRICE */}
                  <p className="text-primary font-bold mt-3 text-lg">
                    ₹{itemPrice.toFixed(0)}
                  </p>

                </div>

                {/* QTY + DELETE */}
                <div className="flex flex-col items-center gap-3">

                  {/* QTY */}
                  <div className="flex items-center bg-cream rounded-full px-3 py-1 shadow-inner">

                    <button onClick={() => decreaseQty(i)}>
                      <Minus size={16} />
                    </button>

                    <span className="px-3 font-medium">
                      {item.qty}
                    </span>

                    <button onClick={() => increaseQty(i)}>
                      <Plus size={16} />
                    </button>

                  </div>

                  {/* DELETE */}
                  <button
                    onClick={() => removeItem(i)}
                    className="text-gray-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>
            );
          })}

        </div>

        {/* 📦 RIGHT SIDE */}
        <div className="space-y-6">

          {/* SUMMARY */}
          <div className="bg-white rounded-3xl shadow-soft p-6">

            <h3 className="font-semibold text-lg mb-4">
              Order Summary
            </h3>

            <div className="flex justify-between text-sm mb-2">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between text-sm mb-2">
              <span>Total Quantity</span>
              <span>{totalQty}</span>
            </div>

            <div className="flex justify-between text-lg font-bold text-primary mt-4">
              <span>Total</span>
              <span>₹{total.toFixed(0)}</span>
            </div>

          </div>

          {/* DELIVERY FORM */}
          <div className="bg-white rounded-3xl shadow-soft p-6">

            <h3 className="font-semibold text-lg mb-4">
              Delivery Details
            </h3>

            <div className="space-y-4">

              <input placeholder="Full Name"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Mobile Number"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Email (Optional)"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Street Address"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Village / City"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Mandal"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="District"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="State"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

              <input placeholder="Pincode"
                className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:border-primary" />

            </div>

            <button className="w-full mt-6 bg-primary text-white py-3 rounded-full font-semibold hover:scale-105 transition">
              Place Order
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}