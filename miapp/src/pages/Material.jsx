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
          slide1="Mi primer blog"
  categoriaslide1="evento"
  slide2="Tutorial JavaScript"
  categoriaslide2="video"
  slide3="Libro de programación"
  categoriaslide3="libro"/>
        <Blog1
        heading="MATERIAL"/>
        <Header52 />
        <Footer4 />
    </div>
  );
}
