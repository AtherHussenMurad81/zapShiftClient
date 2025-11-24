import React from "react";
import Banner from "./Shared/Banner";
import Brands from "./Shared/Brands/Brands";
import Reviews from "./Shared/Reviews/Reviews";
const reviewPromise = fetch("/reviews.json").then((res) => res.json());
const Home = () => {
  return (
    <div>
      <Banner />
      <Brands></Brands>
      <Reviews reviewPromise={reviewPromise}></Reviews>
    </div>
  );
};

export default Home;
