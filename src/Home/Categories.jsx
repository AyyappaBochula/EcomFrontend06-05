import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { name: "Veg Pickles", img: "/categories/veg.png", path: "/category/veg" },
    { name: "Non-Veg Pickles", img: "/categories/nonveg.png", path: "/category/nonveg" },
    { name: "Podis", img: "/categories/podis.png", path: "/category/podis" },
    { name: "Sweets", img: "/categories/sweets.png", path: "/category/sweets" },
    { name: "Snacks", img: "/categories/snacks.png", path: "/category/snacks" },
    { name: "Vadiyalu", img: "/categories/pappad.png", path: "/category/vadiyalu" },
    { name: "Combos", img: "/categories/combos.png", path: "/category/combos" },
  ];

  return (
    <section className="bg-cream py-12">

      <div className="max-w-6xl mx-auto px-4">

        {/* HEADER */}
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-xl md:text-3xl font-semibold text-gray-900">
            Shop by Categories
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Explore our homemade collections
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 md:grid-cols-7 md:gap-y-12">

          {categories.map((cat, i) => (
            <div
              key={i}
              onClick={() => navigate(cat.path)}
              className={`
                flex flex-col items-center gap-3 cursor-pointer group
                transition-all duration-300

                ${i === 6 ? "col-span-3 flex justify-center md:col-span-1" : ""}
              `}
            >

              {/* ✅ RESPONSIVE CIRCLE */}
              <div
                className="
                  w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32
                  rounded-full
                  border-2 border-orange-400
                  bg-white
                  flex items-center justify-center

                  shadow-sm
                  transition-all duration-300

                  group-hover:-translate-y-2
                  group-hover:border-orange-500
                  group-hover:shadow-xl
                "
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="
                    w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20
                    object-contain
                    transition-transform duration-300
                    group-hover:scale-105
                  "
                />
              </div>

              {/* TEXT */}
              <p
                className="
                  text-sm sm:text-base md:text-lg
                  font-medium
                  text-gray-800
                  text-center
                  transition-all duration-300

                  group-hover:text-orange-500
                  group-hover:-translate-y-1
                "
              >
                {cat.name}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}