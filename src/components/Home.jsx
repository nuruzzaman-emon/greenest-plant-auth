import React, { use } from "react";
import Hero from "./Hero";
import { useLoaderData } from "react-router";
import PlantTips from "./PlantTps/PlantTips";
import Plants from "./Plants/Plants";
import Experts from "./Experts/Experts";
import { AuthContext } from "../Provider/AuthContext";

const Home = () => {
  const { user } = use(AuthContext);
  const allData = useLoaderData();
  const cardPlants = allData.slice(0, 8);
  const plantTips = allData.slice(12, 15);
  const experts = allData.slice(15, 20);
  console.log(allData, cardPlants,plantTips, experts);
  return (
    <div className="w-11/12 mx-auto">
      {user && <p>{user.email}</p>}
      <Hero></Hero>
      <Plants cardPlants={cardPlants}></Plants>
      <PlantTips plantTips={plantTips}></PlantTips>
      <Experts experts={experts}></Experts>
    </div>
  );
};

export default Home;
