import React from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";
import { Need } from "../assets/img";

export default function Navbar() {
  return (
    <div
      className="
        fixed top-0 left-0
        w-[264px] h-screen
        overflow-y-auto
        rounded-[20px]
        border border-white/10
        backdrop-blur-[120px]
        bg-[linear-gradient(157deg,rgba(6,11,38,0.94)_0%,rgba(26,31,55,0)_100%)]
        p-5 flex flex-col
      "
    >
      <h2 className="text-white text-xl font-bold mb-10">Vision UI</h2>
      <nav className="flex flex-col gap-2">
        {navItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "text-blue-500 bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
            {item.label === "Sign Up" && (
              <div className="flex justify-center mt-6">
                <img
                  src={Need}
                  alt="Need"
                  className="rounded-lg w-[180px] h-auto"
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
}
