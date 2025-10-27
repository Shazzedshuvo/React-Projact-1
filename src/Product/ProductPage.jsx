import React from "react";

const ProductPage = ({ course }) => {
  return (
    <div className="bg-white w-64 rounded-lg shadow-md hover:shadow-lg transition p-4 text-center border border-gray-100">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
      <p className="text-sm text-gray-500">{course.category}</p>
      <p className="text-yellow-500 mt-1">⭐ {course.rating}</p>
    </div>
  );
};

export default ProductPage;
