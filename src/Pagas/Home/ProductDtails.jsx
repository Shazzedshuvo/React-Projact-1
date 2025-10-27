import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { motion } from "framer-motion";

const ProductDetails = () => {
  const { idd } = useParams();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("/pr.json")
      .then((response) => response.json())
      .then((json) => setCourses(json));
  }, []);

  const courseData = courses.find((course) => course.id.toString() === idd);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      {courseData ? (
        <motion.div
          className="max-w-6xl mx-auto space-y-10"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
        >
          {/* Product Container */}
          <motion.div
            className="flex flex-col md:flex-row bg-white shadow-lg rounded-lg overflow-hidden"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            {/* Image */}
            <div className="md:w-1/2 h-96 overflow-hidden">
              <motion.img
                src={courseData.image || "https://edumall-4437.kxcdn.com/main/wp-content/themes/edumall/assets/images/logo/dark-logo.png"}
                alt={courseData.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Details */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-4">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                }}
              >
                <h1 className="text-3xl font-bold mb-4">{courseData.title}</h1>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Category:</span> {courseData.category}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Rating:</span> ⭐ {courseData.rating}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Best Selling:</span> {courseData.best_selling ? "Yes" : "No"}
                </p>
                <p className="text-gray-600 mt-4">{courseData.description}</p>
              </motion.div>

              {courseData.map && (
                <motion.div
                  className="text-sm text-gray-500"
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } },
                  }}
                >
                  <p>
                    <span className="font-medium">Location:</span> Latitude {courseData.map.latitude}, Longitude {courseData.map.longitude}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Reviews Section */}
          <motion.div
            className="bg-white p-6 rounded-lg shadow"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
            }}
          >
            <h2 className="text-2xl font-semibold mb-4">Product Reviews</h2>
            <div className="text-gray-600 italic">
              No reviews yet. Be the first to review!
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <div className="text-center py-20 text-gray-500 text-xl">
          Loading product details...
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
