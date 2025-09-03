"use client";

import { useState } from "react";
import { Button, Input } from "@relume_io/relume-ui";

export const Header52 = (props) => {
  const { heading, description, tagline, image, inputPlaceholder, button, termsAndConditions } = {
    ...Header52Defaults,
    ...props,
  };

  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!emailInput || !emailInput.includes("@")) {
      return;
    }

    setIsLoading(true);

    // Simular llamada al backend
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
    }, 2000);
  };

  const resetSubscription = () => {
    setIsSubscribed(false);
    setEmailInput("");
  };

  return (
    <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container relative z-10">
        <div className="w-full max-w-lg">
          <h1 
            className="font-oswald mb-5 text-6xl font-bold md:mb-6 md:text-9xl lg:text-10xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="font-montserrat font-medium text-text md:text-md">{description}</p>
          
          <div className="mt-6 w-full max-w-sm md:mt-8">
            {/* Contenedor con transición */}
            <div className="relative overflow-hidden">
              {/* Formulario de suscripción */}
              <div className={`transition-all duration-700 ease-in-out ${
                isSubscribed 
                  ? 'opacity-0 transform translate-x-[-100%] pointer-events-none' 
                  : 'opacity-100 transform translate-x-0'
              }`}>
                <form
                  className="rb-4 mb-4 grid max-w-sm grid-cols-1 gap-y-3 sm:grid-cols-[1fr_max-content] sm:gap-4"
                  onSubmit={handleSubmit}
                >
                  <input
                    id="email"
                    type="email"
                    placeholder={inputPlaceholder}
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    disabled={isLoading}
                    className={`font-montserrat px-4 py-3 bg-transparent border-2 border-background-secondary text-text placeholder-text/60 rounded-lg focus:outline-none focus:border-text-primary transition-all duration-200 ${
                      isLoading ? "opacity-50" : ""
                    }`}
                  />
                  <Button 
                    {...button}
                    disabled={isLoading}
                    className={`${button.className} relative overflow-hidden ${
                      isLoading ? "opacity-75" : ""
                    }`}
                  >
                    {/* Texto normal */}
                    <span className={`transition-all duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                      {button.title}
                    </span>
                    
                    {/* Animación de carga */}
                    {isLoading && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex items-center gap-2">
                          {/* Spinner personalizado */}
                          <div className="w-4 h-4 relative">
                            <div className="absolute inset-0 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                          </div>
                          <span className="font-montserrat font-medium"></span>
                        </div>
                      </div>
                    )}
                  </Button>
                </form>
                
                <div dangerouslySetInnerHTML={{ __html: termsAndConditions }} />
              </div>

              {/* Mensaje de confirmación */}
              <div className={`absolute top-0 left-0 w-full transition-all duration-700 ease-in-out ${
                isSubscribed 
                  ? 'opacity-100 transform translate-x-0' 
                  : 'opacity-0 transform translate-x-[100%] pointer-events-none'
              }`}>
                <div className="py-6">
                  {/* Contenedor del botón de confirmación */}
                  <div className={`transform transition-all duration-500 delay-300 ${
                    isSubscribed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}>
                    {/* Botón estilo confirmación */}
                    <div className="inline-flex items-center gap-3 bg-background-secondary hover:bg-red-800 px-6 py-3 rounded-lg transition-all duration-200 cursor-pointer group">
                      {/* Icono de check */}
                      <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                        <svg 
                          className="w-3 h-3 text-text-primary" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={3} 
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      
                      {/* Texto del botón */}
                      <span className="font-montserrat font-semibold text-white text-sm">
                        GRACIAS POR SUSCRIBIRTE A EDUCA IA!
                      </span>
                    </div>
                    
                    {/* Texto pequeño debajo */}
                    <p className="font-montserrat text-text/70 text-xs mt-2 ml-2">
                      Ahora recibiras las últimas noticias en tu correo electrónico.
                    </p>
                    
                    {/* Botón para suscribir otro correo */}
                    <Button
                      onClick={resetSubscription}
                      className="font-montserrat font-medium bg-transparent hover:bg-background-secondary text-text/60 hover:text-text border border-text/20 hover:border-text/40 px-4 py-2 rounded-lg transition-all duration-200 text-xs mt-4"
                    >
                      Suscribir otro correo
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Fondo con imagen */}
      <div className="absolute inset-0 z-0">
        <img src={image.src} className="size-full object-cover" alt={image.alt} />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
};

export const Header52Defaults = {
  tagline: "Tagline",
  heading: "<span class='text-text'>SUSCRIBETE A </span><span class='text-text-primary'>EDUCA IA</span>",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.",
  image: {
    src: "/assets/sub.jpg", 
    alt: "Imagen de fondo",
  },
  inputPlaceholder: "CORREO ELECTRONICO",
  button: {
    title: "SUSCRIBIRSE",
    className: "font-montserrat font-medium bg-background-secondary hover:bg-background-alternative text-text hover:text-background-primary px-6 py-3 rounded-lg transition-all duration-200 border-0"
  },
  termsAndConditions: `
  <p class='text-xs text-text'>
    By clicking Sign Up you're confirming that you agree with our
    <a href='#' class='underline'>Terms and Conditions</a>.
  </p>
  `,
};