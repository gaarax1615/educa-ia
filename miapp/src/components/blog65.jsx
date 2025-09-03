"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import {
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@relume_io/relume-ui";

export const Blog65 = (props) => {
  const { tagline, heading, description, button, blogPosts, buttonUrl } = {
    ...Blog65Defaults,
    ...props,
  };

  const navigate = useNavigate();
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // Función para manejar la navegación según el tipo de contenido
  const handleContentNavigation = (contentType) => {
    // Mostrar animación de carga inmediatamente
    const loadingElement = document.createElement('div');
    loadingElement.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center;">
        <div style="display: flex; flex-direction: column; align-items: center; color: white;">
          <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div>
          <p style="margin-top: 16px; font-family: 'Montserrat', sans-serif;">Cargando...</p>
        </div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    `;
    document.body.appendChild(loadingElement);

    // Scroll hacia arriba inmediatamente
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Simular tiempo de carga y navegación
    setTimeout(() => {
      // Navegar a la página
      switch (contentType?.toLowerCase()) {
        case 'video':
          navigate('/vistamaterial');
          break;
        case 'blog':
        case 'nota':
        case 'noticia':
          navigate('/vistablog');
          break;
        case 'libro':
          navigate('/vistalibros');
          break;
        case 'evento':
          navigate('/vistaeventos');
          break;
        default:
          navigate('/vistablog');
          break;
      }

      // Remover animación de carga después de navegar
      setTimeout(() => {
        if (loadingElement.parentNode) {
          loadingElement.parentNode.removeChild(loadingElement);
        }
        // Asegurar que esté arriba después de cargar
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 200);
    }, 800); // 800ms de animación de carga
  };

  // Función para obtener el color según el tipo de contenido
  const getContentTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'video':
        return 'bg-background text-text-alternative';
      case 'blog':
        return 'bg-background text-text-alternative';
      case 'nota':
        return 'bg-background text-text-alternative';
      case 'noticia':
        return 'bg-background text-text-alternative';
      case 'libro':
        return 'bg-background text-text-alternative';
      case 'evento':
        return 'bg-background text-text-alternative';
      default:
        return 'bg-background text-text-alternative';
    }
  };

  // Función para obtener el ícono según el tipo de contenido
  const getContentTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'video':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
          </svg>
        );
      case 'blog':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'nota':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a2 2 0 002 2h8a2 2 0 002 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
        );
      case 'noticia':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
            <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z" />
          </svg>
        );
      case 'libro':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
          </svg>
        );
      case 'evento':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  // Función para manejar el click del botón
  const handleButtonClick = () => {
    if (buttonUrl) {
      // Mostrar animación de carga
      const loadingElement = document.createElement('div');
      loadingElement.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center;">
          <div style="display: flex; flex-direction: column; align-items: center; color: white;">
            <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 16px; font-family: 'Montserrat', sans-serif;">Cargando...</p>
          </div>
        </div>
        <style>
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        </style>
      `;
      document.body.appendChild(loadingElement);

      // Scroll hacia arriba
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        navigate(buttonUrl);
        setTimeout(() => {
          if (loadingElement.parentNode) {
            loadingElement.parentNode.removeChild(loadingElement);
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 200);
      }, 800);
    }
  };

  return (
    <section id="relume" className="overflow-hidden px-[5%] py-16 md:py-2 lg:py-28 bg-background">
      <div className="container">
        <div className="rb-12 mb-12 grid grid-cols-1 items-start justify-start gap-y-8 md:mb-18 md:grid-cols-[1fr_max-content] md:items-end md:justify-between md:gap-x-12 md:gap-y-4 lg:mb-20 lg:gap-x-20">
          <div className="md:mr-12 lg:mr-0">
            <div className="w-full max-w-lg">
              <h2 className="mb-3 text-5xl font-bold font-oswald md:mb-4 md:text-7xl lg:text-8xl text-text-primary">{heading}</h2>
              <p className="font-montserrat font-medium text-lg md:text-xl text-text max-w-xl mx-auto md:mx-0">{description}</p>
            </div>
          </div>
          <div className="hidden md:flex">
            <Button {...button} onClick={handleButtonClick}>{button.title}</Button>
          </div>
        </div>
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
          }}
        >
          <CarouselContent className="ml-0">
            {blogPosts.map((post, index) => (
              <CarouselItem
                key={index}
                className="basis-[95%] pl-0 pr-6 sm:basis-[80%] md:basis-1/3 md:pr-8"
              >
                <div className="group relative overflow-hidden rounded-lg bg-background-grisclaro border border-border-tertiary hover:border-text-primary transition-all duration-300 hover:shadow-xlarge h-full flex flex-col cursor-pointer"
                     onClick={() => handleContentNavigation(post.contentType)}>
                  {/* Efecto de difuminado en hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background-grisclaro via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300 z-10 pointer-events-none"></div>
                  
                  <div className="mb-5 inline-block md:mb-6 flex-shrink-0">
                    <div className="relative w-full overflow-hidden">
                      {/* Overlay gradient siempre presente */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background-grisclaro/80 via-background-grisclaro/20 to-transparent z-20"></div>
                      
                      {/* Etiqueta de tipo de contenido */}
                      {post.contentType && (
                        <div className="absolute top-3 left-3 z-30">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold uppercase ${getContentTypeColor(post.contentType)}`}>
                            {getContentTypeIcon(post.contentType)}
                            {post.contentType}
                          </span>
                        </div>
                      )}
                      
                      <img
                        src={post.image.src || "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"}
                        alt={post.image.alt || "Imagen por defecto"}
                        className="aspect-[3/2] size-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-75"
                      />
                    </div>
                  </div>
                  
                  <div className="relative p-6 z-30 flex-1 flex flex-col">
                    <div className="mb-2 inline-block">
                      <span className="text-sm px-3 py-1 rounded-md bg-brand-grisoscuro text-text-alternative">
                        {post.category}
                      </span>
                    </div>
                    <div className="mb-2 block max-w-full">
                      <h5 className="text-xl font-bold md:text-2xl text-text line-clamp-2">{post.title}</h5>
                    </div>
                    <p className="mb-6 text-text flex-1 line-clamp-3">{post.description}</p>
                    
                    <div className="mt-auto flex items-center">
                      <div className="mr-4 shrink-0">
                        <img
                          src={post.avatar.src || "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"}
                          alt={post.avatar.alt || "Avatar por defecto"}
                          className="size-12 min-h-12 min-w-12 rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <h6 className="text-sm font-semibold text-text">{post.fullName}</h6>
                        <div className="flex items-center">
                          <p className="text-sm text-text">{post.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Efecto de brillo en hover */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-text-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="rt-8 mt-12 flex items-center justify-between md:mt-20">
            <div className="mt-5 flex w-full items-start justify-start">
              {blogPosts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={clsx("mx-[3px] inline-block size-2 rounded-full transition-all duration-200", {
                    "bg-text-primary": current === index + 1,
                    "bg-neutral-light hover:bg-text-primary/50": current !== index + 1,
                  })}
                />
              ))}
            </div>
            <div className="flex items-end justify-end gap-2 md:gap-4">
              <CarouselPrevious className="static right-0 top-0 size-12 -translate-y-0 bg-background-grisclaro border-border-tertiary hover:border-text-primary hover:bg-text-primary/10 transition-all duration-200" />
              <CarouselNext className="static right-0 top-0 size-12 -translate-y-0 bg-background-grisclaro border-border-tertiary hover:border-text-primary hover:bg-text-primary/10 transition-all duration-200" />
            </div>
          </div>
        </Carousel>
        <div className="mt-12 flex justify-end md:hidden">
          <button 
            type="button"
            className="font-montserrat font-medium bg-background-secondary hover:bg-background-alternative text-text hover:text-background-primary px-6 py-3 rounded-lg transition-all duration-200 border-0"
            onClick={handleButtonClick}
          >
            {button.title}
          </button>
        </div>
      </div>

      {/* CSS personalizado para line-clamp */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export const Blog65Defaults = {
  tagline: "Blog",
  heading: "Últimas noticias",
  description: "Mantente al día con las últimas tendencias y novedades del mundo tecnológico.",
  button: { 
    title: "Ver todos",
    className: "font-montserrat font-medium bg-background-secondary hover:bg-background-alternative text-text hover:text-background-primary px-6 py-3 rounded-lg transition-all duration-200 border-0"
  },
  buttonUrl: "/comunicacion", // Ruta por defecto
  blogPosts: [
    {
      url: "#",
      contentType: "blog", // Nueva propiedad
      image: {
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
        alt: "Programación y código",
      },
      category: "Desarrollo",
      title: "Nuevas funcionalidades en JavaScript 2024",
      description: "Descubre las últimas características que han llegado al lenguaje de programación más popular.",
      avatar: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar desarrollador",
      },
      fullName: "Carlos Rivera",
      date: "20 Ene 2024",
    },
    {
      url: "#",
      contentType: "noticia",
      image: {
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        alt: "Inteligencia Artificial",
      },
      category: "IA",
      title: "ChatGPT y el futuro del trabajo",
      description: "Cómo la inteligencia artificial está transformando la manera en que trabajamos y creamos.",
      avatar: {
        src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar especialista IA",
      },
      fullName: "Ana García",
      date: "18 Ene 2024",
    },
    {
      url: "#",
      contentType: "video",
      image: {
        src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
        alt: "Desarrollo web",
      },
      category: "Web",
      title: "Tutorial: Tendencias en desarrollo web 2024",
      description: "Video sobre las tecnologías y frameworks que dominarán el desarrollo web este año.",
      avatar: {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar desarrollador web",
      },
      fullName: "Miguel López",
      date: "15 Ene 2024",
    },
    {
      url: "#",
      contentType: "evento",
      image: {
        src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop",
        alt: "Robótica y tecnología",
      },
      category: "Robótica",
      title: "Conferencia: Avances en robótica industrial",
      description: "Evento sobre cómo los robots están revolucionando la industria manufacturera.",
      avatar: {
        src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar ingeniero",
      },
      fullName: "Laura Martín",
      date: "12 Ene 2024",
    },
    {
      url: "#",
      contentType: "libro",
      image: {
        src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
        alt: "Diseño UX/UI",
      },
      category: "Diseño",
      title: "Libro: Principios de diseño minimalista",
      description: "Manual sobre cómo crear interfaces limpias y efectivas que mejoren la experiencia del usuario.",
      avatar: {
        src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar diseñadora",
      },
      fullName: "Sofia Chen",
      date: "10 Ene 2024",
    },
    {
      url: "#",
      contentType: "nota",
      image: {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
        alt: "Startups y emprendimiento",
      },
      category: "Startups",
      title: "Nota: Financiamiento para startups tech",
      description: "Nota técnica sobre las opciones de financiamiento disponibles para startups tecnológicas.",
      avatar: {
        src: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar emprendedor",
      },
      fullName: "David Ruiz",
      date: "8 Ene 2024",
    },
  ],
};