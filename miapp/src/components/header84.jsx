import { Button } from "@relume_io/relume-ui";
import { useNavigate } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";
import { BiLinkAlt, BiLogoLinkedinSquare, BiLogoFacebookCircle } from "react-icons/bi";
import { RxArrowLeft } from "react-icons/rx";
import React from "react";

export const Header84 = (props) => {
  const { heading, description, image, socialMediaLinks } = {
    ...Header84Defaults,
    ...props,
  };

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1); // Regresa a la página anterior
  };

  return (
    <section id="relume" className="px-[5%] py-12 md:py-16 lg:py-20 bg-background">
      <div className="container">
        <div className="grid auto-cols-fr grid-cols-1 border border-text-grisclaro lg:grid-cols-2 bg-text-grisclaro">
          <div className="flex flex-col justify-center p-8 md:p-12">
            {/* Botón de regresar con ícono de flecha */}
            <div className="mb-6">
              <button
                onClick={handleBackClick}
                className="text-text hover:text-text-primary transition-colors duration-200"
              >
                <RxArrowLeft className="w-8 h-8" />
              </button>
            </div>

            <h1 className="font-oswald text-text-primary mb-5 text-6xl font-bold md:mb-6 md:text-9xl lg:text-10xl">{heading}</h1>
            <p className="font-montserrat text-text md:text-md">{description}</p>
            
            {/* Redes sociales */}
            <div className="mt-6 md:mt-8">
              <div className="flex items-center gap-3">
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
          <div className="flex items-center justify-center">
            <img src={image.src} className="w-full object-cover" alt={image.alt} />
          </div>
        </div>
      </div>
    </section>
  );
};

export const Header84Defaults = {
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