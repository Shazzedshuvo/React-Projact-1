import HomeCard from "./HomeCard";
import HomeHero from "./HomeHero";
import BestProduct from "./BestProduct";
import { NavLink } from "react-router";

const Home = () => {
  return (
    <div>
      <div>
        <HomeHero></HomeHero>
      </div>
      <div>
        <div>
          <div>
            <div className=" w-2xl">
              <div className="flex gap-10 items-center bg-transparent">
                <NavLink
                  to="/"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Home
                </NavLink>
                <NavLink
                  to="/home"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Home
                </NavLink>

                <NavLink
                  to="/courses"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Courses
                </NavLink>

                <NavLink
                  to="/blog"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Blog
                </NavLink>

                <NavLink
                  to="/page"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Page
                </NavLink>

                <NavLink
                  to="/features"
                  className="relative text-gray-800 font-medium transition-all duration-300 hover:text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
                >
                  Features
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 border-b">
        {" "}
        <HomeCard></HomeCard>
      </div>
    </div>
  );
};

export default Home;
