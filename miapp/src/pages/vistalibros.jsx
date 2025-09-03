import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
import { Blog33 } from "../components/blog33";
import { Header36 } from "../components/header36";



export default function Page() {
  return (
    <div>
      <Navbar1 />
        <Header36/>
        <Blog33 
        heading = "SUGERENCIAS"/>
        <Header52 />
        <Footer4 />
        
    </div>
  );
}
