import React from "react";
import { NavbarHome } from "../components/NavbarHome";
import MapCall from "../components/mapCall";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";


export default function Page() {
  return (
    <div>
      <NavbarHome />
      <MapCall/>
        <Header52 />
        <Footer4 />
        
    </div>
  );
}
