import React, { useEffect, useState } from "react";

const ProductComponent = () => {
  const [products, setProducts] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState("All");

  useEffect(() => {
    fetch("/pr.json")
      .then((response) => response.json())
      .then((json) => setProducts(json))
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  // Extract unique categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products based on selected category
  const filteredProducts =
    filteredCategory === "All"
      ? products
      : products.filter((p) => p.category === filteredCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🌟 Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">
            🛍️ Product Store
          </h1>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-3 mt-4 md:mt-0 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilteredCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition 
                ${
                  filteredCategory === category
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-indigo-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 🛒 Product Grid */}
      <section className="py-12">
        <h2 className="text-center text-3xl font-bold text-indigo-600 mb-10">
          {filteredCategory === "All"
            ? "All Products"
            : `${filteredCategory} Products`}
        </h2>

        <div className="flex justify-center mx-auto container px-8 flex-wrap gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white w-64 rounded-lg shadow-md hover:shadow-lg transition p-4 text-center border border-gray-100"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                <p className="text-yellow-500 mt-1">⭐ {product.rating}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center text-lg">
              No products found in this category.
            </p>
          )}
        </div>
      </section>

      {/* 🌈 Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        <p>© {new Date().getFullYear()} Product Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ProductComponent;
