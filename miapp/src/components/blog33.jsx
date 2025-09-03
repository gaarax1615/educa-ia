import { Button } from "@relume_io/relume-ui";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import clsx from "clsx";

export const Blog33 = (props) => {
  const { tagline, heading, description, button, buttons, blogPosts } = {
    ...Blog33Defaults,
    ...props,
  };

  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("View all");

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryClick = (categoryTitle) => {
    setSelectedCategory(categoryTitle);
  };

  // Función para determinar el tipo de contenido basado en la página actual
  const getCurrentContentType = () => {
    const currentPath = location.pathname;
    
    switch (currentPath) {
      case '/vistamaterial':
        return 'video';
      case '/vistalibros':
        return 'libro';
      case '/vistablog':
        return ['blog', 'nota', 'noticia'];
      case '/vistaeventos':
        return 'evento';
      default:
        return 'all'; // Mostrar todo si no estamos en una página específica
    }
  };

  // Función para determinar la navegación del botón "Ver todo"
  const getViewAllNavigation = () => {
    const currentPath = location.pathname;
    
    // Páginas de materiales
    if (currentPath === '/vistamaterial' || currentPath === '/vistalibros') {
      return '/material';
    }
    
    // Páginas de comunicación
    if (currentPath === '/vistablog' || currentPath === '/vistaeventos') {
      return '/comunicacion';
    }
    
    // Por defecto
    return '/comunicacion';
  };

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

  // Filtrar posts basado en la página actual, término de búsqueda y categoría seleccionada
  const filteredPosts = blogPosts.filter(post => {
    const currentContentType = getCurrentContentType();
    
    // Filtro por tipo de contenido según la página actual
    let matchesContentType = true;
    if (currentContentType !== 'all') {
      if (Array.isArray(currentContentType)) {
        matchesContentType = currentContentType.includes(post.contentType?.toLowerCase());
      } else {
        matchesContentType = post.contentType?.toLowerCase() === currentContentType;
      }
    }
    
    // Filtro por búsqueda
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.contentType?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filtro por categoría
    const matchesCategory = selectedCategory === "View all" || post.category === selectedCategory;
    
    return matchesContentType && matchesSearch && matchesCategory;
  });

  // Manejar clic en "Ver todo" con scroll to top y animación
  const handleViewAllClick = () => {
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

    // Scroll hacia arriba inmediatamente
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      const targetPage = getViewAllNavigation();
      navigate(targetPage);
      
      // Remover animación de carga
      setTimeout(() => {
        if (loadingElement.parentNode) {
          loadingElement.parentNode.removeChild(loadingElement);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 200);
    }, 800);
  };

  return (
    <section id="relume" className="px-[5%] py-24 md:py-28 lg:py-40 bg-background">
      <div className="container">
        {/* Header con título, descripción y botón "Ver todo" */}
        <div className="mb-12 md:mb-16 lg:mb-20">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            {/* Título y descripción centrados */}
            <div className="flex-1">
              <div className="mx-auto w-full max-w-2xl text-center md:text-left">
                <h1 className="font-oswald mb-5 text-6xl font-bold md:mb-6 md:text-7xl lg:text-8xl text-text-primary">
                  {heading}
                </h1>
                <p className="font-montserrat font-medium text-lg md:text-xl text-text max-w-xl mx-auto md:mx-0">
                  {description}
                </p>
              </div>
            </div>
            
            {/* Botón "Ver todo" alineado a la derecha */}
            <div className="flex justify-center md:justify-end md:flex-shrink-0 md:mt-4">
              <Button 
                onClick={handleViewAllClick}
                className="bg-background-secondary border-text-primary hover:bg-background-alternative text-text px-6 py-3 rounded-lg font-montserrat font-semibold transition-all duration-300"
              >
                {button.title}
              </Button>
            </div>
          </div>
        </div>

        {/* Grid de posts - Solo 3 sugerencias */}
        <div className="min-h-[400px]">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
            {filteredPosts.slice(0, 3).length > 0 ? (
              filteredPosts.slice(0, 3).map((post, index) => (
                <div 
                  key={`${post.title}-${index}`}
                  className="transform transition-all duration-500 ease-in-out opacity-0 translate-y-4 animate-fadeInUp"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'forwards'
                  }}
                >
                  <div className="group relative overflow-hidden rounded-lg bg-background-grisclaro border border-border-tertiary hover:border-text-primary transition-all duration-300 hover:shadow-xlarge cursor-pointer"
                       onClick={() => handleContentNavigation(post.contentType)}>
                    {/* Efecto de difuminado en hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background-grisclaro via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300 z-10 pointer-events-none"></div>
                    
                    <div className="mb-5 inline-block md:mb-6">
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
                          src={post.image.src}
                          alt={post.image.alt}
                          className="aspect-[3/2] size-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-75"
                        />
                      </div>
                    </div>
                    
                    <div className="relative p-6 z-30">
                      <div className="mb-2 inline-block">
                        <span className="text-sm px-3 py-1 rounded-md bg-brand-grisoscuro text-text-alternative">
                          {post.category}
                        </span>
                      </div>
                      
                      <div className="mb-2 block max-w-full">
                        <h5 className="text-xl font-bold md:text-2xl text-text line-clamp-2">{post.title}</h5>
                      </div>
                      
                      <p className="mb-6 text-text line-clamp-3">{post.description}</p>
                      
                      <div className="mt-5 flex items-center md:mt-6">
                        <div className="mr-4 shrink-0">
                          <img
                            src={post.avatar.src}
                            alt={post.avatar.alt}
                            className="size-12 min-h-12 min-w-12 rounded-full object-cover"
                          />
                        </div>
                        <div>
                          <h6 className="text-sm font-semibold text-text">{post.fullName}</h6>
                          <div className="flex items-center">
                            <p className="text-sm text-text">{post.date}</p>
                            {post.readTime && (
                              <>
                                <span className="mx-2 text-text">•</span>
                                <p className="text-sm text-text">{post.readTime}</p>
                              </>
                            )}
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
                <p className="text-gray-500 text-lg">No se encontraron sugerencias de este tipo.</p>
              </div>
            )}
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

export const Blog33Defaults = {
  tagline: "Blog",
  heading: "SUGERENCIAS",
  description: "Consulta los eventos, mantente informado con las últimas noticias y accede a materiales de difusión relacionados con las actividades que realiza la Red",
  button: { title: "Ver todo", variant: "secondary" },
  buttons: [
    { title: "View all", variant: "secondary" },
    { title: "Categoría", variant: "link" },
    { title: "Categoría", variant: "link" },
    { title: "Categoría", variant: "link" },
    { title: "Categoría", variant: "link" },
  ],
  blogPosts: [
    // Videos
    {
      url: "#",
      contentType: "video",
      image: {
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
        alt: "Video tutorial",
      },
      category: "Tecnología",
      title: "TUTORIAL AVANZADO DE PROGRAMACIÓN",
      description: "Video completo sobre técnicas avanzadas de programación y mejores prácticas.",
      avatar: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar instructor",
      },
      fullName: "Carlos Méndez",
      date: "15 JUNIO 2025",
      readTime: "45 min video",
    },
    // Blogs
    {
      url: "#",
      contentType: "blog",
      image: {
        src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
        alt: "Blog desarrollo web",
      },
      category: "Desarrollo",
      title: "GUÍA COMPLETA DE DESARROLLO WEB",
      description: "Artículo detallado sobre las últimas tendencias en desarrollo web moderno.",
      avatar: {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar desarrollador",
      },
      fullName: "Ana López",
      date: "12 JUNIO 2025",
      readTime: "15 min read",
    },
    // Libros
    {
      url: "#",
      contentType: "libro",
      image: {
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        alt: "Libro de IA",
      },
      category: "Inteligencia Artificial",
      title: "MANUAL DE INTELIGENCIA ARTIFICIAL",
      description: "Libro completo sobre fundamentos y aplicaciones de la inteligencia artificial.",
      avatar: {
        src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar autor",
      },
      fullName: "Dr. María García",
      date: "10 JUNIO 2025",
      readTime: "320 páginas",
    },
    // Eventos
    {
      url: "#",
      contentType: "evento",
      image: {
        src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop",
        alt: "Evento tecnológico",
      },
      category: "Eventos",
      title: "CONFERENCIA TECH 2025",
      description: "El evento tecnológico más importante del año con expertos internacionales.",
      avatar: {
        src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar organizador",
      },
      fullName: "Roberto Silva",
      date: "25 JULIO 2025",
      readTime: "3 días",
    },
    // Notas
    {
      url: "#",
      contentType: "nota",
      image: {
        src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
        alt: "Nota técnica",
      },
      category: "Investigación",
      title: "NOTA: AVANCES EN MACHINE LEARNING",
      description: "Nota técnica sobre los últimos avances en algoritmos de aprendizaje automático.",
      avatar: {
        src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar investigador",
      },
      fullName: "Elena Rodríguez",
      date: "8 JUNIO 2025",
      readTime: "5 min read",
    },
    // Noticias
    {
      url: "#",
      contentType: "noticia",
      image: {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
        alt: "Noticia tecnológica",
      },
      category: "Noticias",
      title: "NOTICIA: BREAKTHROUGH EN QUANTUM COMPUTING",
      description: "Última noticia sobre el avance revolucionario en computación cuántica.",
      avatar: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        alt: "Avatar periodista",
      },
      fullName: "David Martín",
      date: "5 JUNIO 2025",
      readTime: "3 min read",
    },
  ],
};