import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, User, FileText, Mail, Building2, UserCheck, Calendar, Eye, Globe, Phone, MapPin, Check, X, CheckCircle } from 'lucide-react';
import CardsDash from './CardsDash';

export const IntegrantesView = () => {
  const [activeTab, setActiveTab] = useState('perfil');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Obtener parámetros reales de la URL y hook de navegación
  const { id } = useParams();
  const navigate = useNavigate();

  // Datos simulados - vendrán del backend
  const integrantes = {
    1: {
      id: 1,
      nombre: "César Ortega Corral",
      email: "cesar.ortegac@uttijuana.edu.mx",
      telefono: "+52 664 123 4567",
      institucion: "Universidad Tecnológica de Tijuana",
      institucionCorta: "UTT",
      rol: "Administrador(a) de institución",
      estado: "Activo",
      emailConfirmado: true,
      tieneAcceso: true,
      fechaRegistro: "15/01/2025",
      ultimoAcceso: "07/08/2025",
      biografia: "Especialista en tecnologías educativas con más de 10 años de experiencia en gestión académica.",
      ubicacion: "Tijuana, Baja California, México",
      sitioWeb: "https://www.uttijuana.edu.mx",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face",
      especialidades: ["Tecnología Educativa", "Gestión Académica", "Innovación Educativa"]
    },
    2: {
      id: 2,
      nombre: "Mario Eduardo Donjuán Carreño",
      email: "mario.donjuan@uteq.edu.mx",
      telefono: "+52 442 555 0123",
      institucion: "Universidad Tecnológica de Querétaro",
      institucionCorta: "UTEQ",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      fechaRegistro: "20/07/2025",
      ultimoAcceso: "Nunca",
      biografia: "Director académico con enfoque en la modernización de procesos educativos.",
      ubicacion: "Querétaro, Querétaro, México",
      sitioWeb: "https://www.uteq.edu.mx",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face",
      especialidades: ["Administración Educativa", "Calidad Académica"]
    },
    3: {
      id: 3,
      nombre: "Angel Arturo Pech Che",
      email: "angel.pech@upy.edu.mx",
      telefono: "+52 999 888 7766",
      institucion: "Universidad Politécnica de Yucatán",
      institucionCorta: "UPY",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      fechaRegistro: "25/07/2025",
      ultimoAcceso: "Nunca",
      biografia: "Ingeniero especializado en sistemas y administración universitaria.",
      ubicacion: "Mérida, Yucatán, México",
      sitioWeb: "https://www.upy.edu.mx",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=128&h=128&fit=crop&crop=face",
      especialidades: ["Sistemas de Información", "Gestión Universitaria"]
    },
    8: {
      id: 8,
      nombre: "Dora Luz Almanza Ojeda",
      email: "dora.almanza@universidad.mx",
      telefono: "+52 473 123 4567",
      institucion: "Universidad de Guanajuato",
      institucionCorta: "UG",
      rol: "Investigadora Senior",
      estado: "Activo",
      emailConfirmado: true,
      tieneAcceso: true,
      fechaRegistro: "10/12/2024",
      ultimoAcceso: "06/08/2025",
      biografia: "Doctora en Ciencias de la Computación, especializada en inteligencia artificial y machine learning aplicado a la educación.",
      ubicacion: "Guanajuato, Guanajuato, México",
      sitioWeb: "https://www.ugto.mx",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=128&h=128&fit=crop&crop=face",
      especialidades: ["Inteligencia Artificial", "Machine Learning", "Ciencias de la Computación", "Educación Digital"]
    }
  };

  // Datos de publicaciones adaptados para CardsDash
  const publicacionesData = {
    1: [
      {
        id: 1,
        titulo: "Innovación en tecnologías educativas",
        resumen: "Análisis de las nuevas tendencias en el uso de tecnología en el aula.",
        categoria: "libros",
        autor: "César Ortega Corral",
        fechaPublicacion: "15 Jul 2025",
        institucion: "Universidad Tecnológica de Tijuana",
        estado: "Publicado",
        destacado: true,
        paginas: "120 páginas",
        imagen: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        descargas: 650,
        tipo: "Libro Académico",
        tipoMaterial: "libros"
      },
      {
        id: 2,
        titulo: "Gestión académica moderna",
        resumen: "Tutorial sobre mejores prácticas en administración educativa.",
        categoria: "videos",
        autor: "César Ortega Corral",
        fechaPublicacion: "10 Jul 2025",
        institucion: "Universidad Tecnológica de Tijuana",
        estado: "Publicado",
        destacado: false,
        duracion: "2h 30min",
        imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 1250,
        tipo: "Video Tutorial",
        tipoMaterial: "videos"
      },
      {
        id: 3,
        titulo: "Administración Educativa Digital",
        resumen: "Infografía sobre los procesos digitales en la gestión académica moderna.",
        categoria: "infografias",
        autor: "César Ortega Corral",
        fechaPublicacion: "10 Jul 2025",
        institucion: "Universidad Tecnológica de Tijuana",
        estado: "Publicado",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 890,
        tipo: "Infografía Educativa",
        tipoMaterial: "infografias"
      },
      {
        id: 4,
        titulo: "Transformación Digital en Educación",
        resumen: "Blog sobre las tendencias actuales en la digitalización de procesos educativos.",
        categoria: "blog",
        autor: "César Ortega Corral",
        fechaPublicacion: "10 Jul 2025",
        institucion: "Universidad Tecnológica de Tijuana",
        estado: "Publicado",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 1450,
        tipo: "Artículo de Blog",
        tipoMaterial: "blog"
      }
    ],
    8: [
      {
        id: 1,
        titulo: "IA aplicada a la educación personalizada",
        resumen: "Estudio sobre algoritmos de machine learning para personalizar el aprendizaje.",
        categoria: "libros",
        autor: "Dora Luz Almanza Ojeda",
        fechaPublicacion: "01 Aug 2025",
        institucion: "Universidad de Guanajuato",
        estado: "Publicado",
        destacado: true,
        paginas: "350 páginas",
        imagen: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        descargas: 2340,
        tipo: "Investigación Académica",
        tipoMaterial: "libros"
      },
      {
        id: 2,
        titulo: "Sistemas adaptativos de aprendizaje",
        resumen: "Desarrollo de plataformas educativas que se adaptan al estudiante.",
        categoria: "blog",
        autor: "Dora Luz Almanza Ojeda",
        fechaPublicacion: "25 Jul 2025",
        institucion: "Universidad de Guanajuato",
        estado: "Publicado",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 1890,
        tipo: "Artículo Técnico",
        tipoMaterial: "blog"
      },
      {
        id: 3,
        titulo: "Introducción al Machine Learning educativo",
        resumen: "Curso completo sobre ML aplicado en contextos educativos.",
        categoria: "videos",
        autor: "Dora Luz Almanza Ojeda",
        fechaPublicacion: "20 Jul 2025",
        institucion: "Universidad de Guanajuato",
        estado: "Publicado",
        destacado: true,
        duracion: "5h 45min",
        imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 3200,
        tipo: "Curso Especializado",
        tipoMaterial: "videos"
      }
    ]
  };

  const integrante = integrantes[id] || integrantes[1];
  const publicaciones = publicacionesData[id] || [];

  // Funciones de navegación reales
  const handleBackToList = () => {
    navigate('/dashboard/integrantes');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handleEditarIntegrante = () => {
    navigate(`/dashboard/integrantes/${id}/editar`);
  };

  const handleEliminarIntegrante = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    
    try {
      // Simular llamada a API para eliminar
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mostrar mensaje de éxito
      setShowDeleteSuccess(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar al listado de integrantes
      setTimeout(() => {
        handleBackToList(); // Navegar de vuelta a la lista de integrantes
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  // Funciones para manejar las publicaciones con CardsDash
  const handleViewPublicacion = (publicacionId, tipoMaterial) => {
    if (tipoMaterial === 'videos') {
      navigate(`/dashboard/materiales/${publicacionId}`);
    } else if (tipoMaterial === 'libros') {
      navigate(`/dashboard/libro/${publicacionId}`);
    } else if (tipoMaterial === 'infografias') {
      navigate(`/dashboard/libro/${publicacionId}`, { state: { tipo: 'infografia' } });
    } else if (tipoMaterial === 'blog') {
      navigate(`/dashboard/blog/${publicacionId}`);
    } else if (tipoMaterial === 'eventos') {
      navigate(`/dashboard/eventos/${publicacionId}`);
    } else if (tipoMaterial === 'noticias') {
      navigate(`/dashboard/noticias/${publicacionId}`);
    }
  };

  const handleEditPublicacion = (publicacionId, tipoMaterial) => {
    if (tipoMaterial === 'videos') {
      navigate(`/dashboard/materiales/${publicacionId}/editar`);
    } else if (tipoMaterial === 'libros') {
      navigate(`/dashboard/libro/${publicacionId}/editar`);
    } else if (tipoMaterial === 'infografias') {
      navigate(`/dashboard/infografia/${publicacionId}/editar`);
    } else if (tipoMaterial === 'blog') {
      navigate(`/dashboard/blog/${publicacionId}/editar`);
    } else if (tipoMaterial === 'eventos') {
      navigate(`/dashboard/eventos/${publicacionId}/editar`);
    } else if (tipoMaterial === 'noticias') {
      navigate(`/dashboard/noticias/${publicacionId}/editar`);
    }
  };

  const EmptyState = ({ type }) => (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 space-y-4">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
        <FileText className="w-8 h-8 md:w-10 md:h-10 text-text opacity-50" />
      </div>
      <div className="text-center space-y-2 px-4">
        <h3 className="font-oswald text-lg md:text-xl font-semibold text-white">
          No hay publicaciones
        </h3>
        <p className="font-montserrat text-text text-sm md:text-base">
          Este integrante no tiene publicaciones registradas
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Modal de confirmación de eliminación */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50 max-w-md mx-4">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="font-oswald text-xl font-bold text-white mb-2">
                  ¿Eliminar integrante?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. El integrante <span className="font-semibold text-white">"{integrante.nombre}"</span> será eliminado permanentemente.
                </p>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleCancelDelete}
                  className="flex-1 bg-background border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje de éxito de eliminación */}
      {showDeleteSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡Integrante eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  El integrante <span className="font-semibold">"{integrante.nombre}"</span> ha sido eliminado.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo al listado de integrantes...
                </p>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${deleteProgressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para deshabilitar interacciones durante modales */}
      {(showDeleteConfirm || showDeleteSuccess) && (
        <div className="fixed inset-0 bg-transparent z-40"></div>
      )}

      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto pb-2">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
          >
            Integrantes
          </button>
          <span className="text-text">/</span>
          <span className="text-white truncate max-w-xs md:max-w-none">{integrante.nombre}</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col space-y-4">
          <h1 className="font-oswald text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
            {integrante.nombre}
          </h1>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button 
              onClick={handleBackToList}
              className="flex items-center justify-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la lista</span>
            </button>
            
            <button 
              onClick={handleEditarIntegrante}
              className="bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <Edit className="w-4 h-4" />
              <span>Editar integrante</span>
            </button>
            
            <button 
              onClick={handleEliminarIntegrante}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Información principal del integrante */}
      <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 lg:p-8 border border-gray-600">
        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6 space-y-6 lg:space-y-0">
          {/* Avatar y información básica */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-4 lg:space-x-6 flex-1">
            <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-background rounded-full overflow-hidden ring-4 ring-text-primary/20 shadow-2xl flex-shrink-0">
              <img 
                src={integrante.avatar} 
                alt={`Avatar de ${integrante.nombre}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
                }}
              />
            </div>
            <div className="space-y-3 text-center md:text-left flex-1">
              <div>
                <h2 className="font-oswald text-lg md:text-xl lg:text-2xl font-bold text-white">
                  {integrante.nombre}
                </h2>
                <p className="font-montserrat text-base md:text-lg text-text-primary">
                  {integrante.rol}
                </p>
              </div>
              
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                integrante.estado === 'Activo' 
                  ? 'bg-background-secondary text-text' 
                  : 'bg-alternative text-text'
              }`}>
                {integrante.estado}
              </span>

              {/* Estados de confirmación */}
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center space-x-2">
                  {integrante.emailConfirmado ? (
                    <Check className="w-4 h-4 text-text-primary" />
                  ) : (
                    <X className="w-4 h-4 text-yellow-500" />
                  )}
                  <span className="font-montserrat text-sm text-text">
                    Email {integrante.emailConfirmado ? 'confirmado' : 'no confirmado'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  {integrante.tieneAcceso ? (
                    <Check className="w-4 h-4 text-text-primary" />
                  ) : (
                    <X className="w-4 h-4 text-gray-500" />
                  )}
                  <span className="font-montserrat text-sm text-text">
                    {integrante.tieneAcceso ? 'Con acceso' : 'Sin acceso'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:w-72">
            <div className="text-center p-3 md:p-4 bg-background rounded-lg">
              <Calendar className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-text-primary mx-auto mb-2" />
              <p className="font-oswald text-sm md:text-base lg:text-lg font-bold text-white truncate">
                {integrante.fechaRegistro}
              </p>
              <p className="font-montserrat text-xs text-text">Fecha de registro</p>
            </div>
            
            <div className="text-center p-3 md:p-4 bg-background rounded-lg">
              <UserCheck className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-text-primary mx-auto mb-2" />
              <p className="font-oswald text-sm md:text-base lg:text-lg font-bold text-white truncate">
                {integrante.ultimoAcceso}
              </p>
              <p className="font-montserrat text-xs text-text">Último acceso</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="border-b border-gray-600 overflow-x-auto">
        <nav className="flex space-x-6 md:space-x-8">
          <button
            onClick={() => setActiveTab('perfil')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'perfil'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Perfil</span>
          </button>
          
          <button
            onClick={() => setActiveTab('publicaciones')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'publicaciones'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Publicaciones</span>
            <span className="bg-background-grisclaro text-text px-2 py-1 rounded-full text-xs">
              {publicaciones.length}
            </span>
          </button>
        </nav>
      </div>

      {/* Contenido de las tabs */}
      <div className="space-y-6">
        {activeTab === 'perfil' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Información de contacto */}
            <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 border border-gray-600">
              <h3 className="font-oswald text-lg md:text-xl font-bold text-white mb-4 md:mb-6">
                Información de contacto
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-montserrat text-sm text-text">Email</p>
                    <p className="font-montserrat text-white break-words">{integrante.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-montserrat text-sm text-text">Teléfono</p>
                    <p className="font-montserrat text-white break-words">{integrante.telefono}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Building2 className="w-5 h-5 text-text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-montserrat text-sm text-text">Institución</p>
                    <p className="font-montserrat text-white break-words">{integrante.institucion}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-montserrat text-sm text-text">Ubicación</p>
                    <p className="font-montserrat text-white break-words">{integrante.ubicacion}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-montserrat text-sm text-text">Sitio web</p>
                    <a 
                      href={integrante.sitioWeb} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="font-montserrat text-text-primary hover:text-text-alternative transition-colors duration-300 break-all"
                    >
                      {integrante.sitioWeb}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Información académica */}
            <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 border border-gray-600">
              <h3 className="font-oswald text-lg md:text-xl font-bold text-white mb-4 md:mb-6">
                Información académica
              </h3>
              
              <div className="space-y-4">
                <div>
                  <p className="font-montserrat text-sm text-text mb-2">Biografía</p>
                  <p className="font-montserrat text-white leading-relaxed text-sm md:text-base">
                    {integrante.biografia}
                  </p>
                </div>
                
                <div>
                  <p className="font-montserrat text-sm text-text mb-3">Especialidades</p>
                  <div className="flex flex-wrap gap-2">
                    {integrante.especialidades.map((especialidad, index) => (
                      <span 
                        key={index} 
                        className="inline-flex px-3 py-1 text-xs font-medium bg-text-primary text-white rounded-full"
                      >
                        {especialidad}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="font-montserrat text-sm text-text mb-2">Rol en la institución</p>
                  <span className="inline-flex px-3 py-1 text-sm font-medium bg-background-secondary text-text rounded-lg">
                    {integrante.rol}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'publicaciones' && (
          <>
            {publicaciones.length > 0 ? (
              <CardsDash 
                items={publicaciones}
                type="mixto"
                onViewItem={handleViewPublicacion}
                onEditItem={handleEditPublicacion}
              />
            ) : (
              <EmptyState type="publicaciones" />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default IntegrantesView;