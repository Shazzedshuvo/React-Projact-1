import React from "react";
import { Link } from "react-router";

const SingalCard = ({ course }) => {
  return (
    <div>
      <div>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
           <div className="w-[300px]">
             <img
              src={course.image}
            />
           </div>
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {course.title}
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p> {course.description}</p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">{course.rating}</div>
              <div className="badge badge-outline">{course.category}</div>
              <button>
                <Link to={`/home/${course.id}`}>vew details</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingalCard;
