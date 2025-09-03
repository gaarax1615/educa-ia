import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Filter, 
  BookOpen, 
  Clock,
  Video,
  Image,
  Star,
  FileText,
  Home
} from 'lucide-react';
import CardDash from './CardsDash';

export const Materiales = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('todos');
  const [filtroAutor, setFiltroAutor] = useState('todos');
  const [filtroFecha, setFiltroFecha] = useState('todas');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);
  
  // TODO: Descomentar cuando el hook esté disponible
  // const { getMateriales } = useApi();
  
  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchMateriales = async () => {
  //     try {
  //       const materiales = await getMateriales();
  //       setMateriales(materiales);
  //     } catch (error) {
  //       console.error('Error al cargar materiales:', error);
  //     }
  //   };
  //   fetchMateriales();
  // }, [getMateriales]);
  
  // Detectar scroll para fijar filtros
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Datos de prueba - TODO: Reemplazar con datos del API
  const materiales = [
    {
      id: 1,
      titulo: "Fundamentos de Python para Principiantes",
      resumen: "Serie de videos que cubren desde la instalación hasta programación orientada a objetos en Python.",
      categoria: "videos",
      autor: "Dr. Carlos Mendoza",
      fechaPublicacion: "20 Dic 2024",
      institucion: "Universidad de Guanajuato",
      estado: "Publicado",
      destacado: true,
      duracion: "2h 30min",
      imagen: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      visualizaciones: 1250,
      tipo: "Video Tutorial",
      tipoMaterial: "videos"
    },
    {
      id: 2,
      titulo: "Diseño UX/UI Moderno - Guía Completa",
      resumen: "Manual completo sobre principios de diseño y mejores prácticas en UX/UI moderno.",
      categoria: "libros",
      autor: "Dra. Ana García",
      fechaPublicacion: "15 Dic 2024",
      institucion: "CIDESI",
      estado: "Publicado",
      destacado: false,
      paginas: "350 páginas",
      imagen: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      descargas: 890,
      tipo: "Manual Técnico",
      tipoMaterial: "libros"
    },
    {
      id: 3,
      titulo: "Machine Learning en 2024 - Tendencias",
      resumen: "Infografía visual sobre las tendencias actuales en inteligencia artificial y machine learning.",
      categoria: "infografias",
      autor: "Dr. José Martínez",
      fechaPublicacion: "10 Dic 2024",
      institucion: "Instituto Tecnológico de Chihuahua",
      estado: "Publicado",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=300&fit=crop&crop=center",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
      visualizaciones: 2150,
      tipo: "Infografía Técnica",
      tipoMaterial: "infografias"
    }
  ];

  // Listas únicas para los filtros
  const categoriasDisponibles = [
    { value: 'videos', label: 'Videos' },
    { value: 'libros', label: 'Libros' },
    { value: 'infografias', label: 'Infografías' }
  ];
  const autoresDisponibles = [...new Set(materiales.map(m => m.autor))].sort();
  const fechasDisponibles = [...new Set(materiales.map(m => m.fechaPublicacion))].sort((a, b) => new Date(b) - new Date(a));

  // Estadísticas calculadas por tipo de material
  const stats = {
    videos: materiales.filter(m => m.tipoMaterial === 'videos').length,
    libros: materiales.filter(m => m.tipoMaterial === 'libros').length,
    infografias: materiales.filter(m => m.tipoMaterial === 'infografias').length,
    destacados: materiales.filter(m => m.destacado).length
  };

  // Filtrar materiales
  const filteredMateriales = materiales.filter(material => {
    const matchesSearch = material.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.tipo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategoria = filtroCategoria === 'todos' || material.tipoMaterial === filtroCategoria;
    const matchesAutor = filtroAutor === 'todos' || material.autor === filtroAutor;
    const matchesFecha = filtroFecha === 'todas' || material.fechaPublicacion === filtroFecha;
    
    return matchesSearch && matchesCategoria && matchesAutor && matchesFecha;
  });

  // Funciones de navegación
  const handleViewMaterial = (id, tipoMaterial) => {
    if (tipoMaterial === 'videos') {
      navigate(`/dashboard/materiales/${id}`);
    } else if (tipoMaterial === 'libros' || tipoMaterial === 'infografias') {
      navigate(`/dashboard/libro/${id}`);
    }
  };

  // Redirección condicional según tipo de material (preparado para backend)
  const handleEditMaterial = (id, tipoMaterial) => {
    // Redireccionar al formulario correcto según el tipo de material
    if (tipoMaterial === 'videos') {
      navigate(`/dashboard/Videoform?edit=${id}`);
    } else if (tipoMaterial === 'libros') {
      navigate(`/dashboard/Bookform?edit=${id}`);
    } else if (tipoMaterial === 'infografias') {
      navigate(`/dashboard/InfographicsForm?edit=${id}`);
    } else {
      // Fallback por si hay un tipo no reconocido
      console.error('Tipo de material no reconocido:', tipoMaterial);
      navigate(`/dashboard/materiales`);
    }
  };

  const handleNewMaterial = () => {
    navigate('/dashboard/materiales/nuevo');
    setShowFloatingMenu(false);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowFloatingMenu(false);
  };

  const handleGoHome = () => {
    navigate('/dashboard');
    setShowFloatingMenu(false);
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

  // StatCard component
  const StatCard = ({ icon: Icon, title, value, color = "bg-blue-500" }) => (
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
          <span className="text-white">Materiales</span>
        </nav>

        {/* Header con título */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-2xl md:text-3xl font-bold text-white">MATERIALES</h1>
          
          <button 
            onClick={handleNewMaterial}
            className="bg-text-primary hover:bg-background-secondary text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center justify-center space-x-2 whitespace-nowrap text-sm md:text-base"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span>Nuevo material</span>
          </button>
        </div>
      </div>

      {/* Grid de estadísticas */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
        <StatCard
          icon={Video}
          title="Videos"
          value={stats.videos}
        />
        <StatCard
          icon={BookOpen}
          title="Libros"
          value={stats.libros}
        />
        <StatCard
          icon={Image}
          title="Infografías"
          value={stats.infografias}
        />
        <StatCard
          icon={Star}
          title="Destacados"
          value={stats.destacados}
        />
      </div>

      {/* Filtros iniciales */}
      <div className="bg-gradient-to-r from-text-primary/20 via-text-primary/10 to-text-alternative/20 rounded-2xl p-3 md:p-6 border border-text-primary/30 hover:border-text-primary/50 transition-all duration-500">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Filter className="w-4 h-4 md:w-5 md:h-5 text-text" />
            <h2 className="font-oswald text-base md:text-lg font-semibold text-white">Filtros</h2>
          </div>
          
          {/* Buscador junto a filtros */}
          <div className="relative lg:order-last">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar materiales..."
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
              <option value="todos">Todos los materiales</option>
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

          {/* Filtro por fecha de publicación */}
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

      {/* Grid de materiales usando CardDash */}
      <CardDash 
        items={filteredMateriales}
        type="materiales"
        onViewItem={handleViewMaterial}
        onEditItem={handleEditMaterial}
      />

      {/* Footer con información */}
      {filteredMateriales.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 p-3 md:p-4 bg-background-grisclaro rounded-lg border border-gray-600">
          <p className="font-montserrat text-text text-xs md:text-sm">
            Mostrando {filteredMateriales.length} de {materiales.length} materiales
          </p>
          <div className="flex items-center space-x-4 text-xs md:text-sm font-montserrat">
            <span className="text-text">
              Videos: {stats.videos}
            </span>
            <span className="text-text">
              Libros: {stats.libros}
            </span>
            <span className="text-text">
              Infografías: {stats.infografias}
            </span>
          </div>
        </div>
      )}

      {/* Menú flotante mejorado */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30">
        {/* Burbujas de opciones */}
        {showFloatingMenu && (
          <div className="flex flex-col items-center space-y-3 mb-3 animate-in slide-in-from-bottom-2 duration-300">
          
            {/* Botón para buscar/ir arriba */}
            <button 
              onClick={handleScrollToTop}
              className="bg-background text-text-primary p-2.5 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
              title="Ir a filtros"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            
            {/* Botón para agregar material */}
            <button 
              onClick={handleNewMaterial}
              className="bg-background text-text-primary p-2.5 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
              title="Agregar material"
            >
              <Plus className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        )}
        
        {/* Botón principal del menú */}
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

export default Materiales;