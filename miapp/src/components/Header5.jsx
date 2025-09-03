import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Header5 = (props) => {
  const { 
    slides, 
    autoPlay = true, 
    autoPlayInterval = 5000, 
    heading, 
    description, 
    buttonTitle, 
    imageSrc, 
    imageAlt,
    category, // Nueva prop para categoría
    // Props para slides individuales
    slide1,
    slide2, 
    slide3,
    descripcionslide1,
    descripcionslide2,
    descripcionslide3,
    botonslide1,
    botonslide2,
    botonslide3,
    imagenslide1,
    imagenslide2,
    imagenslide3,
    categoriaslide1,
    categoriaslide2,
    categoriaslide3
  } = {
    ...Header5Defaults,
    ...props,
  };

  const navigate = useNavigate();

  // Función para manejar la navegación según la categoría
  const handleCategoryNavigation = (category) => {
    switch (category?.toLowerCase()) {
      case 'video':
        navigate('/vistamaterial');
        break;
      case 'blog':
      case 'nota':
        navigate('/vistablog');
        break;
      case 'libro':
        navigate('/vistalibros');
      case 'evento':
        navigate('/vistaeventos');
        break;
        break;
      default:
        // Si no hay categoría específica, va a vistablog por defecto
        navigate('/vistablog');
        break;
    }
  };

  // Si se pasan props individuales (heading, description, etc.), crear slides a partir de ellos
  let finalSlides = slides;
  
  // Si se usan las props específicas de slides (slide1, slide2, etc.)
  if (slide1 || slide2 || slide3) {
    finalSlides = [];
    
    if (slide1) {
      finalSlides.push({
        heading: slide1,
        description: descripcionslide1 || "Descripción del primer slide.",
        category: categoriaslide1 || "blog",
        buttons: [{ 
          title: botonslide1 || "Ver ahora", 
          variant: "primary",
          onClick: () => handleCategoryNavigation(categoriaslide1 || "blog")
        }],
        image: {
          src: imagenslide1 || "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=800&fit=crop",
          alt: "Slide 1",
        },
      });
    }
    
    if (slide2) {
      finalSlides.push({
        heading: slide2,
        description: descripcionslide2 || "Descripción del segundo slide.",
        category: categoriaslide2 || "blog",
        buttons: [{ 
          title: botonslide2 || "Ver ahora", 
          variant: "primary",
          onClick: () => handleCategoryNavigation(categoriaslide2 || "blog")
        }],
        image: {
          src: imagenslide2 || "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop",
          alt: "Slide 2",
        },
      });
    }
    
    if (slide3) {
      finalSlides.push({
        heading: slide3,
        description: descripcionslide3 || "Descripción del tercer slide.",
        category: categoriaslide3 || "blog",
        buttons: [{ 
          title: botonslide3 || "Ver ahora", 
          variant: "primary",
          onClick: () => handleCategoryNavigation(categoriaslide3 || "blog")
        }],
        image: {
          src: imagenslide3 || "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&h=800&fit=crop",
          alt: "Slide 3",
        },
      });
    }
  }
  // Si se pasan props individuales (heading, description, etc.), crear slides a partir de ellos
  else if (heading || description || buttonTitle || imageSrc) {
    finalSlides = [{
      heading: heading || "Título Principal",
      description: description || "Descripción personalizada desde el componente.",
      category: category || "blog",
      buttons: [{ 
        title: buttonTitle || "Ver ahora", 
        variant: "primary",
        onClick: () => handleCategoryNavigation(category || "blog")
      }],
      image: {
        src: imageSrc || "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=800&fit=crop",
        alt: imageAlt || "Imagen personalizada",
      },
    }];
  }

  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || finalSlides.length <= 1) return;

    setProgress(0); // Reiniciar progreso cuando cambia el slide

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % finalSlides.length);
    }, autoPlayInterval);

    // Actualizar barra de progreso
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + (100 / (autoPlayInterval / 100));
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [autoPlay, autoPlayInterval, finalSlides.length, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % finalSlides.length);
    setProgress(0); // Reiniciar progreso al cambiar manualmente
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + finalSlides.length) % finalSlides.length);
    setProgress(0); // Reiniciar progreso al cambiar manualmente
  };

  const currentSlideData = finalSlides[currentSlide];

  // Función para obtener el color de la categoría
  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'video':
        return 'bg-background text-text-alternative';
      case 'blog':
      case 'nota':
        return 'bg-background text-text-alternative';
      case 'libro':
        return 'bg-background text-text-alternative';
      default:
        return 'bg-background text-text-alternative';
    }
  };

  return (
    <div className="relative ">
      <section className="relative px-[5%] bg-gray-900 min-h-screen">
        <div className="container mx-auto relative z-10 ">
          <div className="flex min-h-screen items-center py-6">
            <div className="max-w-4xl">
              {/* Etiqueta de categoría */}
              <div className="mb-4">
                <span className={`inline-block px-4 py-2 rounded-lg  font-montserrat font-bold text-sm uppercase ${getCategoryColor(currentSlideData.category)}`}>
                  {currentSlideData.category}
                </span>
              </div>
              
              <h1 className="mb-8 text-6xl sm:text-7xl md:text-8xl lg:text-12xl  font-oswald font-bold text-text-primary">
                {currentSlideData.heading}
              </h1>
              <p className="font-montserrat font-medium text-text text-xl md:text-2xl mb-8 max-w-2xl leading-relaxed">
                {currentSlideData.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                {currentSlideData.buttons?.map((button, index) => (
                  <button
                    key={index}
                    className="px-8 py-4 font-montserrat font-bold text-lg text-text bg-background-secondary rounded-lg hover:bg-text-alternative hover:text-background transition-all duration-300 transform hover:scale-105"
                    onClick={button.onClick}
                  >
                    {button.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Imagen de fondo */}
        <div className="absolute inset-0 z-0">
          {finalSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                src={slide.image.src} 
                className="w-full h-full object-cover" 
                alt={slide.image.alt}
              />
              <div className="absolute inset-0 bg-black bg-opacity-60" />
            </div>
          ))}
        </div>

        {/* Botones de navegación estilizados - Solo si hay más de 1 slide */}
        {finalSlides.length > 1 && (
          <>
            {/* Flecha izquierda */}
            <button
              onClick={prevSlide}
              className="hidden md:flex absolute left-0 top-0 bottom-0 z-20 group"
            >
              {/* Rectángulo de hover que abarca toda la altura */}
              <div className="w-16 h-full bg-white bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                {/* Flecha */}
                <svg 
                  className="w-8 h-8 text-white transform transition-transform duration-300 group-hover:scale-110" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M15 19l-7-7 7-7" 
                  />
                </svg>
              </div>
            </button>
            
            {/* Flecha derecha */}
            <button
              onClick={nextSlide}
              className="hidden md:flex absolute right-0 top-0 bottom-0 z-20 group"
            >
              {/* Rectángulo de hover que abarca toda la altura */}
              <div className="w-16 h-full bg-white bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                {/* Flecha */}
                <svg 
                  className="w-8 h-8 text-white transform transition-transform duration-300 group-hover:scale-110" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 5l7 7-7 7" 
                  />
                </svg>
              </div>
            </button>
          </>
        )}

        {/* Barra de progreso del autoplay - Solo si hay más de 1 slide */}
        {autoPlay && finalSlides.length > 1 && (
          <div className="absolute bottom-4 left-[5%] right-[5%] z-20">
            <div className="w-full h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{
                  width: `${progress}%`
                }}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export const Header5Defaults = {
  autoPlay: true,
  autoPlayInterval: 5000,
  slides: [
    {
      heading: "Default Título 1",
      description: "Default descripción 1",
      category: "blog",
      buttons: [{ title: "Ver ahora", variant: "primary" }],
      image: {
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=800&fit=crop",
        alt: "Tecnología y programación",
      },
    }
  ],
};

export { Header5 };