import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Plus, BookOpen, Video, FileImage, Calendar, Newspaper } from 'lucide-react';

export const MaterialesNuevo = ({ onBack = () => {} }) => {
  const navigate = useNavigate();

  // Tipos de materiales disponibles
  const tiposMateriales = [
    {
      id: 'videos',
      titulo: 'Video',
      descripcion: 'Crear material educativo en formato de video',
      icono: Video,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'materiales' // Nueva propiedad
    },
    {
      id: 'libros',
      titulo: 'Libro',
      descripcion: 'Crear material educativo en formato de libro digital',
      icono: BookOpen,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'materiales' // Nueva propiedad
    },
    {
      id: 'infografias',
      titulo: 'Infografía',
      descripcion: 'Crear material educativo visual e informativo',
      icono: FileImage,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'materiales' // Nueva propiedad
    },
    {
      id: 'blog',
      titulo: 'Blog',
      descripcion: 'Crear artículos y posts informativos para la comunidad',
      icono: FileText,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'comunicacion' // Nueva propiedad
    },
    {
      id: 'eventos',
      titulo: 'Eventos',
      descripcion: 'Organizar conferencias, talleres y actividades educativas',
      icono: Calendar,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'comunicacion' // Nueva propiedad
    },
    {
      id: 'noticias',
      titulo: 'Noticias',
      descripcion: 'Publicar novedades y anuncios importantes',
      icono: Newspaper,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary',
      categoria: 'comunicacion' // Nueva propiedad
    }
  ];

  // Funciones de navegación mejoradas
  const handleBackToList = () => {
    try {
      navigate('/dashboard/materiales', { replace: true });
    } catch (error) {
      console.error('Error navigating:', error);
      setTimeout(() => {
        window.location.href = '/dashboard/materiales';
      }, 100);
    }
  };

  const handleBackToDashboard = () => {
    try {
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Error navigating:', error);
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 100);
    }
  };

  const handleSelectMaterialType = async (tipo) => {
    try {
      console.log('Seleccionando tipo:', tipo);
      const tipoSeleccionado = tiposMateriales.find(t => t.id === tipo);
      
      if (!tipoSeleccionado) {
        console.error('Tipo de material no encontrado:', tipo);
        return;
      }

      // Mapeo directo a los formularios que ya tienes
      const routeMapping = {
        'blog': '/dashboard/blogform',
        'noticias': '/dashboard/Newsform', 
        'eventos': '/dashboard/Eventsform',
        'videos': '/dashboard/Videoform',
        'libros': '/dashboard/Bookform',
        'infografias': '/dashboard/InfographicsForm'
      };

      const targetRoute = routeMapping[tipo];
      
      if (targetRoute) {
        // Guardar información de la categoría para que los formularios sepan dónde redirigir
        sessionStorage.setItem('tipoMaterialSeleccionado', JSON.stringify(tipoSeleccionado));
        sessionStorage.setItem('redirectAfterSuccess', tipoSeleccionado.categoria === 'comunicacion' ? '/dashboard/comunicacion' : '/dashboard/materiales');
        
        setTimeout(() => {
          try {
            navigate(targetRoute, { 
              state: { 
                tipoSeleccionado,
                redirectAfterSuccess: tipoSeleccionado.categoria === 'comunicacion' ? '/dashboard/comunicacion' : '/dashboard/materiales'
              },
              replace: false
            });
          } catch (navError) {
            console.error('Navigation failed, using fallback:', navError);
            window.location.href = targetRoute;
          }
        }, 50);
      } else {
        console.error('Ruta no encontrada para tipo:', tipo);
      }
      
    } catch (error) {
      console.error('Error selecting material type:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            type="button"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            type="button"
          >
            Materiales
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Nuevo material</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="font-oswald text-3xl font-bold text-white mb-2">Crear nuevo material</h1>
            <p className="font-montserrat text-text">Selecciona el tipo de material que deseas crear</p>
          </div>
          
          <button 
            onClick={handleBackToList}
            className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
            type="button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Cancelar</span>
          </button>
        </div>
      </div>

      {/* Selector de tipo de material - Separado por categorías */}
      <div className="space-y-8">
        {/* Sección Comunicación */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {tiposMateriales
              .filter(tipo => tipo.categoria === 'comunicacion')
              .map((tipo) => {
                const IconComponent = tipo.icono;
                return (
                  <div
                    key={tipo.id}
                    onClick={() => handleSelectMaterialType(tipo.id)}
                    className={`group cursor-pointer bg-gradient-to-br ${tipo.color} hover:${tipo.colorHover} rounded-2xl p-6 border-2 ${tipo.borderColor} hover:border-white/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectMaterialType(tipo.id);
                      }
                    }}
                  >
                    <div className="text-center space-y-5">
                      {/* Icono */}
                      <div className={`inline-flex items-center justify-center w-18 h-18 ${tipo.iconBg} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-9 h-9 text-white" />
                      </div>

                      {/* Contenido */}
                      <div className="space-y-2">
                        <h3 className="font-oswald text-xl font-bold text-white group-hover:text-white/90 transition-colors duration-300">
                          {tipo.titulo}
                        </h3>
                        <p className="font-montserrat text-white/80 text-sm leading-relaxed">
                          {tipo.descripcion}
                        </p>
                      </div>

                      {/* Indicador de acción */}
                      <div className="flex items-center justify-center space-x-2 text-white/70 group-hover:text-white transition-colors duration-300">
                        <span className="font-montserrat text-sm font-medium">Seleccionar</span>
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Sección Materiales Educativos */}
        <div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {tiposMateriales
              .filter(tipo => tipo.categoria === 'materiales')
              .map((tipo) => {
                const IconComponent = tipo.icono;
                return (
                  <div
                    key={tipo.id}
                    onClick={() => handleSelectMaterialType(tipo.id)}
                    className={`group cursor-pointer bg-gradient-to-br ${tipo.color} hover:${tipo.colorHover} rounded-2xl p-6 border-2 ${tipo.borderColor} hover:border-white/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectMaterialType(tipo.id);
                      }
                    }}
                  >
                    <div className="text-center space-y-5">
                      {/* Icono */}
                      <div className={`inline-flex items-center justify-center w-18 h-18 ${tipo.iconBg} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-9 h-9 text-white" />
                      </div>

                      {/* Contenido */}
                      <div className="space-y-2">
                        <h3 className="font-oswald text-xl font-bold text-white group-hover:text-white/90 transition-colors duration-300">
                          {tipo.titulo}
                        </h3>
                        <p className="font-montserrat text-white/80 text-sm leading-relaxed">
                          {tipo.descripcion}
                        </p>
                      </div>

                      {/* Indicador de acción */}
                      <div className="flex items-center justify-center space-x-2 text-white/70 group-hover:text-white transition-colors duration-300">
                        <span className="font-montserrat text-sm font-medium">Seleccionar</span>
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Información adicional actualizada */}
      <div className="bg-background-grisclaro rounded-xl p-6 border border-gray-600">
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-text-primary rounded-lg flex-shrink-0">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-oswald text-lg font-bold text-white mb-2">Información sobre los tipos de material</h3>
            <div className="space-y-3 font-montserrat text-sm text-text">
              <div className="mb-4">
                <h4 className="font-semibold text-text-alternative mb-2">Comunicación:</h4>
                <div className="space-y-2 ml-4">
                  <div><span className="font-semibold text-text-alternative">Blog:</span> Artículos informativos, tutoriales escritos y contenido de reflexión para la comunidad.</div>
                  <div><span className="font-semibold text-text-alternative">Eventos:</span> Organización de conferencias, talleres, webinars y actividades presenciales o virtuales.</div>
                  <div><span className="font-semibold text-text-alternative">Noticias:</span> Anuncios importantes, novedades institucionales y comunicados relevantes.</div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-text-alternative mb-2">Materiales Educativos:</h4>
                <div className="space-y-2 ml-4">
                  <div><span className="font-semibold text-text-alternative">Videos:</span> Ideales para tutoriales, cursos completos, masterclasses y contenido audiovisual educativo.</div>
                  <div><span className="font-semibold text-text-alternative">Libros:</span> Perfectos para manuales, guías detalladas, documentación técnica y material de referencia.</div>
                  <div><span className="font-semibold text-text-alternative">Infografías:</span> Excelentes para presentar información visual, estadísticas, procesos y conceptos de forma gráfica.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialesNuevo;