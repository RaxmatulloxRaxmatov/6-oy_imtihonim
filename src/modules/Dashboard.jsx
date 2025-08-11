import React from "react";
import Navbar from "../components/Navbar";
import { Header } from "../components";

export default function Dashboard() {
  return (
    <div className="dash-bg">
      <Navbar />
      <div className="flex flex-col ">
        <Header children1={"Dashboard"} children2={"Dashboard"}/>
        <main className="ml-60 p-10 text-white dashboard"></main>
      </div>
    </div>
  );
}
