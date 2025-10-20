import { format } from "date-fns";
import React from "react";
import { FaBookmark, FaEye, FaShareAlt, FaStar } from "react-icons/fa";
import { Link, Outlet, useLoaderData, useParams } from "react-router-dom";

const renderStars = (count) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FaStar
        key={i}
        className={i <= count ? "text-orange-400" : "text-gray-300"}
        aria-hidden="true"
      />
    );
  }
  return stars;
};

const NewsDetailsCard = () => {
  const newsData = useLoaderData();
  const { id } = useParams();

  const findData = newsData.find((newsid) => newsid.id == id);
  // console.log(findData);
  const {
    category_id,
    title,
    thumbnail_url,
    author,
    rating,
    total_view,
    details,
  } = findData;
  // console.log(findData);
  return (
    <div className="bg-white rounded-md shadow-sm w-full mx-auto mb-4">
      <div className="text-sm p-4 text-gray-500 flex justify-between items-center gap-2">
        <div className="flex gap-5">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex flex-col space-y-1">
            <p className="font-bold">{author?.name}</p>
            <p>
              <span>
                {format(new Date(author?.published_date), "MMMM d, yyyy")}
              </span>
            </p>
          </div>
        </div>
        <div className="flex gap-2 ">
          <FaBookmark size={20} />
          <FaShareAlt size={20} />
        </div>
      </div>
      <div className="px-4">
        <h2 className="text-lg font-bold mb-4">{title}</h2>
        {/* Image */}
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full  rounded-xl object-cover mb-4"
        />

        {/* Content */}
        <div className="space-y-2 mb-4">
          <div className="space-y-2 border-b-2 border-base-300">
            {/* Details Preview */}
            <p className="text-sm text-accent py-5">{details}</p>
          </div>

          {/* Footer: Rating + Views */}
          <div className="flex justify-between items-center pb-5 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <span className="flex items-center gap-1">
                {renderStars(rating.number)}
                <span>{rating.number}</span>
              </span>
            </div>
            <div className="flex items-center gap-1">
              <FaEye className="text-blue-500" />
              <span>{total_view}</span>
            </div>
          </div>
          <div className="pb-5 flex justify-center ">
            <Link
              className="btn bg-secondary text-base text-white"
              to={`/category/${category_id}`}
            >
              Go Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
