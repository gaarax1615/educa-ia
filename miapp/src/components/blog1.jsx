import { Button } from "@relume_io/relume-ui";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";

const Blog1 = (props) => {
  const { tagline, heading, description, buttons, categoryLink, blogPosts } = {
    ...Blog1Defaults,
    ...props,
  };

  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("View all");

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryClick = (categoryTitle) => {
    setSelectedCategory(categoryTitle);
  };

  // Función para manejar la navegación según el tipo de contenido
  const handleContentNavigation = (type) => {
    // Primero navegar a la página
    switch (type?.toLowerCase()) {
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
    
    // Después hacer scroll hacia arriba
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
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

  // Función mejorada para búsqueda con palabras similares
  const searchMatches = (text, searchTerm) => {
    if (!searchTerm) return true;
    
    const searchWords = searchTerm.toLowerCase().split(' ').filter(word => word.length > 0);
    const textLower = text.toLowerCase();
    
    return searchWords.some(word => {
      // Búsqueda exacta
      if (textLower.includes(word)) return true;
      
      // Búsqueda de palabras similares
      const similarityThreshold = 0.7;
      const words = textLower.split(/\s+/);
      
      return words.some(textWord => {
        if (textWord.includes(word) || word.includes(textWord)) return true;
        
        // Algoritmo simple de similitud (distancia de Levenshtein simplificada)
        const maxLength = Math.max(word.length, textWord.length);
        const minLength = Math.min(word.length, textWord.length);
        
        if (minLength / maxLength < 0.6) return false;
        
        let matches = 0;
        for (let i = 0; i < minLength; i++) {
          if (word[i] === textWord[i]) matches++;
        }
        
        return matches / maxLength > similarityThreshold;
      });
    });
  };

  // Filtrar posts con búsqueda mejorada
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = searchMatches(post.title, searchTerm) ||
                         searchMatches(post.description, searchTerm) ||
                         searchMatches(post.category, searchTerm) ||
                         searchMatches(post.fullName, searchTerm) ||
                         searchMatches(post.date, searchTerm) ||
                         searchMatches(post.contentType, searchTerm);
    
    const matchesCategory = selectedCategory === "View all" || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg text-center">
            <h1 className="font-oswald mb-5 text-6xl font-bold md:mb-6 md:text-9xl lg:text-10xl text-text-primary">{heading}</h1>
            <p className="font-montserrat font-medium md:text-md text-text">{description}</p>
          </div>
        </div>
        <div className="flex flex-col justify-start">
          {/* Contenedor horizontal de filtros y búsqueda */}
          <div className="mb-12 md:mb-16">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
              {/* Botones de categorías - Arriba en móvil, izquierda en desktop */}
              <div className="order-2 md:order-1 w-full md:w-auto">
                {/* Grid en móvil, horizontal en desktop */}
                <div className="grid grid-cols-3 gap-2 md:flex md:items-center md:gap-2 md:overflow-x-auto md:overflow-visible">
                  <div className="col-span-3 md:col-span-1 md:flex md:items-center md:gap-2 md:min-w-max md:pb-0 grid grid-cols-3 gap-2 md:grid-cols-none">
                    {buttons.map((button, index) => (
                      <button
                        key={index}
                        onClick={() => handleCategoryClick(button.title)}
                        className={clsx("px-3 py-2 text-center whitespace-nowrap transition-all duration-300 rounded-lg font-montserrat font-medium text-xs md:text-sm md:px-4", {
                          "bg-background-secondary text-text": button.title === selectedCategory,
                          "text-text hover:text-text-primary hover:bg-background-grisclaro": button.title !== selectedCategory,
                        })}
                      >
                        {button.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Barra de búsqueda - Arriba en móvil, derecha en desktop */}
              <div className="order-1 md:order-2 flex-shrink-0 w-full md:w-auto">
                <div className="flex w-full md:w-[28rem] border-0">
                  <input
                    type="text"
                    placeholder="Buscar por título, tipo, categoría, autor, fecha..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="flex-1 px-4 py-3 bg-background-grisclaro text-background-primary border-0 border-r-0 rounded-l-lg focus:outline-none placeholder:text-background-primary m-0 text-sm md:text-base text-text"
                    style={{ margin: 0, border: 'none' }}
                  />
                  <div className="bg-text-primary p-3 rounded-r-lg flex items-center justify-center border-0 m-0" style={{ margin: 0, border: 'none' }}>
                    <svg
                      className="w-5 h-5 text-text"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid de posts con animaciones y altura uniforme */}
          <div className="min-h-[400px]">
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post, index) => (
                  <div 
                    key={`${post.title}-${index}`}
                    className="transform transition-all duration-500 ease-in-out opacity-0 translate-y-4 animate-fadeInUp h-full"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animationFillMode: 'forwards'
                    }}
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
                          <div className="absolute top-3 left-3 z-30">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold uppercase ${getContentTypeColor(post.contentType)}`}>
                              {getContentTypeIcon(post.contentType)}
                              {post.contentType}
                            </span>
                          </div>
                          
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
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 transition-all duration-500 ease-in-out">
                  <p className="text-gray-500 text-lg">No se encontraron artículos que coincidan con tu búsqueda.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CSS personalizado para animaciones */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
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

export const Blog1Defaults = {
  tagline: "Blog",
  heading: "Short heading goes here",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  buttons: [
    { title: "View all", variant: "secondary" },
    { title: "Category one", variant: "link" },
    { title: "Category two", variant: "link" },
    { title: "Category three", variant: "link" },
    { title: "Category four", variant: "link" },
  ],
  categoryLink: "#",
  blogPosts: [
    // Posts para "Category one" - Videos
    {
      url: "#",
      contentType: "video", // Nueva propiedad
      image: {
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
        alt: "Tutorial de programación",
      },
      category: "Category one",
      title: "Tutorial: Programación moderna paso a paso",
      description:
        "Video completo sobre los fundamentos de la programación con ejemplos prácticos.",
      avatar: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar desarrollador",
      },
      fullName: "Alex García",
      date: "15 Ene 2024",
      readTime: "25 min video",
    },
    {
      url: "#",
      contentType: "blog",
      image: {
        src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
        alt: "Desarrollo web moderno",
      },
      category: "Category one",
      title: "Mejores prácticas en desarrollo web",
      description:
        "Artículo sobre las técnicas y herramientas que todo desarrollador web debería conocer.",
      avatar: {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar desarrollador web",
      },
      fullName: "María López",
      date: "12 Ene 2024",
    },

    // Posts para "Category two" - Noticias y Notas
    {
      url: "#",
      contentType: "noticia",
      image: {
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        alt: "Inteligencia artificial noticia",
      },
      category: "Category two",
      title: "Noticia: IA revoluciona la industria tecnológica",
      description:
        "Últimas noticias sobre cómo la inteligencia artificial está transformando sectores clave.",
      avatar: {
        src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar periodista",
      },
      fullName: "Dr. Carmen Ruiz",
      date: "10 Ene 2024",
      readTime: "5 min read",
    },
    {
      url: "#",
      contentType: "nota",
      image: {
        src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop",
        alt: "Machine Learning nota",
      },
      category: "Category two",
      title: "Nota técnica: Machine Learning explicado",
      description:
        "Nota rápida sobre los conceptos básicos del aprendizaje automático.",
      avatar: {
        src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar científico datos",
      },
      fullName: "Roberto Chen",
      date: "8 Ene 2024",
      readTime: "3 min read",
    },

    // Posts para "Category three" - Libros y Eventos
    {
      url: "#",
      contentType: "libro",
      image: {
        src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
        alt: "Libro de diseño",
      },
      category: "Category three",
      title: "Libro: Guía completa de UX/UI Design",
      description:
        "Manual completo sobre las mejores prácticas en diseño de experiencia de usuario.",
      avatar: {
        src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar diseñadora",
      },
      fullName: "Ana Martínez",
      date: "5 Ene 2024",
      readTime: "250 páginas",
    },
    {
      url: "#",
      contentType: "evento",
      image: {
        src: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=600&h=400&fit=crop",
        alt: "Evento de diseño",
      },
      category: "Category three",
      title: "Evento: Conferencia de Diseño 2024",
      description:
        "Únete a la conferencia más importante de diseño del año con expertos internacionales.",
      avatar: {
        src: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar organizador",
      },
      fullName: "Diego Sánchez",
      date: "15 Feb 2024",
      readTime: "2 días",
    },

    // Posts para "Category four" - Mix de tipos
    {
      url: "#",
      contentType: "video",
      image: {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
        alt: "Video emprendimiento",
      },
      category: "Category four",
      title: "Video: Cómo lanzar un startup exitoso",
      description:
        "Masterclass completa sobre emprendimiento tecnológico desde cero.",
      avatar: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar emprendedor",
      },
      fullName: "Carlos Mendoza",
      date: "1 Ene 2024",
      readTime: "45 min video",
    },
    {
      url: "#",
      contentType: "blog",
      image: {
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
        alt: "Marketing digital",
      },
      category: "Category four",
      title: "Blog: Estrategias de marketing digital 2024",
      description:
        "Las mejores tácticas de marketing digital para hacer crecer tu negocio este año.",
      avatar: {
        src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar marketing",
      },
      fullName: "Laura Fernández",
      date: "28 Dic 2023",
      readTime: "12 min read",
    },
  ],
};

export { Blog1 };