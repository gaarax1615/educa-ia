import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Filter, 
  FileText,
  Calendar,
  MessageSquare,
  Users,
  Star,
  Home
} from 'lucide-react';
import CardDash from './CardsDash';

export const Comunicacion = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('todos');
  const [filtroAutor, setFiltroAutor] = useState('todos');
  const [filtroFecha, setFiltroFecha] = useState('todas');
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  // TODO: Descomentar cuando el hook esté disponible
  // const { getComunicaciones } = useApi();
  
  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchComunicaciones = async () => {
  //     try {
  //       const comunicaciones = await getComunicaciones();
  //       setComunicaciones(comunicaciones);
  //     } catch (error) {
  //       console.error('Error al cargar comunicaciones:', error);
  //     }
  //   };
  //   fetchComunicaciones();
  // }, [getComunicaciones]);

  // Datos de prueba - TODO: Reemplazar con datos del API
  const comunicaciones = [
    {
      id: 1,
      titulo: "Transformación Digital en la Educación",
      resumen: "Exploramos las tendencias y herramientas que están revolucionando el sector educativo.",
      descripcion: "Un análisis profundo sobre cómo la tecnología está cambiando la forma en que enseñamos y aprendemos.",
      categoria: "blog",
      autor: "Dra. Elena Rodríguez",
      fechaPublicacion: "18 Dic 2024",
      institucion: "Instituto de Innovación Educativa",
      estado: "Publicado",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      visualizaciones: 2340,
      tipo: "Artículo de Blog",
      tipoMaterial: "blog"
    },
    {
      id: 2,
      titulo: "Conferencia Internacional de IA 2025",
      resumen: "Únete a los expertos mundiales en inteligencia artificial para discutir el futuro de la tecnología.",
      descripcion: "Tres días de conferencias, talleres y networking con los líderes de la industria.",
      categoria: "eventos",
      autor: "Dr. Fernando Martín",
      fechaPublicacion: "15 Dic 2024",
      fechaEvento: "15 Mar 2025",
      institucion: "Centro de Investigación en IA",
      estado: "Publicado",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      asistentes: "500+",
      tipo: "Conferencia",
      tipoMaterial: "eventos"
    },
    {
      id: 3,
      titulo: "Nuevas Becas para Estudiantes de Tecnología",
      resumen: "Anunciamos el programa de becas más grande del año para estudiantes de carreras STEM.",
      descripcion: "Programa que beneficiará a más de 1000 estudiantes con apoyo económico completo.",
      categoria: "noticias",
      autor: "Lic. Carmen Vega",
      fechaPublicacion: "12 Dic 2024",
      institucion: "Fundación Educativa Nacional",
      estado: "Publicado",
      destacado: false,
      imagen: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      visualizaciones: 1876,
      tipo: "Comunicado Oficial",
      tipoMaterial: "noticias"
    }
  ];

  // Listas únicas para los filtros
  const categoriasDisponibles = [
    { value: 'blog', label: 'Blog' },
    { value: 'eventos', label: 'Eventos' },
    { value: 'noticias', label: 'Noticias' }
  ];
  const autoresDisponibles = [...new Set(comunicaciones.map(c => c.autor))].sort();
  const fechasDisponibles = [...new Set(comunicaciones.map(c => c.fechaPublicacion))].sort((a, b) => new Date(b) - new Date(a));

  // Estadísticas calculadas por tipo de comunicación
  const stats = {
    blog: comunicaciones.filter(c => c.tipoMaterial === 'blog').length,
    eventos: comunicaciones.filter(c => c.tipoMaterial === 'eventos').length,
    noticias: comunicaciones.filter(c => c.tipoMaterial === 'noticias').length,
    destacados: comunicaciones.filter(c => c.destacado).length
  };

  // Filtrar comunicaciones
  const filteredComunicaciones = comunicaciones.filter(comunicacion => {
    const matchesSearch = comunicacion.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comunicacion.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comunicacion.tipo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategoria = filtroCategoria === 'todos' || comunicacion.tipoMaterial === filtroCategoria;
    const matchesAutor = filtroAutor === 'todos' || comunicacion.autor === filtroAutor;
    const matchesFecha = filtroFecha === 'todas' || comunicacion.fechaPublicacion === filtroFecha;
    
    return matchesSearch && matchesCategoria && matchesAutor && matchesFecha;
  });

  // Funciones de navegación
  const handleViewComunicacion = (id, tipoMaterial) => {
    if (tipoMaterial === 'blog') {
      navigate(`/dashboard/blog/${id}`);
    } else if (tipoMaterial === 'eventos') {
      navigate(`/dashboard/eventos/${id}`);
    } else if (tipoMaterial === 'noticias') {
      navigate(`/dashboard/noticias/${id}`);
    }
  };

  // Redirección condicional según tipo de comunicación (preparado para backend)
  const handleEditComunicacion = (id, tipoMaterial) => {
    // Redireccionar al formulario correcto según el tipo de comunicación
    if (tipoMaterial === 'blog') {
      navigate(`/dashboard/blogform?edit=${id}`);
    } else if (tipoMaterial === 'eventos') {
      navigate(`/dashboard/Eventsform?edit=${id}`);
    } else if (tipoMaterial === 'noticias') {
      navigate(`/dashboard/Newsform?edit=${id}`);
    } else {
      // Fallback por si hay un tipo no reconocido
      console.error('Tipo de comunicación no reconocido:', tipoMaterial);
      navigate(`/dashboard/comunicacion`);
    }
  };

  const handleNewComunicacion = () => {
    navigate('/dashboard/materiales/nuevo');
    setShowFloatingMenu(false);
  };

  
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowFloatingMenu(false);
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

  // StatCard component
  const StatCard = ({ icon: Icon, title, value }) => (
    <div className="group bg-background-grisclaro rounded-xl shadow-medium p-3 md:p-4 lg:p-6 border border-gray-600 hover:shadow-large transition-all duration-300 ease-out transform hover:scale-105 hover:-translate-y-1">
      <div className="flex items-center space-x-2 md:space-x-3 lg:space-x-4">
        <div className="p-2 md:p-2.5 lg:p-3 bg-background rounded-lg md:rounded-xl">
          <Icon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-text-primary" />
        </div>
        <div>
          <p className="font-oswald text-xl md:text-2xl lg:text-3xl font-bold text-white">{value}</p>
          <p className="font-montserrat text-xs md:text-sm text-white/90">{title}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto pb-2">
          <button 
            onClick={handleBreadcrumbHome}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Comunicación</span>
        </nav>

        {/* Header con título */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-2xl md:text-3xl font-bold text-white">COMUNICACIÓN</h1>
          
          <button 
            onClick={handleNewComunicacion}
            className="bg-text-primary hover:bg-background-secondary text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center justify-center space-x-2 whitespace-nowrap text-sm md:text-base"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span>Nueva publicación</span>
          </button>
        </div>
      </div>

      {/* Grid de estadísticas */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
        <StatCard
          icon={FileText}
          title="Blog"
          value={stats.blog}
        />
        <StatCard
          icon={Calendar}
          title="Eventos"
          value={stats.eventos}
        />
        <StatCard
          icon={MessageSquare}
          title="Noticias"
          value={stats.noticias}
        />
        <StatCard
          icon={Star}
          title="Destacados"
          value={stats.destacados}
        />
      </div>

      {/* Filtros */}
      <div className="bg-gradient-to-r from-text-primary/20 via-text-primary/10 to-text-alternative/20 rounded-2xl p-3 md:p-6 border border-text-primary/30 hover:border-text-primary/50 transition-all duration-500">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Filter className="w-4 h-4 md:w-5 md:h-5 text-text" />
            <h2 className="font-oswald text-base md:text-lg font-semibold text-white">Filtros</h2>
          </div>
          
          {/* Buscador */}
          <div className="relative lg:order-last">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar publicaciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full lg:w-64 bg-background/30 border border-gray-600/50 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-4">
          {/* Filtro por categoría */}
          <div className="space-y-1 md:space-y-2">
            <label className="block font-montserrat text-xs md:text-sm font-medium text-white">Categoría</label>
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-text-primary transition-all duration-300"
            >
              <option value="todos">Todas las categorías</option>
              {categoriasDisponibles.map((categoria) => (
                <option key={categoria.value} value={categoria.value}>{categoria.label}</option>
              ))}
            </select>
          </div>

          {/* Filtro por autor */}
          <div className="space-y-1 md:space-y-2">
            <label className="block font-montserrat text-xs md:text-sm font-medium text-white">Autor</label>
            <select
              value={filtroAutor}
              onChange={(e) => setFiltroAutor(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-text-primary transition-all duration-300"
            >
              <option value="todos">Todos los autores</option>
              {autoresDisponibles.map((autor, index) => (
                <option key={index} value={autor}>{autor}</option>
              ))}
            </select>
          </div>

          {/* Filtro por fecha */}
          <div className="space-y-1 md:space-y-2">
            <label className="block font-montserrat text-xs md:text-sm font-medium text-white">Fecha de publicación</label>
            <select
              value={filtroFecha}
              onChange={(e) => setFiltroFecha(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-text-primary transition-all duration-300"
            >
              <option value="todas">Todas las fechas</option>
              {fechasDisponibles.map((fecha, index) => (
                <option key={index} value={fecha}>{fecha}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid de comunicaciones usando CardDash */}
      <CardDash 
        items={filteredComunicaciones}
        type="comunicacion"
        onViewItem={handleViewComunicacion}
        onEditItem={handleEditComunicacion}
      />

      {/* Footer con información */}
      {filteredComunicaciones.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 p-3 md:p-4 bg-background-grisclaro rounded-lg border border-gray-600">
          <p className="font-montserrat text-text text-xs md:text-sm">
            Mostrando {filteredComunicaciones.length} de {comunicaciones.length} publicaciones
          </p>
          <div className="flex items-center space-x-4 text-xs md:text-sm font-montserrat">
            <span className="text-text">
              Blog: {stats.blog}
            </span>
            <span className="text-text">
              Eventos: {stats.eventos}
            </span>
            <span className="text-text">
              Noticias: {stats.noticias}
            </span>
          </div>
        </div>
      )}

      {/* Menú flotante */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30">
        {showFloatingMenu && (
          <div className="flex flex-col items-center space-y-3 mb-3 animate-in slide-in-from-bottom-2 duration-300">
            <button 
              onClick={handleScrollToTop}
              className="bg-background text-text-primary p-2.5 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
              title="Ir arriba"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            
            <button 
              onClick={handleNewComunicacion}
              className="bg-background text-text-primary p-2.5 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
              title="Nueva publicación"
            >
              <Plus className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        )}
        
        <button 
          onClick={() => setShowFloatingMenu(!showFloatingMenu)}
          className={`bg-text-primary hover:bg-background-secondary text-white p-2.5 md:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 ${showFloatingMenu ? 'rotate-45' : ''}`}
        >
          <Home className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>

      {/* Overlay para cerrar el menú flotante */}
      {showFloatingMenu && (
        <div 
          className="fixed inset-0 z-20" 
          onClick={() => setShowFloatingMenu(false)}
        ></div>
      )}
    </div>
  );
};

export default Comunicacion;