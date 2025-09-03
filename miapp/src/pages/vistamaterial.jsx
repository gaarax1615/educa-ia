import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
import { Blog33 } from "../components/blog33";
import { Header13 } from "../components/header13";


export default function Page() {
  return (
    <div>
      <Navbar1 />
        <Header13 
        heading = "TITULO DEL VIDEO"/>
        <Blog33 
        heading = "SUGERENCIAS"/>
        <Header52 />
        <Footer4 />
        
    </div>
  );
}
