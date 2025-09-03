import React from "react";
import { Navbar1 } from "../components/Navbar1";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
import { Team1 } from "../components/Team1";
import { MiniCard } from "../components/MiniCard";

export default function Page() {
  return (
    <div>
      <Navbar1 />
      
      {/* Header64 integrado directamente */}
      <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
        <div className="container max-w-lg text-center">
          <h1 className="font-oswald mb-5 text-6xl font-bold md:mb-6 md:text-9xl lg:text-10xl text-text-primary">
            ¿QUIENES SOMOS?
          </h1>
          <p className="font-montserrat text-text font-medium md:text-md">
            Discover our mission, history, and the passionate team behind our organization.
          </p>
        </div>
      </section>

      {/* MISIÓN - layout left (título izquierda, descripción derecha) */}
      <MiniCard 
        title="NUESTRA MISIÓN"
        description="Ser una red agente de cambioactualizada, proactiva y comprometida, que contribuya al desarrollo tecnológicode México, generando talento e impulsando el desarrollo de tecnologíasemergentes con enfoque en la solución de problemas sociales y económicos"
        layout="left"
      />

      {/* VISIÓN - layout right (descripción izquierda, título derecha) */}
      <MiniCard 
        title="NUESTRA VISIÓN"
        description="Ser una red agente de cambioactualizada, proactiva y comprometida, que contribuya al desarrollo tecnológicode México, generando talento e impulsando el desarrollo de tecnologíasemergentes con enfoque en la solución de problemas sociales y económicos"
        layout="right"
      />

    

      {/* VALORES - layout left (título izquierda, descripción derecha) */}
      <MiniCard 
        title="NUESTROS VALORES"
        description="Ser una red agente de cambioactualizada, proactiva y comprometida, que contribuya al desarrollo tecnológicode México, generando talento e impulsando el desarrollo de tecnologíasemergentes con enfoque en la solución de problemas sociales y económicos"
        layout="left"
      />
       <MiniCard 
        title="NUESTROS VALORES"
        description="Ser una red agente de cambioactualizada, proactiva y comprometida, que contribuya al desarrollo tecnológicode México, generando talento e impulsando el desarrollo de tecnologíasemergentes con enfoque en la solución de problemas sociales y económicos"
        layout="right"
      />
      
     
      {/* Gallery8 - NUESTRA HISTORIA */}
      <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
        <div className="container">
          <div className="mb-12 text-center md:mb-18 lg:mb-20">
            <h2 className="font-oswald mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl text-text-primary">
              NUESTRA HISTORIA
            </h2>
            <p className="font-montserrat text-text font-medium md:text-md">
              Explore our journey through captivating visuals.
            </p>
          </div>
          <div className="gap-x-8 md:columns-2">
            <a href="#" className="mb-8 inline-block w-full">
              <div className="relative inline-block w-full pt-[100%]">
                <img 
                  src="/assets/img1.jpg" 
                  alt="Relume placeholder image 1" 
                  className="absolute inset-0 size-full rounded-lg object-cover" 
                />
              </div>
            </a>
            <a href="#" className="mb-8 inline-block w-full">
              <div className="relative inline-block w-full pt-[66.66%]">
                <img 
                  src="/assets/img2.jpg" 
                  alt="Relume placeholder image 2" 
                  className="absolute inset-0 size-full rounded-lg object-cover" 
                />
              </div>
            </a>
            <a href="#" className="mb-8 inline-block w-full">
              <div className="relative inline-block w-full pt-[66.66%]">
                <img 
                  src="/assets/img3.jpg" 
                  alt="Relume placeholder image 3" 
                  className="absolute inset-0 size-full rounded-lg object-cover" 
                />
              </div>
            </a>
            <a href="#" className="mb-8 inline-block w-full">
              <div className="relative inline-block w-full pt-[100%]">
                <img 
                  src="/assets/galeria1.jpg" 
                  alt="Relume placeholder image 4" 
                  className="absolute inset-0 size-full rounded-lg object-cover" 
                />
              </div>
            </a>
          </div>
        </div>
      </section>
      
      <Team1 
        heading="NUESTRO EQUIPO"
        description="descripcion que sea que se ponga aqui"
      />
      
      <Header52 />
      <Footer4 />
    </div>
  );
}