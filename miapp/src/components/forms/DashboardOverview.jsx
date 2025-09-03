import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, Layers, Calendar, Newspaper, FileText, BookOpen, MessageCircle, ArrowRight, Video, Image, PenTool, ChevronDown } from 'lucide-react';

export const DashboardOverview = ({ username = "Usuario" }) => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  // Datos simulados - estos deberían venir de tu API/estado
  const statsData = {
    instituciones: 21,
    miembros: { total: 26, porConfirmar: 20 },
    comunicacion: { total: 21, blogs: 12, eventos: 4, noticias: 5 },
    materiales: { total: 24, videos: 9, libros: 8, infografias: 7 }
  };

  // Datos unificados para todos los contenidos - solo un ejemplo de cada tipo
  const allContentData = {
    blogs: [
      { 
        id: 1, 
        titulo: "El futuro de la educación digital", 
        autor: "Carlos Rivera", 
        fecha: "06/08/2025", 
        categoria: "Tecnología", 
        tipo: "blog", 
        imagen: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=100&fit=crop&crop=center" 
      }
    ],
    eventos: [
      { 
        id: 1, 
        nombre: "Conferencia de Innovación Educativa", 
        tipo: "evento", 
        categoria: "Conferencia", 
        fecha: "15/08/2025", 
        autor: "Organizadores", 
        imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100&h=100&fit=crop&crop=center" 
      }
    ],
    noticias: [
      { 
        id: 1, 
        titulo: "Nueva plataforma de aprendizaje lanzada", 
        fecha: "07/08/2025", 
        autor: "Redacción", 
        tipo: "noticia", 
        categoria: "Lanzamiento", 
        imagen: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop&crop=center" 
      }
    ],
    videos: [
      { 
        id: 1, 
        titulo: "Introducción a la Inteligencia Artificial", 
        autor: "Dr. Rodríguez", 
        fecha: "06/08/2025", 
        tipo: "video", 
        categoria: "IA", 
        imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop&crop=center" 
      }
    ],
    libros: [
      { 
        id: 1, 
        titulo: "Innovación en Educación Superior", 
        autor: "María Fernández", 
        fecha: "05/08/2025", 
        tipo: "libro", 
        categoria: "Innovación", 
        imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&h=100&fit=crop&crop=center" 
      }
    ],
    infografias: [
      { 
        id: 1, 
        titulo: "Estadísticas de Educación Digital 2025", 
        autor: "Equipo de Diseño", 
        categoria: "Estadísticas", 
        fecha: "06/08/2025", 
        tipo: "infografia", 
        imagen: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop&crop=center" 
      }
    ]
  };

  // Filtros disponibles
  const filters = [
    { key: 'all', label: 'Ver todo', icon: Layers, count: Object.values(allContentData).flat().length },
    { key: 'blogs', label: 'Blogs', icon: PenTool, count: allContentData.blogs.length },
    { key: 'eventos', label: 'Eventos', icon: Calendar, count: allContentData.eventos.length },
    { key: 'noticias', label: 'Noticias', icon: Newspaper, count: allContentData.noticias.length },
    { key: 'videos', label: 'Videos', icon: Video, count: allContentData.videos.length },
    { key: 'libros', label: 'Libros', icon: BookOpen, count: allContentData.libros.length },
    { key: 'infografias', label: 'Infografías', icon: Image, count: allContentData.infografias.length }
  ];

  // Obtener datos filtrados
  const getFilteredData = () => {
    if (activeFilter === 'all') {
      return Object.entries(allContentData).map(([key, items]) => 
        items.map(item => ({ ...item, sourceType: key }))
      ).flat().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    }
    return allContentData[activeFilter] || [];
  };

  // Funciones de navegación usando React Router
  const navigateTo = (section) => {
    navigate(`/dashboard/${section}`);
  };

  // Función para manejar clics en elementos de las tablas
  const handleItemClick = (category, itemId) => {
    const routeMap = {
      blogs: `/dashboard/blog/${itemId}`,
      eventos: `/dashboard/eventos/${itemId}`,
      noticias: `/dashboard/noticias/${itemId}`,
      videos: `/dashboard/materiales/${itemId}`,
      libros: `/dashboard/libro/${itemId}`,
      infografias: `/dashboard/material/${itemId}`,
      // Para casos donde venga sourceType
      blog: `/dashboard/blog/${itemId}`,
      evento: `/dashboard/eventos/${itemId}`,
      noticia: `/dashboard/noticias/${itemId}`,
      video: `/dashboard/materiales/${itemId}`,
      libro: `/dashboard/libro/${itemId}`,
      infografia: `/dashboard/material/${itemId}`
    };

    const route = routeMap[category];
    if (route) {
      navigate(route);
    }
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, linkText, linkAction }) => (
    <div 
      onClick={linkAction}
      className="group bg-background-grisclaro rounded-xl shadow-medium p-4 lg:p-6 border border-gray-600 hover:border-text-primary/50 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer min-h-[180px] sm:min-h-[200px] flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-montserrat font-medium text-text text-sm group-hover:text-white transition-colors duration-300 mb-2">{title}</h3>
          <p className="font-oswald text-2xl sm:text-3xl font-bold text-white group-hover:text-text-primary transition-colors duration-300">{value}</p>
          {subtitle && (
            <p className="font-montserrat text-xs sm:text-sm text-text-alternative group-hover:text-text-alternative/80 transition-colors duration-300 mt-1 line-clamp-3 leading-relaxed">{subtitle}</p>
          )}
        </div>
        <div className="p-2 sm:p-3 bg-background rounded-xl group-hover:bg-text-primary/10 transition-all duration-300 flex-shrink-0">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-text-primary group-hover:text-text-primary group-hover:scale-110 transition-all duration-300" />
        </div>
      </div>
      {linkText && (
        <div className="flex items-center space-x-2 text-text-primary hover:text-text-alternative font-montserrat text-xs sm:text-sm font-medium transition-all duration-300 group-hover:translate-x-1 mt-auto">
          <span className="truncate">{linkText}</span>
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" />
        </div>
      )}
    </div>
  );

  const UnifiedTable = () => {
    const filteredData = getFilteredData();

    return (
      <div className="bg-background-grisclaro rounded-xl shadow-medium border border-gray-600 hover:border-text-primary/30 hover:shadow-large transition-all duration-300 ease-out overflow-hidden">
        {/* Header con título */}
        <div className="p-6 border-b border-gray-600 bg-gradient-to-r from-background-grisclaro to-background">
          <h3 className="font-oswald text-lg font-semibold text-white">Contenido y Materiales</h3>
        </div>
        
        {/* Filtros como carrusel horizontal - MEJORADO PARA MÓVIL */}
        <div className="border-b border-gray-600 bg-background-grisclaro/50">
          <div className="p-4">
            {/* Indicador de deslizar en móvil */}
            <div className="flex items-center justify-between mb-3 sm:hidden">
              <span className="text-text-alternative text-xs font-medium">Filtros disponibles</span>
              <span className="text-text-alternative text-xs flex items-center gap-1">
                <span>Desliza</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-text-primary rounded-full"></div>
                  <div className="w-1 h-1 bg-text-alternative rounded-full"></div>
                  <div className="w-1 h-1 bg-text-alternative rounded-full"></div>
                </div>
              </span>
            </div>
            
            {/* Carrusel de filtros */}
            <div className="relative">
              {/* Gradiente izquierdo para indicar scroll */}
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-background-grisclaro/50 to-transparent z-10 pointer-events-none sm:hidden"></div>
              
              {/* Gradiente derecho para indicar scroll */}
              <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-background-grisclaro/50 to-transparent z-10 pointer-events-none sm:hidden"></div>
              
              {/* Contenedor del carrusel */}
              <div className="flex gap-3 overflow-x-auto scrollbar-none pb-2 scroll-smooth">
                {filters.map((filter, index) => {
                  const Icon = filter.icon;
                  const isActive = activeFilter === filter.key;
                  
                  return (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-montserrat text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 min-w-fit ${
                        isActive 
                          ? 'bg-text-primary text-white shadow-md transform scale-105' 
                          : 'bg-background/40 text-text hover:bg-background/60 hover:text-white hover:scale-102'
                      } ${
                        // Añadir margen extra al primer y último elemento para mejor UX en móvil
                        index === 0 ? 'ml-2 sm:ml-0' : ''
                      } ${
                        index === filters.length - 1 ? 'mr-2 sm:mr-0' : ''
                      }`}
                      style={{
                        // Asegurar que el botón activo esté visible al seleccionarlo
                        scrollMargin: '16px'
                      }}
                    >
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-text-primary'}`} />
                      <span className="font-medium">{filter.label}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : 'bg-text-primary/20 text-text-primary'
                      }`}>
                        {filter.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Contenido de la tabla */}
        <div className="p-6">
          {/* Indicador de elementos */}
          {filteredData.length > 0 && (
            <div className="flex items-center justify-between mb-4 text-text-alternative text-sm">
              <span>Mostrando {filteredData.length} elementos</span>
              {filteredData.length > 8 && (
                <div className="flex items-center gap-1">
                  <span>Desliza para ver más</span>
                  <ChevronDown className="w-3 h-3 transform rotate-180" />
                </div>
              )}
            </div>
          )}

          {/* Tabla con estructura tradicional */}
          <div className="relative">
            {/* Gradients para indicar scroll */}
            {filteredData.length > 8 && (
              <>
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-background-grisclaro via-background-grisclaro/80 to-transparent z-10 pointer-events-none opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-background-grisclaro via-background-grisclaro/90 to-transparent z-10 pointer-events-none"></div>
              </>
            )}
            
            {/* Contenedor scrolleable */}
            <div className="max-h-96 overflow-y-auto scrollbar-none">
              {filteredData.length > 0 ? (
                <table className="w-full">
                  <thead className="sticky top-0 bg-background-grisclaro z-20">
                    <tr className="border-b border-gray-600">
                      <th className="text-left p-3 font-montserrat text-xs font-semibold text-text-primary uppercase tracking-wider">
                        Título
                      </th>
                      <th className="text-left p-3 font-montserrat text-xs font-semibold text-text-primary uppercase tracking-wider hidden sm:table-cell">
                        Autor
                      </th>
                      <th className="text-left p-3 font-montserrat text-xs font-semibold text-text-primary uppercase tracking-wider hidden md:table-cell">
                        Categoría
                      </th>
                      <th className="text-left p-3 font-montserrat text-xs font-semibold text-text-primary uppercase tracking-wider hidden sm:table-cell">
                        Fecha
                      </th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  
                  <tbody>
                    {filteredData.map((item, index) => {
                      const displayTitle = item.titulo || item.nombre;
                      const itemType = item.tipo;
                      const sourceType = item.sourceType || itemType;
                      
                      return (
                        <tr 
                          key={`${sourceType}-${item.id}`}
                          onClick={() => handleItemClick(sourceType, item.id)}
                          className="border-b border-gray-600/50 hover:bg-background/40 transition-all duration-200 group cursor-pointer"
                        >
                          {/* Título con miniatura - Optimizado para móvil */}
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="flex-shrink-0">
                                <img 
                                  src={item.imagen} 
                                  alt={displayTitle}
                                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover border border-gray-600/50 shadow-sm"
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                  }}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h5 className="font-montserrat font-medium text-white text-sm group-hover:text-text-primary transition-colors duration-200 line-clamp-2 leading-snug">
                                  {displayTitle}
                                </h5>
                                {/* Mostrar info adicional en móvil */}
                                <div className="mt-1 sm:hidden">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs text-text-alternative">{item.autor}</span>
                                    <span className="text-xs text-text-alternative">•</span>
                                    <span className="text-xs text-text-alternative">{item.fecha}</span>
                                  </div>
                                  <span className="inline-flex px-2 py-1 mt-1 text-xs font-medium rounded-full border bg-background text-yellow-300 border-yellow-500/40">
                                    {item.categoria}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Autor - Oculto en móvil */}
                          <td className="p-3 hidden sm:table-cell">
                            <span className="font-montserrat text-sm text-text-alternative">
                              {item.autor}
                            </span>
                          </td>

                          {/* Categoría - Oculto en móvil pequeño */}
                          <td className="p-3 hidden md:table-cell">
                            <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full border bg-background text-yellow-300 border-yellow-500/40">
                              {item.categoria}
                            </span>
                          </td>

                          {/* Fecha - Oculto en móvil */}
                          <td className="p-3 hidden sm:table-cell">
                            <span className="font-montserrat text-sm text-text-alternative">
                              {item.fecha}
                            </span>
                          </td>

                          {/* Acción */}
                          <td className="p-3">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <ArrowRight className="w-4 h-4 text-text-primary" />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-12">
                  <div className="text-text-alternative/50 mb-2">
                    <FileText className="w-8 h-8 mx-auto" />
                  </div>
                  <p className="font-montserrat text-text text-sm">
                    No hay contenido disponible para este filtro
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 p-2">
      {/* Mensaje de bienvenida */}
      <div className="bg-gradient-to-r from-text-primary/20 via-text-primary/10 to-text-alternative/20 rounded-2xl p-8 border border-text-primary/30 hover:border-text-primary/50 transition-all duration-500 hover:shadow-large transform hover:scale-[1.02]">
        <h1 className="font-oswald text-3xl font-bold text-white mb-3 leading-tight">
          ¡Bienvenido/a, <span className="text-text-primary">{username}</span>!
        </h1>
        <p className="font-montserrat text-text text-lg leading-relaxed">
          Esta es tu vista principal, donde puedes revisar el estado de tus iniciativas, eventos y últimas noticias de la plataforma.
        </p>
      </div>

      {/* Grid de estadísticas principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          icon={Building2}
          title="Instituciones"
          value={statsData.instituciones}
          linkText="Ver instituciones"
          linkAction={() => navigateTo('instituciones')}
        />
        
        <StatCard
          icon={Users}
          title="Miembros"
          value={statsData.miembros.total}
          subtitle={`${statsData.miembros.porConfirmar} por confirmar`}
          linkText="Ver miembros"
          linkAction={() => navigateTo('integrantes')}
        />
        
        <StatCard
          icon={MessageCircle}
          title="Comunicación"
          value={statsData.comunicacion.total}
          subtitle={`${statsData.comunicacion.blogs} blogs • ${statsData.comunicacion.eventos} eventos • ${statsData.comunicacion.noticias} noticias`}
          linkText="Ver comunicación"
          linkAction={() => navigateTo('comunicacion')}
        />

        <StatCard
          icon={FileText}
          title="Materiales"
          value={statsData.materiales.total}
          subtitle={`${statsData.materiales.videos} videos • ${statsData.materiales.libros} libros • ${statsData.materiales.infografias} infografías`}
          linkText="Ver materiales"
          linkAction={() => navigateTo('materiales')}
        />
      </div>

      {/* Tabla unificada con filtros */}
      <UnifiedTable />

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
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }

        /* Scrollbar personalizado para el carrusel */
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }

        /* Scroll suave para el carrusel */
        .scroll-smooth {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default DashboardOverview;