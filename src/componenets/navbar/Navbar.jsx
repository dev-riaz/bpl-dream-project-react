import React from "react";
import dollarImg from "../../assets/dollar 1.png";
import logoImg from "../../assets/logo.png";

const Navbar = ({coin}) => {
  return (
    <nav className="navbar bg-white shadow-sm">
      <div className="w-11/12 mx-auto flex justify-between">
        <div><img className="w-[60%]" src={logoImg} alt="" /></div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Fixture</a>
            </li>
            <li>
              <a>Teams</a>
            </li>
            <li>
              <a>Schedules</a>
            </li>
          </ul>
          <button className="btn">{coin}<img src={dollarImg} alt="" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
