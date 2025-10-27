import React, { useEffect, useState } from "react";
import SingalCard from "./SingalCard";

const HomeCard = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("pr.json")
      .then((response) => response.json())
      .then((json) => setCourses(json));
    
  }, []);

  return (
    <div>
      <div className="flex justify-center mx-auto cotainer px-12  flex-wrap gap-[6px]">
        {courses.map(course=> <SingalCard course={course}></SingalCard>)
        }
         </div>
    </div>
  );
};

export default HomeCard;
