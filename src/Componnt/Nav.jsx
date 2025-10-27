import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const Nav = () => {
  return (
    <div className="w-full">
      {/* 🔹 Top Navbar */}
      <div className="bg-[#031F42] text-white text-sm">
        <div className="container mx-auto flex justify-between items-center h-12 px-4">
          {/* Left Info */}
          <div className="flex items-center gap-4">
            <span>(+88) 1990 6886</span>
            <span>|</span>
            <span>agency@thememove.com</span>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-8">
            {/* Login/Register */}
            <NavLink
              to="/login"
              className="relative text-white font-medium transition-all duration-300 hover:text-blue-400 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Login
            </NavLink>
            <NavLink
              to="/register"
              className="relative text-white font-medium transition-all duration-300 hover:text-blue-400 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Register
            </NavLink>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-lg">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-500 transition-all duration-300 hover:scale-110"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-400 transition-all duration-300 hover:scale-110"
              >
                <FaTwitter />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-red-500 transition-all duration-300 hover:scale-110"
              >
                <FaYoutube />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 transition-all duration-300 hover:scale-110"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Bottom Navbar */}
      <div className="shadow bg-white">
        <div className="flex justify-between items-center p-5 container mx-auto">
          {/* Logo */}
          <div className="w-40">
            <img
              src="https://edumall-4437.kxcdn.com/main/wp-content/themes/edumall/assets/images/logo/dark-logo.png"
              alt="Logo"
            />
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3">
            <div className="relative text-gray-800 font-medium hover:text-blue-600 transition-all duration-300">
              Category
            </div>
            <div className="flex">
              <input
                type="text"
                placeholder="Search..."
                className="px-4 py-2 border border-blue-600 rounded-l outline-none"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700 transition duration-300">
                Search
              </button>
            </div>
          </div>

          {/* Menu Links */}
          <div className="flex gap-8">
            {["Home", "Courses", "Blog", "Page", "Features"].map(
              (item, idx) => (
                <NavLink
                  key={idx}
                  to={`/${item.toLowerCase()}`}
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </NavLink>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;
