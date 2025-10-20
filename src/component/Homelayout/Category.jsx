import React, { use } from "react";
import { NavLink } from "react-router-dom";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Category = () => {
  const categries = use(categoryPromise);

  return (
    <div>
      <h2 className="font-bold mb-5">All Categroy({categries.length})</h2>
      <div className="flex flex-col">
        {categries.map((category) => (
          <NavLink
            to={`/category/${category.id}`}
            key={category.id}
            className={
              "btn font-semibold text-accent bg-base-100 hover:bg-base-200 border-0"
            }
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Category;
