import React from "react";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import RightAside from "../component/Homelayout/RightAside";
import NewsDetailsCard from "../component/NewsDetailsCard";

const NewsDetails = () => {
  
  return (
    <div className="">
      <Header></Header>
      <main className="w-11/12 mx-auto py-5 grid grid-cols-12 gap-5">
        <section className="col-span-9">
          <h2 className="font-bold mb-5">News Details</h2>
          <NewsDetailsCard></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
