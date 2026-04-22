import React from "react";
import bgImg from "../../assets/bg-shadow.png"
import bgLogo from "../../assets/banner-main.png"

const Hero = () => {
  return (
    <div style={{backgroundImage:`url(${bgImg})`}} className="bg-cover bg-center bg-black w-11/12 mx-auto mt-4 rounded-2xl">
      <div className="">
        <div className="hero-content text-center">
          <div className="flex flex-col justify-center items-center py-8 gap-4">
            <img src={bgLogo} alt="" />
            <h1 className="text-4xl font-bold text-white">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className="text-white/70 font-medium">
            Beyond Boundaries Beyond Limits
            </p>
            <button className="btn bg-amber-300 rounded-2xl font-bold">Claim Free Credit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
