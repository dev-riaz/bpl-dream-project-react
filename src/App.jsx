import { Suspense, useState } from "react";
import "./App.css";
import Hero from "./componenets/homepage/hero";
import Navbar from "./componenets/navbar/Navbar";
import PlayerData from "./componenets/player/PlayerData";

const fetchPlayer = async () => {
  const res = await fetch("/playerData.json");
  return res.json();
};

function App() {
  const playerPromise = fetchPlayer();
  const [coin, setCoin] = useState("50000");
  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Hero></Hero>
      <Suspense
        fallback={<span className="loading loading-dots loading-lg"></span>}
      >
        <PlayerData playerPromise={playerPromise} setCoin={setCoin}></PlayerData>
      </Suspense>
    </>
  );
}

export default App;
