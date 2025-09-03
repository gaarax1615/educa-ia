import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52"; // ← Cambié "Components" por "components"
import { Footer4 } from "../components/Footer4";
import { Blog33 } from "../components/blog33";
import { EventoVist } from "../components/eventovist"; // ← Correcto

export default function Page() {
  return (
    <div>
      <Navbar1 />
      <EventoVist 
      faqHeading="MAS INFORMACIÓN"/>
      <Blog33 heading="SUGERENCIAS"/>
      <Header52 />
      <Footer4 />
    </div>
  );
}