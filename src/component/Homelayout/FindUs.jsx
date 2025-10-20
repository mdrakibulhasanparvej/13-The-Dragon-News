import React from "react";
import { FaFacebook, FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const FindUs = () => {
  return (
    <div className="my-5">
      <h2 className="font-bold ">Find Us</h2>
      <div className="rounded-lg">
        <div className="join join-vertical w-full my-5">
          <button className="btn join-item bg-base-100 justify-start ">
            <FaFacebook size={20} />
            Facebook
          </button>
          <button className="btn join-item bg-base-100 justify-start ">
            <FaSquareXTwitter size={20} />
            Twitter
          </button>
          <button className="btn join-item bg-base-100 justify-start ">
            <FaInstagramSquare size={20} /> Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
