import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Edit3, 
  Save, 
  X, 
  CheckCircle, 
  Eye, 
  MessageSquare,
  Newspaper,
  CalendarDays,
  Sparkles,
  Plus,
  Hash,
  ThumbsUp,
  MessageCircle,
  Users,
  MapPin,
  Calendar,
  Clock,
  Star,
  FileText,
  Settings,
  User
} from 'lucide-react';

import { NavbarHome } from '../components/NavbarHome';

const PersonPage = () => {
  const navigate = useNavigate();

  // Estados del perfil
  const [profileData, setProfileData] = useState({
    nombre: "Dr. Patricia Ramírez",
    username: "@patricia.ramirez",
    descripcion: "Especialista en tecnologías educativas con más de 10 años de experiencia. Apasionada por la innovación en el aprendizaje digital y la transformación educativa.",
    institucion: "Universidad Tecnológica de Tijuana",
    ubicacion: "Tijuana, Baja California",
    fechaRegistro: "Enero 2023"
  });

  // Estados de imágenes temporales
  const [tempImages, setTempImages] = useState({
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=400&fit=crop&crop=center",
    profileSettings: { scale: 1, position: { x: 0, y: 0 } },
    coverSettings: { scale: 1, position: { x: 0, y: 0 } }
  });

  // Estados de edición
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [progressWidth, setProgressWidth] = useState(0);
  const [tempProfileData, setTempProfileData] = useState({ ...profileData });

  // Datos del contenido del usuario
  const userContent = [
    {
      id: 1,
      titulo: "Avances en Tecnología Educativa para 2025",
      resumen: "Exploramos las últimas tendencias en tecnología educativa y cómo están transformando el aprendizaje digital.",
      categoria: "blog",
      fechaPublicacion: "22 Dic 2024",
      estado: "Publicado",
      destacado: true,
      tiempoLectura: "8 min",
      imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center",
      vistas: 1450,
      likes: 89,
      comentarios: 23,
      tipo: "Artículo de Blog",
      tipoMaterial: "blog",
      etiquetas: ["tecnología", "educación", "innovación"]
    },
    {
      id: 2,
      titulo: "Metodologías Ágiles en la Educación Moderna",
      resumen: "Cómo implementar metodologías ágiles en el aula para mejorar el proceso de enseñanza-aprendizaje.",
      categoria: "blog",
      fechaPublicacion: "14 Dic 2024",
      estado: "Publicado",
      destacado: false,
      tiempoLectura: "12 min",
      imagen: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop&crop=center",
      vistas: 987,
      likes: 67,
      comentarios: 18,
      tipo: "Artículo Educativo",
      tipoMaterial: "blog",
      etiquetas: ["metodología", "educación", "agilidad"]
    },
    {
      id: 3,
      titulo: "Conferencia Internacional de IA Educativa",
      resumen: "Participación como ponente principal en conferencia sobre inteligencia artificial aplicada a la educación.",
      categoria: "eventos",
      fechaPublicacion: "10 Dic 2024",
      fechaEvento: "15 Mar 2025",
      ubicacion: "Centro de Convenciones UTT",
      estado: "Próximo",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop&crop=center",
      registrados: 234,
      tipo: "Conferencia",
      tipoMaterial: "eventos",
      etiquetas: ["IA", "conferencia", "educación"]
    }
  ];

  // Función para mostrar mensaje de éxito
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setProgressWidth(0);
    
    setTimeout(() => setProgressWidth(100), 100);
    
    setTimeout(() => {
      setShowSuccessMessage(false);
      setProgressWidth(0);
    }, 2500);
  };

  // Manejar edición de información personal
  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setTempProfileData({ ...profileData });
  };

  // Función para guardar cambios permanentemente
  const handleSaveAllChanges = () => {
    // Aquí podrías enviar los datos al servidor
    // Por ahora solo actualizamos el perfil y mostramos mensaje
    setProfileData({ ...tempProfileData });
    setIsEditingProfile(false);
    
    // También podrías enviar las imágenes al servidor aquí
    console.log('Guardando cambios permanentes:', {
      profileData: tempProfileData,
      images: tempImages
    });
    
    showSuccess('¡Todos los cambios guardados permanentemente!');
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setTempProfileData({ ...profileData });
  };

  // Funciones de navegación
  const handleViewContent = (id, tipo) => {
    if (tipo === 'blog') {
      navigate(`/dashboard/blog/${id}`);
    } else if (tipo === 'noticias') {
      navigate(`/dashboard/noticias/${id}`);
    } else if (tipo === 'eventos') {
      navigate(`/dashboard/eventos/${id}`);
    }
  };

  const handleEditContent = (id, tipo) => {
    if (tipo === 'blog') {
      navigate(`/dashboard/blog/${id}/editar`);
    } else if (tipo === 'noticias') {
      navigate(`/dashboard/noticias/${id}/editar`);
    } else if (tipo === 'eventos') {
      navigate(`/dashboard/eventos/${id}/editar`);
    }
  };

  // Componente de tarjeta de contenido
  const ContentCard = ({ content }) => {
    const getCategoryColor = (categoria) => {
      const colorMap = {
        'blog': 'bg-background text-text-primary border border-text-alternative',
        'noticias': 'bg-background text-text-primary border border-text-alternative',
        'eventos': 'bg-background text-text-primary border border-text-alternative',
        'destacados': 'bg-background text-text-primary border border-text-alternative'
      };
      return colorMap[categoria] || 'bg-gray-600';
    };

    const getCategoryIcon = (categoria) => {
      const iconMap = {
        'blog': <MessageSquare className="w-3 h-3 mr-1 text-text-alternative" />,
        'noticias': <Newspaper className="w-3 h-3 mr-1 text-text-alternative" />,
        'eventos': <CalendarDays className="w-3 h-3 mr-1 text-text-alternative" />,
        'destacados': <Sparkles className="w-3 h-3 mr-1 text-text-alternative" />,
        'material': <MessageSquare className="w-3 h-3 mr-1 text-text-alternative" />
      };
      return iconMap[categoria] || <FileText className="w-3 h-3 mr-1" />;
    };

    const getCategoryLabel = (categoria) => {
      const labelMap = {
        'blog': 'Blog',
        'noticias': 'Noticia',
        'eventos': 'Evento',
        'destacados': 'Destacado'
      };
      return labelMap[categoria] || 'Contenido';
    };

    return (
      <div className="group bg-background-grisclaro rounded-xl overflow-hidden border border-gray-600 hover:border-text-primary/50 hover:shadow-large transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1">
        <div className="relative">
          <img 
            src={content.imagen} 
            alt={content.titulo}
            className="w-full h-40 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center";
            }}
          />
          
          {/* Badge de categoría */}
          <div className="absolute top-2 md:top-3 left-2 md:left-3">
            <span className={`inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold text-yellow-500 rounded-lg ${getCategoryColor(content.categoria)}`}>
              {getCategoryIcon(content.categoria)} {getCategoryLabel(content.categoria)}
            </span>
          </div>

          {/* Badge destacado */}
          {content.destacado && (
            <div className="absolute top-2 md:top-3 right-2 md:right-3">
              <span className="inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold bg-yellow-500 text-black rounded-full">
                <Star className="w-3 h-3 mr-1" />
                Destacado
              </span>
            </div>
          )}

          {/* Overlay de interacción */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-text-alternative bg-background-grisclaro py-2 px-2 rounded-lg font-montserrat text-xs md:text-sm font-medium">
              {content.tipo}
            </span>
            {/* Etiquetas */}
            {content.etiquetas && content.etiquetas.length > 0 && (
              <div className="flex items-center space-x-1">
                <Hash className="w-3 h-3 text-text" />
                <span className="font-os text-xs text-text">
                  {content.etiquetas.slice(0, 2).join(', ')}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="font-oswald text-lg md:text-xl font-bold text-white group-hover:text-text-primary transition-colors duration-300 leading-tight">
              {content.titulo}
            </h3>
            <p className="font-montserrat text-sm text-text leading-relaxed line-clamp-3">
              {content.resumen}
            </p>
          </div>

          {/* Información adicional específica */}
          {content.ubicacion && (
            <div className="flex items-center space-x-2 text-xs text-text">
              <MapPin className="w-3 h-3" />
              <span>{content.ubicacion}</span>
            </div>
          )}

          <div className="flex items-center space-x-3 pt-2 border-t border-gray-600">
            <div className="flex-1 min-w-0">
              <p className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300 truncate">
                Publicado el {content.fechaPublicacion}
              </p>
              <p className="font-montserrat text-xs text-text truncate">
                {content.estado}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
            <button 
              onClick={() => handleViewContent(content.id, content.tipoMaterial)}
              className="flex items-center justify-center space-x-2 bg-transparent border border-text-primary text-text-primary px-3 py-2 rounded-lg font-montserrat text-xs md:text-sm font-medium hover:bg-text-primary hover:text-white transition-all duration-300 flex-1"
            >
              <Eye className="w-3 h-3 md:w-4 md:h-4" />
              <span>Ver detalles</span>
            </button>
            
            <button 
              onClick={() => handleEditContent(content.id, content.tipoMaterial)}
              className="flex items-center justify-center space-x-2 bg-background border border-gray-500 text-text px-3 py-2 rounded-lg font-montserrat text-xs md:text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex-1"
            >
              <Edit3 className="w-3 h-3 md:w-4 md:h-4" />
              <span>Editar</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavbarHome />

      {/* Mensaje de éxito animado */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  {successMessage}
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  Los cambios son temporales. Presiona "Editar perfil" y luego "Guardar" para confirmarlos.
                </p>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${progressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Imagen de portada */}
      <div className="relative h-64 md:h-80 lg:h-96 bg-gradient-to-r from-text-primary to-background-secondary overflow-hidden group">
        <img 
          src={tempImages.coverImage}
          alt="Portada"
          className="w-full h-full object-cover transition-transform duration-300"
          style={{
            transform: `translate(${tempImages.coverSettings?.position?.x || 0}px, ${tempImages.coverSettings?.position?.y || 0}px) scale(${tempImages.coverSettings?.scale || 1})`,
            transformOrigin: 'center'
          }}
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=400&fit=crop&crop=center";
          }}
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Perfil principal */}
      <div className="relative px-4 md:px-8 lg:px-16 -mt-20 md:-mt-24 lg:-mt-32">
        <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 lg:p-10 border border-gray-600 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8 space-y-6 lg:space-y-0">
            {/* Foto de perfil y botones */}
            <div className="flex flex-col items-center lg:items-start space-y-4">
              <div className="relative group">
                <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden ring-4 ring-text-primary/20 shadow-2xl">
                  <img 
                    src={tempImages.profileImage}
                    alt={profileData.nombre}
                    className="w-full h-full object-cover transition-transform duration-300"
                    style={{
                      transform: `translate(${tempImages.profileSettings?.position?.x || 0}px, ${tempImages.profileSettings?.position?.y || 0}px) scale(${tempImages.profileSettings?.scale || 1})`,
                      transformOrigin: 'center'
                    }}
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face";
                    }}
                  />
                </div>
              </div>

              {/* Botones de acción del perfil */}
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full lg:w-auto">
                {!isEditingProfile ? (
                  <button
                    onClick={handleEditProfile}
                    className="flex items-center justify-center space-x-2 bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Editar perfil</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSaveAllChanges}
                      className="flex items-center justify-center space-x-2 bg-background-secondary hover:bg-background hover:text-text-primary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300"
                    >
                      <Save className="w-4 h-4" />
                      <span>Guardar</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsEditingProfile(false);
                        setTempProfileData({ ...profileData });
                        // Opcionalmente restaurar imágenes originales
                        // setTempImages({ profileImage: ..., coverImage: ... });
                      }}
                      className="flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancelar</span>
                    </button>
                  </div>
                )}
                
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center justify-center space-x-2 bg-background border border-gray-500 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300"
                >
                  <Settings className="w-4 h-4" />
                  
                </button>
              </div>
            </div>

            {/* Información del perfil */}
            <div className="flex-1 space-y-6">
              {/* Información básica */}
              <div className="space-y-4">
                {!isEditingProfile ? (
                  <>
                    <div className="space-y-2">
                      <h1 className="font-oswald text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary">
                        {profileData.nombre}
                      </h1>
                      <p className="font-montserrat text-lg text-text font-medium">
                        {profileData.username}
                      </p>
                    </div>
                    
                    <p className="font-montserrat text-base md:text-lg text-text leading-relaxed">
                      {profileData.descripcion}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div>
                        <label className="block font-montserrat text-sm font-medium text-text-primary mb-2">
                          Nombre completo
                        </label>
                        <input
                          type="text"
                          value={tempProfileData.nombre}
                          onChange={(e) => setTempProfileData(prev => ({ ...prev, nombre: e.target.value }))}
                          className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white font-montserrat focus:outline-none focus:border-text-primary transition-colors duration-300"
                          placeholder="Ingresa tu nombre completo"
                        />
                      </div>
                      
                      <div>
                        <label className="block font-montserrat text-sm font-medium text-text-primary mb-2">
                          Nombre de usuario
                        </label>
                        <input
                          type="text"
                          value={tempProfileData.username}
                          onChange={(e) => setTempProfileData(prev => ({ ...prev, username: e.target.value }))}
                          className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white font-montserrat focus:outline-none focus:border-text-primary transition-colors duration-300"
                          placeholder="@usuario"
                        />
                      </div>
                      
                      <div>
                        <label className="block font-montserrat text-sm font-medium text-text-primary mb-2">
                          Descripción
                        </label>
                        <textarea
                          value={tempProfileData.descripcion}
                          onChange={(e) => setTempProfileData(prev => ({ ...prev, descripcion: e.target.value }))}
                          rows={4}
                          className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white font-montserrat focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                          placeholder="Describe tu experiencia y especialización..."
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Información adicional */}
                
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido del usuario */}
      <div className="px-4 py-12 md:px-8 lg:px-16 pb-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h2 className="font-oswald text-2xl md:text-3xl font-bold text-text-primary mb-2">
                MI CONTENIDO
              </h2>
              <p className="font-montserrat text-text">
                Todo el contenido que has creado y compartido
              </p>
            </div>
            
            <button
              onClick={() => navigate('/dashboard/comunicacion')}
              className="flex items-center bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Crear contenido</span>
            </button>
          </div>
        </div>

        {/* Grid de contenido */}
        {userContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {userContent.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-background-grisclaro rounded-2xl p-8 border border-gray-600">
              <FileText className="w-16 h-16 text-text-alternative mx-auto mb-4" />
              <h3 className="font-oswald text-xl font-bold text-white mb-2">
                No hay contenido aún
              </h3>
              <p className="font-montserrat text-text mb-6">
                Comienza creando tu primer artículo, noticia o evento
              </p>
              <button
                onClick={() => navigate('/dashboard/crear')}
                className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat text-sm font-medium transition-all duration-300"
              >
                Crear contenido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonPage;