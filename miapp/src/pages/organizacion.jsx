import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Edit3, 
  Save, 
  X, 
  CheckCircle, 
  Plus,
  Settings,
  FileText
} from 'lucide-react';

import { NavbarHome } from '../components/NavbarHome';
import CardDash from '../components/forms/CardsDash';

const Organizacion = () => {
  const navigate = useNavigate();

  // Estados del perfil
  const [profileData, setProfileData] = useState({
    nombre: "Universidad Tecnológica de Tijuana",
    username: "@utt_oficial",
    descripcion: "Institución de educación superior comprometida con la excelencia académica y la innovación tecnológica. Formamos profesionales altamente capacitados para enfrentar los retos del siglo XXI.",
    ubicacion: "Tijuana, Baja California"
  });

  // Estados de imágenes temporales
  const [tempImages] = useState({
    coverImage: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=400&fit=crop&crop=center"
  });

  // Estados de edición
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [progressWidth, setProgressWidth] = useState(0);
  const [tempProfileData, setTempProfileData] = useState({ ...profileData });

  // Datos del contenido del usuario adaptados para CardDash
  const userContent = [
    {
      id: 1,
      titulo: "Nuevo Programa de Maestría en Inteligencia Artificial",
      resumen: "La UTT lanza su nuevo programa de maestría enfocado en inteligencia artificial y machine learning para el período 2025.",
      categoria: "blog",
      fechaPublicacion: "18 Dic 2024",
      estado: "Publicado",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop&crop=center",
      tipo: "Programa Académico",
      tipoMaterial: "blog",
      autor: "UTT Académica",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      institucion: "Universidad Tecnológica de Tijuana"
    },
    {
      id: 2,
      titulo: "Feria de Innovación Tecnológica 2025",
      resumen: "Evento anual donde estudiantes y profesores presentan proyectos innovadores en tecnología y desarrollo sustentable.",
      categoria: "eventos",
      fechaPublicacion: "15 Dic 2024",
      fechaEvento: "20 Mar 2025",
      ubicacion: "Campus Principal UTT",
      estado: "Próximo",
      destacado: true,
      imagen: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=300&fit=crop&crop=center",
      tipo: "Feria Tecnológica",
      tipoMaterial: "eventos",
      autor: "UTT Eventos",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      institucion: "Universidad Tecnológica de Tijuana",
      asistentes: "456"
    },
    {
      id: 3,
      titulo: "Convenio de Colaboración con Empresas Tech",
      resumen: "La UTT firma convenios estratégicos con empresas tecnológicas líderes para fortalecer la formación práctica de los estudiantes.",
      categoria: "noticias",
      fechaPublicacion: "12 Dic 2024",
      estado: "Publicado",
      destacado: false,
      imagen: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=300&fit=crop&crop=center",
      tipo: "Convenio Institucional",
      tipoMaterial: "noticias",
      autor: "UTT Relaciones",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      institucion: "Universidad Tecnológica de Tijuana"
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
    setProfileData({ ...tempProfileData });
    setIsEditingProfile(false);
    
    console.log('Guardando cambios permanentes:', {
      profileData: tempProfileData
    });
    
    showSuccess('¡Todos los cambios guardados permanentemente!');
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setTempProfileData({ ...profileData });
  };

  // Funciones de navegación para CardDash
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
      <div className="relative h-64 md:h-80 lg:h-96 bg-gradient-to-r from-text-primary to-background-secondary overflow-hidden">
        <img 
          src={tempImages.coverImage}
          alt="Portada"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=400&fit=crop&crop=center";
          }}
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Perfil principal */}
      <div className="relative px-4 md:px-8 lg:px-16 -mt-20 md:-mt-24 lg:-mt-32">
        <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 lg:p-10 border border-gray-600 shadow-2xl">
          <div className="flex flex-col space-y-6">
            {/* Información del perfil */}
            <div className="space-y-6">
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
                          Nombre de la organización
                        </label>
                        <input
                          type="text"
                          value={tempProfileData.nombre}
                          onChange={(e) => setTempProfileData(prev => ({ ...prev, nombre: e.target.value }))}
                          className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white font-montserrat focus:outline-none focus:border-text-primary transition-colors duration-300"
                          placeholder="Ingresa el nombre de la organización"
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
                          placeholder="Describe la misión y visión de tu organización..."
                        />
                      </div>
                      
                      <div>
                        <label className="block font-montserrat text-sm font-medium text-text-primary mb-2">
                          Ubicación
                        </label>
                        <input
                          type="text"
                          value={tempProfileData.ubicacion}
                          onChange={(e) => setTempProfileData(prev => ({ ...prev, ubicacion: e.target.value }))}
                          className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white font-montserrat focus:outline-none focus:border-text-primary transition-colors duration-300"
                          placeholder="Ciudad, Estado"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Botones de acción del perfil */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full">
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
                        onClick={handleCancelEdit}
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
                    <span>Dashboard</span>
                  </button>
                </div>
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
                NUESTRO CONTENIDO
              </h2>
              <p className="font-montserrat text-text">
                Todo el contenido que hemos creado y compartido
              </p>
            </div>
            
            <button
              onClick={() => navigate('/dashboard/comunicacion')}
              className="flex items-center bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              <span>Crear contenido</span>
            </button>
          </div>
        </div>

        {/* Grid de contenido usando CardDash */}
        {userContent.length > 0 ? (
          <CardDash 
            items={userContent}
            type="comunicacion"
            onViewItem={handleViewContent}
            onEditItem={handleEditContent}
          />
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

export default Organizacion;