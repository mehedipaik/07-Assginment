import React from 'react';
import img from '../../Images/Banner-min.jpg';
const Hero = () => {
    return (
        <div>
          <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      `url(${img})`,
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content">
    <div className="max-w-md mb-5">
      <h1 className="text-start text-5xl font-bold">Bid on Unique Items from Around the World</h1>
      <p className="mb-5 text-gray-300">
        Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
      </p>
      <button className="btn btn-primary bg-white text-black rounded-3xl">Explore Auctions</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Hero;