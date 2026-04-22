import React, { use, useState } from "react";
import AvailablePlayer from "../availablePlayers/AvailablePlayer";
import SelectedPlayers from "../selected/SelectedPlayers";

const PlayerData = ({ playerPromise,setCoin }) => {
  // console.log(playerPromise);
  const players = use(playerPromise);
  const [Selected, setSelected] = useState("available");
  console.log(Selected);

  return (
    <div className="w-11/12 mx-auto">
      <div className=" md:flex justify-between mt-8">
        <div className="">
          {Selected === "available" ? (
            <h1 className="text-3xl font-bold"> Available Players</h1>
          ) : (
            <h1 className="text-3xl font-bold">Selected Player (4/6)</h1>
          )}
        </div>
        <div className="space-x-3">
          <button
            onClick={() => setSelected("available")}
            className={`btn ${Selected === "available" ? "bg-yellow-300" : "bg-white"}`}
          >
            Available
          </button>
          <button
            onClick={() => setSelected("selected")}
            className={`btn ${Selected === "selected" ? "bg-yellow-300" : "bg-white"}`}
          >
            Selected (0)
          </button>
        </div>
      </div>
      {Selected === "available" ? (
        <AvailablePlayer players={players} setCoin={setCoin}></AvailablePlayer>
      ) : (
        <SelectedPlayers></SelectedPlayers>
      )}
    </div>
  );
};

export default PlayerData;
