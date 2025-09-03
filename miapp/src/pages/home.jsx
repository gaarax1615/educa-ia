"use client";
import React, { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@relume_io/relume-ui";
import clsx from "clsx";
import { Navbar1 } from "../components/Navbar1";
import { Blog65 } from "../components/blog65";
import { Header52 } from "../Components/Header52";
import { Footer4 } from "../components/Footer4";
// Importar el componente simple del mapa
import SimpleMap from "../components/simplemap";

export default function Page() {
  // Estados para la galería (sin tipos)
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  // Tus imágenes de la galería
  const images = [
    {
      src: "/assets/galeria1.jpg",
      alt: "Imagen 1 de mi galería",
    },
    {
      src: "/assets/galeria2.jpg", 
      alt: "Imagen 2 de mi galería",
    },
    {
      src: "/assets/galeria3.jpg",
      alt: "Imagen 3 de mi galería", 
    },
  ];

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div>
      {/* Navbar reutilizable */}
      <Navbar1 />
      
      {/* header69*/}
      <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28 h-[50vh] overflow-hidden">
        <div className="container relative z-10 flex items-center justify-center h-full">
          {/* Logo responsive que mantiene su proporción */}
          <img 
            src="/assets/logowhite.png" 
            className="max-w-[80vw] max-h-[30vh] w-auto h-auto object-contain" 
            alt="Logo educa_IA" 
          />
        </div>
        
        {/* Fondo animado */}
        <div className="absolute inset-0 z-0 bg-black">
          {/* Esferas blur animadas */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-background-secondary rounded-full blur-xl opacity-60 animate-float-1"></div>
          <div className="absolute top-3/4 right-1/3 w-24 h-24 bg-background-secondary rounded-full blur-lg opacity-50 animate-float-2"></div>
          <div className="absolute bottom-1/3 left-1/2 w-40 h-40 bg-background-secondary rounded-full blur-2xl opacity-40 animate-float-3"></div>
          <div className="absolute top-1/2 right-1/4 w-28 h-28 bg-background-secondary rounded-full blur-xl opacity-55 animate-float-4"></div>
          <div className="absolute bottom-1/4 left-1/6 w-36 h-36 bg-background-secondary rounded-full blur-2xl opacity-45 animate-float-5"></div>
          
          {/* Overlay adicional para mejor contraste */}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      </section>

      <style jsx>{`
        @keyframes float-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -30px) scale(1.1);
          }
          50% {
            transform: translate(-15px, -20px) scale(0.9);
          }
          75% {
            transform: translate(25px, 10px) scale(1.05);
          }
        }

        @keyframes float-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-25px, 20px) scale(1.2);
          }
          66% {
            transform: translate(30px, -15px) scale(0.8);
          }
        }

        @keyframes float-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          20% {
            transform: translate(-20px, -25px) scale(1.15);
          }
          40% {
            transform: translate(15px, 30px) scale(0.85);
          }
          60% {
            transform: translate(-30px, 5px) scale(1.1);
          }
          80% {
            transform: translate(10px, -20px) scale(0.95);
          }
        }

        @keyframes float-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-35px, 25px) scale(1.3);
          }
        }

        @keyframes float-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(30px, -20px) scale(0.9);
          }
          50% {
            transform: translate(-20px, 30px) scale(1.2);
          }
          75% {
            transform: translate(25px, -10px) scale(1.05);
          }
        }

        .animate-float-1 {
          animation: float-1 6s ease-in-out infinite;
        }

        .animate-float-2 {
          animation: float-2 4s ease-in-out infinite;
        }

        .animate-float-3 {
          animation: float-3 8s ease-in-out infinite;
        }

        .animate-float-4 {
          animation: float-4 5s ease-in-out infinite;
        }

        .animate-float-5 {
          animation: float-5 7s ease-in-out infinite;
        }
      `}</style>

      {/* Gallery13 inline */}
      <section id="gallery">
        <div className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
          <div className="container text-center">
            <h2 className="font-oswald font-bold rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl text-text-primary">
              ¿QUÉ ES LA ORGANIZACIÓN?
            </h2>
            <p className="md:text-md text-text">
              Explora nuestras mejores imágenes y proyectos.
            </p>
          </div>
        </div>
        
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
          }}
          className="overflow-hidden"
        >
          <CarouselContent className="ml-0">
            {images.map((image, index) => (
              <CarouselItem key={index} className="relative h-dvh pl-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="absolute inset-0 size-full object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-mt-8 ml-8 hidden lg:flex bg-background-primary border-text-grisclaro" />
          <CarouselNext className="-mt-8 mr-8 hidden lg:flex bg-background-primary border-text-grisclaro" />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 transform">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={clsx(
                  "relative mx-[3px] inline-block size-2 rounded-full",
                  current === index + 1 ? "bg-white" : "bg-white/40",
                )}
              />
            ))}
          </div>
        </Carousel>
      </section>

      {/* Header49 */}
      <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
        <div className="container ">
          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-5 md:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
            <div>
              <h1 className="font-oswald font-bold text-6xl font-bold md:text-9xl lg:text-10xl text-text-primary">
                ¿PORQUÉ LA ORGANIZACION?
              </h1>
            </div>
            <div>
              <p className="md:text-md text-text">
                Somos una empresa dedicada a brindar las mejores soluciones para nuestros clientes. 
                Con años de experiencia en el mercado, nos especializamos en crear productos y 
                servicios de alta calidad que superan las expectativas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección del Mapa - Más pequeño y centrado */}
      <section className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-oswald font-bold text-5xl md:text-7xl lg:text-8xl text-text-primary mb-6">
              DESCRUBRE NUESTO MAPA INTERACTIVO!
            </h2>
            <p className="md:text-md text-text max-w-2xl mx-auto">
              Encuentra las organizaciones y conoce las instituciones aliadas en todo el mundo.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <SimpleMap 
              height="500px"
              className="shadow-lg border border-background-grisclaro"
              center={[-99.1332, 19.4326]} // Ciudad de México
              zoom={6}
            />
          </div>
        </div>
      </section>

      {/* Cards comunicacion */}
      <Blog65 
        heading="COMUNICACIÓN" 
        description="aqui ira cierto texto sobre de que trata la sección de comunicación"
        buttonUrl="/comunicacion"
      />
      
      {/* Cards Materiales */}
      <Blog65 
        heading="MATERIALES" 
        description="aqui ira cierto texto sobre de que trata la sección de comunicación" 
        buttonUrl="/material"
      />
      
      <Header52 description="jejejeje" />

      {/* Footer4 */}
      <Footer4 />
    </div>
  );
}