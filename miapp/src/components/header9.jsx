import { Button } from "@relume_io/relume-ui";
import { useNavigate } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";
import { BiLinkAlt, BiLogoLinkedinSquare, BiLogoFacebookCircle } from "react-icons/bi";
import { RxArrowLeft } from "react-icons/rx";
import React from "react";

export const Header9 = (props) => {
  const { heading, description, image, socialMediaLinks } = {
    ...Header9Defaults,
    ...props,
  };

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1); // Regresa a la página anterior
  };

  return (
    <section id="relume" className="flex h-svh min-h-svh flex-col bg-background-grisclaro">
      <div className="relative flex-1">
        <div className="absolute inset-0 z-0">
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
      <div className="px-[5%]">
        <div className="container relative z-10">
          <div className="grid grid-rows-1 items-start gap-y-5 py-12 md:grid-cols-2 md:gap-x-12 md:gap-y-8 md:py-18 lg:gap-x-20 lg:gap-y-16 lg:py-20">
            <div>
              <h1 className="font-oswald text-6xl font-bold text-text-primary md:text-9xl lg:text-10xl mb-6">
                {heading}
              </h1>
              
              {/* Botón de regresar con ícono de flecha - lado izquierdo */}
              <button
                onClick={handleBackClick}
                className="text-text-primary hover:text-red-700 transition-colors duration-200"
              >
                <RxArrowLeft className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex flex-col justify-between h-full">
              <p className="font-montserrat text-base text-text md:text-md">{description}</p>
              
              {/* Redes sociales - lado derecho, alineadas con la flecha */}
              <div className="flex justify-end mt-6 md:mt-8">
                <div className="flex items-center gap-4">
                  {socialMediaLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      className="text-text-primary hover:text-red-700 transition-colors duration-200"
                    >
                      {React.cloneElement(link.icon, { className: "size-6" })}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Header9Defaults = {
  heading: "Medium length hero heading goes here",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  socialMediaLinks: [
    { url: "#", icon: <BiLinkAlt className="size-6" /> },
    { url: "#", icon: <BiLogoLinkedinSquare className="size-6" /> },
    { url: "#", icon: <FaXTwitter className="size-6 p-0.5" /> },
    { url: "#", icon: <BiLogoFacebookCircle className="size-6" /> },
  ],
  image: {
    src: "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg",
    alt: "Relume placeholder image",
  },
};