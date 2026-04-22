import React from "react";
import { useState } from "react";
import { FaFlag, FaUser } from "react-icons/fa";

const AvailablePlayer = ({ players, setCoin }) => {
    console.log(players.price);
    
  const [isSelected, setIsSelected] = useState(false);
  const updateCoin = () => {
    setIsSelected(true);
    setCoin(5);
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        {players.map((player) => {
          // console.log(player);
          return (
            <div className="">
              <div className="card bg-base-100 shadow-sm">
                <figure>
                  <img
                    className="h-70 bg-blue-300 w-full"
                    src={player.image}
                    alt=""
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">
                    <FaUser />
                    {player.name}
                  </h2>
                  <div className="flex">
                    <p className="flex items-center gap-4">
                      <FaFlag />
                      {player.country}
                    </p>
                    <div className="badge badge-md bg-[#13131319]">
                      {player.position}
                    </div>
                  </div>
                  <div className="divider"></div>
                  <h1 className="font-bold">Rating:{player.rating}</h1>
                  <div className="flex justify-between">
                    <p className="font-bold">{player.handedness}-Hand-Bat</p>
                    <p className="text-end">{player.bowl}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <h1 className="font-bold">Price:{player.price}$</h1>
                    <button
                      onClick={updateCoin}
                      disabled={isSelected ? true : false}
                      className="btn"
                    >
                      {isSelected === true ? "Selected" : "Choose Player"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayer;
