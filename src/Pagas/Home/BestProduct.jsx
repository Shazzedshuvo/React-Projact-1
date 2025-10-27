import React, { useEffect, useState } from 'react';

const BestProduct = () => {

  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/pr.json")
      .then((response) => response.json())
      .then((json) => setCourses(json));
  }, []);

  // Filter Logic
  const filteredCourses = courses.filter((item) => {
    if (filter === "best") return item.best_selling === true;
    if (filter === "low") return item.rating < 4.3;
    if (filter === "hot") return item.rating >= 4.6;
    return item;
  });

  return (
    <div className='mt-6'>
        <div className="w-full">
      {/* Filter Navbar */}
      <div className="flex justify-center gap-4 py-4 bg-blue-50 rounded-md shadow-sm mb-6">
        <button
          onClick={() => setFilter("best")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            filter === "best"
              ? "bg-blue-600 text-white"
              : "bg-white text-blue-600 border border-blue-400"
          }`}
        >
          Our Best Sell
        </button>
        <button
          onClick={() => setFilter("low")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            filter === "low"
              ? "bg-blue-600 text-white"
              : "bg-white text-blue-600 border border-blue-400"
          }`}
        >
          Low Price
        </button>
        <button
          onClick={() => setFilter("hot")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            filter === "hot"
              ? "bg-blue-600 text-white"
              : "bg-white text-blue-600 border border-blue-400"
          }`}
        >
          Hot Product
        </button>
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "bg-white text-blue-600 border border-blue-400"
          }`}
        >
          All
        </button>
      </div>

      {/* Product Cards */}
      <div className="flex justify-center mx-auto container px-6 flex-wrap gap-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <SingalCard key={course.id} course={course} />
          ))
        ) : (
          <p className="text-gray-600 text-center w-full">
            No products found for this category.
          </p>
        )}
      </div>
    </div>
    </div>
  );
};


export default BestProduct;