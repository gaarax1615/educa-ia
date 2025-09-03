import React from "react";

export function MiniCard({ title, description, layout = "left" }) {
  return (
    <>
      <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28 overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-5 md:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
            {layout === "left" ? (
              <>
                {/* Título a la izquierda en desktop, arriba en móvil */}
                <div>
                  <h1 className="font-oswald text-6xl font-bold md:text-9xl lg:text-12xl text-text">
                    {title}
                  </h1>
                </div>
                {/* Descripción a la derecha en desktop, abajo en móvil */}
                <div>
                  <p className="font-montserrat text-white font-medium md:text-md">
                    {description}
                  </p>
                </div>
              </>
            ) : (
              <>
                {/* En móvil: Título primero, descripción después */}
                <div className="md:hidden">
                  <h1 className="font-oswald text-6xl font-bold md:text-9xl lg:text-12xl text-white">
                    {title}
                  </h1>
                </div>
                <div className="md:hidden">
                  <p className="font-montserrat text-white font-medium md:text-md">
                    {description}
                  </p>
                </div>
                
                {/* En desktop: orden original (descripción izquierda, título derecha) */}
                <div className="hidden md:flex items-start justify-start h-full">
                  <p className="font-montserrat text-white font-medium md:text-md">
                    {description}
                  </p>
                </div>
                <div className="hidden md:flex items-end justify-center h-full">
                  <h1 className="font-oswald text-6xl font-bold md:text-9xl lg:text-12xl text-white text-center">
                    {title}
                  </h1>
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Fondo dividido con animación */}
        <div className="absolute inset-0 z-0 flex">
          {layout === "left" ? (
            <>
              {/* Mitad izquierda con fondo animado (para el título) */}
              <div className="w-1/2 md:w-1/2 w-full relative bg-black">
                {/* Esferas blur animadas */}
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-background-secondary rounded-full blur-xl opacity-60 animate-float-1"></div>
                <div className="absolute top-3/4 right-1/3 w-24 h-24 bg-background-secondary rounded-full blur-lg opacity-50 animate-float-2"></div>
                <div className="absolute bottom-1/3 left-1/2 w-40 h-40 bg-background-secondary rounded-full blur-2xl opacity-40 animate-float-3"></div>
                <div className="absolute top-1/2 right-1/4 w-28 h-28 bg-background-secondary rounded-full blur-xl opacity-55 animate-float-4"></div>
                <div className="absolute bottom-1/4 left-1/6 w-36 h-36 bg-background-secondary rounded-full blur-2xl opacity-45 animate-float-5"></div>
              </div>
              {/* Mitad derecha con color de fondo (para el texto) - oculta en móvil */}
              <div className="w-1/2 md:w-1/2 hidden md:block bg-background"></div>
            </>
          ) : (
            <>
              {/* Mitad izquierda con color de fondo (para el texto) - oculta en móvil */}
              <div className="w-1/2 md:w-1/2 hidden md:block bg-background"></div>
              {/* Mitad derecha con fondo animado (para el título) */}
              <div className="w-1/2 md:w-1/2 w-full relative bg-black">
                {/* Esferas blur animadas */}
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-background-secondary rounded-full blur-xl opacity-60 animate-float-1"></div>
                <div className="absolute top-3/4 right-1/3 w-24 h-24 bg-background-secondary rounded-full blur-lg opacity-50 animate-float-2"></div>
                <div className="absolute bottom-1/3 left-1/2 w-40 h-40 bg-background-secondary rounded-full blur-2xl opacity-40 animate-float-3"></div>
                <div className="absolute top-1/2 right-1/4 w-28 h-28 bg-background-secondary rounded-full blur-xl opacity-55 animate-float-4"></div>
                <div className="absolute bottom-1/4 left-1/6 w-36 h-36 bg-background-secondary rounded-full blur-2xl opacity-45 animate-float-5"></div>
              </div>
            </>
          )}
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
    </>
  );
}