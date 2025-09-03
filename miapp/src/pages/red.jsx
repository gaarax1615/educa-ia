import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
import { Team1 } from "../components/Team1";


export default function Page() {
  return (
    <div>
      <Navbar1 />
      <Team1 
      heading="LA RED"
      description="Breve descripcion jeje"/>
      
      <Header52 />
      <Footer4 />
      
    </div>
  );
}
