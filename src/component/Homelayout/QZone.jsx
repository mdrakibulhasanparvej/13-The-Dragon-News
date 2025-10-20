import React from "react";
import swimming from "../../assets/swimming.png";
import classs from "../../assets/class.png";
import playground from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 my-5 ">
      <h2 className="font-bold p-2">QZone</h2>
      <div className="p-5">
        <img src={classs} alt="class_image" />
        <img src={swimming} alt="swimming_image" />
        <img src={playground} alt="playground_image" />
      </div>
    </div>
  );
};

export default QZone;
