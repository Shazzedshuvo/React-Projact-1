import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaCertificate, FaBriefcase, FaStar } from "react-icons/fa";

const HomeHero = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="h-screen flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 py-16 bg-gradient-to-r from-blue-50 to-white">
      
      {/* Left Side */}
      <motion.div
        className="max-w-xl space-y-6"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={item} className="text-blue-600 font-semibold tracking-widest uppercase">
          Start to Success
        </motion.p>

        <motion.h1 variants={item} className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
          Access To <span className="text-blue-600 underline">5500+</span> Product <br />
          from <span className="text-blue-600 underline">480</span> Instructors & Institutions
        </motion.h1>

        <motion.p variants={item} className="text-gray-600">
          Take your learning organisation to the next level.
        </motion.p>

        {/* Search Bar */}
        <motion.div variants={item} className="flex items-center bg-white rounded-full shadow-md overflow-hidden w-full">
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="flex-grow px-5 py-3 outline-none text-gray-700"
          />
          <button className="bg-yellow-400 hover:bg-yellow-500 p-4 rounded-full text-white transition-all">
            🔍
          </button>
        </motion.div>

        {/* Feature Icons */}
        <motion.div variants={item} className="flex gap-8 mt-8 text-center">
          <div className="flex flex-col items-center">
            <FaBrain className="text-blue-600 text-3xl mb-2" />
            <p className="text-sm font-medium text-gray-700">Learn Essential Skills</p>
          </div>
          <div className="flex flex-col items-center">
            <FaCertificate className="text-blue-600 text-3xl mb-2" />
            <p className="text-sm font-medium text-gray-700">Earn Certificates</p>
          </div>
          <div className="flex flex-col items-center">
            <FaBriefcase className="text-blue-600 text-3xl mb-2" />
            <p className="text-sm font-medium text-gray-700">Get Ready for Career</p>
          </div>
          <div className="flex flex-col items-center">
            <FaStar className="text-blue-600 text-3xl mb-2" />
            <p className="text-sm font-medium text-gray-700">Master Different Areas</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Right Side Image */}
      <motion.div
        className="mt-10 lg:mt-0 lg:w-1/2 flex justify-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="1.png"
          alt="Learning Illustration"
          className="rounded-2xl shadow-lg w-full max-w-md object-cover"
        />
      </motion.div>

    </section>
  );
};

export default HomeHero;
