import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
import { Header5 } from "../components/Header5";
import { Blog1 } from "../components/blog1";

export default function Page() {
  return (
    <div>
      <Navbar1 />
        <Header5 
        slide1="Progamacion para novatos:React"
        slide2="Progamacion para novatos:Backend" 
        slide3="Progamacion para novatos:React"
        descripcionslide1="Descripción 1"
        descripcionslide2="Descripción 2"
        descripcionslide3="Descripción 3"/>
        <Blog1
        heading="COMUNICACIÓN"/>
        <Header52 />
        <Footer4 />
    </div>
  );
}
