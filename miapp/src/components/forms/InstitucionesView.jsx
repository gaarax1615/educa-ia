import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Users, FileText, UserPlus, Mail, CheckCircle } from 'lucide-react';
import CardsDash from './CardsDash';

export const InstitucionesView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('integrantes');

  // ---- Estados para eliminación de INSTITUCIÓN (tal cual estaban) ----
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // ---- Estados para eliminación de PARTICIPANTE (nuevo) ----
  const [showMemberDeleteConfirm, setShowMemberDeleteConfirm] = useState(false);
  const [showMemberDeleteSuccess, setShowMemberDeleteSuccess] = useState(false);
  const [memberDeleteProgressWidth, setMemberDeleteProgressWidth] = useState(0);
  const [isMemberDeleting, setIsMemberDeleting] = useState(false);
  const [selectedIntegrante, setSelectedIntegrante] = useState(null);

  const instituciones = {
    1: {
      id: 1,
      nombre: "Benemérita Universidad Autónoma de Puebla",
      nombreCorto: "BUAP",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=center",
      email: "richard.torrealba@correo.buap.mx",
      estado: "Inactiva",
      integrantes: 1,
      publicaciones: 0
    },
    2: {
      id: 2,
      nombre: "Centro de Enseñanza Técnica y Superior",
      nombreCorto: "CETYS",
      logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200&h=200&fit=crop&crop=center",
      email: "veronica.rojas@cetys.mx",
      estado: "Activa",
      integrantes: 3,
      publicaciones: 5
    },
    3: {
      id: 3,
      nombre: "Instituto Tecnológico de Chihuahua",
      nombreCorto: "ITCH",
      logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=center",
      email: "info@itchihuahua.edu.mx",
      estado: "Activa",
      integrantes: 5,
      publicaciones: 12
    }
  };

  const integrantesData = {
    1: [
      {
        id: 1,
        nombre: "Richard Torrealba",
        email: "richard.torrealba@correo.buap.mx",
        rol: "Administrador(a) de institución",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "10/07/2025",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
      }
    ],
    2: [
      {
        id: 1,
        nombre: "Verónica Rojas",
        email: "veronica.rojas@cetys.mx",
        rol: "Administrador(a) de institución",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "15/06/2025",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 2,
        nombre: "Carlos Mendoza",
        email: "carlos.mendoza@cetys.mx",
        rol: "Investigador",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "20/05/2025",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 3,
        nombre: "Ana García",
        email: "ana.garcia@cetys.mx",
        rol: "Coordinadora",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "12/04/2025",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"
      }
    ],
    3: [
      {
        id: 1,
        nombre: "Dr. José Martínez",
        email: "jose.martinez@itchihuahua.edu.mx",
        rol: "Director Académico",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "01/03/2025",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 2,
        nombre: "Ing. María López",
        email: "maria.lopez@itchihuahua.edu.mx",
        rol: "Jefa de Investigación",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "10/02/2025",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 3,
        nombre: "Lic. Pedro Sánchez",
        email: "pedro.sanchez@itchihuahua.edu.mx",
        rol: "Coordinador de Proyectos",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "05/01/2025",
        avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 4,
        nombre: "Dra. Laura Hernández",
        email: "laura.hernandez@itchihuahua.edu.mx",
        rol: "Investigadora Senior",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "20/12/2024",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=face"
      },
      {
        id: 5,
        nombre: "Mtro. Roberto Díaz",
        email: "roberto.diaz@itchihuahua.edu.mx",
        rol: "Administrador de institución",
        estado: "Activo en la institución",
        visibilidad: "Visible",
        fechaIngreso: "15/11/2024",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
      }
    ]
  };

  // Datos de publicaciones adaptados para CardsDash
  const publicacionesData = {
    1: [],
    2: [
      {
        id: 1,
        titulo: "Introducción a la Inteligencia Artificial",
        resumen: "Curso completo sobre los fundamentos de IA con ejemplos prácticos y casos de uso.",
        categoria: "videos",
        autor: "Dr. Carlos Mendoza",
        fechaPublicacion: "20 Dic 2024",
        institucion: "Centro de Enseñanza Técnica y Superior",
        estado: "Publicado",
        destacado: true,
        duracion: "3h 45min",
        imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 2340,
        tipo: "Video Tutorial",
        tipoMaterial: "videos"
      },
      {
        id: 2,
        titulo: "Metodologías activas en educación superior",
        resumen: "Análisis de las mejores prácticas para implementar metodologías activas en el aula universitaria.",
        categoria: "libros",
        autor: "Dra. Ana García",
        fechaPublicacion: "15 Dic 2024",
        institucion: "Centro de Enseñanza Técnica y Superior",
        estado: "Publicado",
        destacado: false,
        paginas: "280 páginas",
        imagen: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
        descargas: 890,
        tipo: "Manual Educativo",
        tipoMaterial: "libros"
      },
      {
        id: 3,
        titulo: "Innovación Tecnológica 2024",
        resumen: "Infografía sobre las principales tendencias tecnológicas que marcarán el año 2024.",
        categoria: "infografias",
        autor: "Ing. Luis Herrera",
        fechaPublicacion: "12 Dic 2024",
        institucion: "Centro de Enseñanza Técnica y Superior",
        estado: "Publicado",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 1650,
        tipo: "Infografía Tecnológica",
        tipoMaterial: "infografias"
      },
      {
        id: 4,
        titulo: "Conferencia sobre Sostenibilidad",
        resumen: "Evento dedicado a discutir prácticas sostenibles en la industria y academia.",
        categoria: "eventos",
        autor: "Dra. Carmen Vega",
        fechaPublicacion: "08 Dic 2024",
        fechaEvento: "25 Ene 2025",
        institucion: "Centro de Enseñanza Técnica y Superior",
        estado: "Publicado",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        asistentes: "200+",
        tipo: "Conferencia",
        tipoMaterial: "eventos"
      },
      {
        id: 5,
        titulo: "Nuevas Políticas Educativas 2025",
        resumen: "Comunicado oficial sobre los cambios en las políticas educativas para el próximo año.",
        categoria: "noticias",
        autor: "Dr. Roberto Silva",
        fechaPublicacion: "05 Dic 2024",
        institucion: "Centro de Enseñanza Técnica y Superior",
        estado: "Publicado",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 3200,
        tipo: "Comunicado Oficial",
        tipoMaterial: "noticias"
      }
    ],
    3: [
      {
        id: 1,
        titulo: "Tutorial: Programación moderna paso a paso",
        resumen: "Video completo sobre los fundamentos de la programación con ejemplos prácticos.",
        categoria: "videos",
        autor: "Dr. José Martínez",
        fechaPublicacion: "25 Dic 2024",
        institucion: "Instituto Tecnológico de Chihuahua",
        estado: "Publicado",
        destacado: true,
        duracion: "4h 15min",
        imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 4500,
        tipo: "Video Curso",
        tipoMaterial: "videos"
      },
      {
        id: 2,
        titulo: "Optimización de procesos industriales",
        resumen: "Estudio sobre técnicas avanzadas para optimizar procesos en la industria 4.0.",
        categoria: "libros",
        autor: "Ing. María López",
        fechaPublicacion: "22 Dic 2024",
        institucion: "Instituto Tecnológico de Chihuahua",
        estado: "Publicado",
        destacado: false,
        paginas: "450 páginas",
        imagen: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face",
        descargas: 1240,
        tipo: "Manual Técnico",
        tipoMaterial: "libros"
      },
      {
        id: 3,
        titulo: "Automatización Industrial 4.0",
        resumen: "Infografía detallada sobre los componentes y beneficios de la automatización industrial.",
        categoria: "infografias",
        autor: "Lic. Pedro Sánchez",
        fechaPublicacion: "20 Dic 2024",
        institucion: "Instituto Tecnológico de Chihuahua",
        estado: "Publicado",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 2800,
        tipo: "Infografía Industrial",
        tipoMaterial: "infografias"
      },
      {
        id: 4,
        titulo: "Simposio de Innovación Tecnológica",
        resumen: "Evento anual donde se presentan los últimos avances en tecnología e innovación.",
        categoria: "eventos",
        autor: "Dra. Laura Hernández",
        fechaPublicacion: "18 Dic 2024",
        fechaEvento: "15 Feb 2025",
        institucion: "Instituto Tecnológico de Chihuahua",
        estado: "Publicado",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
        asistentes: "500+",
        tipo: "Simposio",
        tipoMaterial: "eventos"
      },
      {
        id: 5,
        titulo: "Ranking Nacional de Innovación 2024",
        resumen: "El Instituto se posiciona entre las mejores instituciones tecnológicas del país.",
        categoria: "noticias",
        autor: "Mtro. Roberto Díaz",
        fechaPublicacion: "15 Dic 2024",
        institucion: "Instituto Tecnológico de Chihuahua",
        estado: "Publicado",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop&crop=center",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        visualizaciones: 5600,
        tipo: "Noticia Institucional",
        tipoMaterial: "noticias"
      }
    ]
  };

  const institucion = instituciones[id] || instituciones[1];

  // Lista de integrantes con estado local para poder eliminar visualmente
  const initialIntegrantes = integrantesData[id] || [];
  const [integrantesList, setIntegrantesList] = useState(initialIntegrantes);

  const publicaciones = publicacionesData[id] || [];

  const handleBackToList = () => {
    navigate('/dashboard/instituciones');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handleEditarInstitucion = () => {
    navigate(`/dashboard/instituciones/${id}/editar`);
  };

  const handleEliminarInstitucion = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setShowDeleteSuccess(true);
      setTimeout(() => setDeleteProgressWidth(100), 100);
      setTimeout(() => {
        navigate('/dashboard/instituciones');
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

  const handleAñadirIntegrante = () => {
    navigate('/dashboard/integrantes/nuevo');
  };

  // ---- Handlers PARTICIPANTE (nuevo) ----
  const solicitarEliminarIntegrante = (integrante) => {
    setSelectedIntegrante(integrante);
    setShowMemberDeleteConfirm(true);
  };

  const cancelarEliminarIntegrante = () => {
    setShowMemberDeleteConfirm(false);
    setSelectedIntegrante(null);
  };

  const confirmarEliminarIntegrante = async () => {
    setShowMemberDeleteConfirm(false);
    setIsMemberDeleting(true);
    try {
      // Simula la eliminación
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Quitar del estado local
      setIntegrantesList(prev => prev.filter(p => p.id !== selectedIntegrante.id));

      // Mostrar éxito + barra
      setShowMemberDeleteSuccess(true);
      setTimeout(() => setMemberDeleteProgressWidth(100), 100);

      // Cerrar el éxito después de un breve tiempo
      setTimeout(() => {
        setShowMemberDeleteSuccess(false);
        setMemberDeleteProgressWidth(0);
      }, 2000);
    } catch (e) {
      console.error('Error al eliminar integrante:', e);
    } finally {
      setIsMemberDeleting(false);
      setSelectedIntegrante(null);
    }
  };

  // Funciones para manejar las publicaciones con CardsDash
  const handleViewPublicacion = (publicacionId, tipoMaterial) => {
    if (tipoMaterial === 'videos') {
      navigate(`/dashboard/materiales/${publicacionId}`);
    } else if (tipoMaterial === 'libros') {
      navigate(`/dashboard/libro/${publicacionId}`);
    } else if (tipoMaterial === 'infografias') {
      navigate(`/dashboard/libro/${publicacionId}`, { state: { tipo: 'infografia' } });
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
    } else if (tipoMaterial === 'eventos') {
      navigate(`/dashboard/eventos/${publicacionId}/editar`);
    } else if (tipoMaterial === 'noticias') {
      navigate(`/dashboard/noticias/${publicacionId}/editar`);
    }
  };

  const IntegranteCard = ({ integrante, onRemove }) => (
    <div className="bg-background-grisclaro rounded-xl p-3 md:p-4 border border-gray-600 hover:border-text-primary/50 transition-all duration-300 group hover:shadow-large">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-background rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
          <img
            src={integrante.avatar}
            alt={`Avatar de ${integrante.nombre}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-oswald text-base md:text-lg font-bold text-text-primary group-hover:text-white transition-colors duration-300 truncate">
            {integrante.nombre}
          </h3>
          <p className="font-montserrat text-sm text-text group-hover:text-white transition-colors duration-300 truncate mb-1">
            {integrante.email}
          </p>
          <span className="inline-flex px-2 py-1 text-xs font-semibold bg-background-secondary text-text rounded-lg">
            {integrante.estado}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
          <span className="font-montserrat text-sm text-text">Rol:</span>
          <span className="inline-flex px-2 py-1 text-xs font-medium bg-background text-text-alternative rounded self-start">
            {integrante.rol}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
          <span className="font-montserrat text-sm text-text">Miembro desde:</span>
          <span className="font-montserrat bg-background px-2 py-1 rounded-lg text-sm text-text-alternative">
            {integrante.fechaIngreso}
          </span>
        </div>
      </div>

      {/* Solo botón de quitar */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => onRemove(integrante)}
          className="flex items-center justify-center space-x-2 bg-transparent border border-red-500 text-red-500 px-3 py-2 rounded-lg font-montserrat text-xs font-medium hover:bg-red-500 hover:text-white transition-all duration-300 flex-1"
        >
          <Trash2 className="w-3 h-3" />
          <span className="hidden sm:inline">Quitar de la institución</span>
          <span className="sm:hidden">Quitar</span>
        </button>
      </div>
    </div>
  );

  const EmptyState = ({ type }) => (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 space-y-4">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
        {type === 'integrantes' ? (
          <Users className="w-8 h-8 md:w-10 md:h-10 text-text opacity-50" />
        ) : (
          <FileText className="w-8 h-8 md:w-10 md:h-10 text-text opacity-50" />
        )}
      </div>
      <div className="text-center space-y-2 px-4">
        <h3 className="font-oswald text-lg md:text-xl font-semibold text-white">
          No hay {type === 'integrantes' ? 'integrantes' : 'publicaciones'}
        </h3>
        <p className="font-montserrat text-text text-sm md:text-base">
          {type === 'integrantes'
            ? 'Esta institución no tiene integrantes registrados'
            : 'Esta institución no tiene publicaciones registradas'}
        </p>
      </div>
      {type === 'integrantes' && (
        <button
          onClick={handleAñadirIntegrante}
          className="bg-text-primary hover:bg-background-secondary text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4 md:w-5 md:h-5" />
          <span className="text-sm md:text-base">Añadir primer integrante</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Modal de confirmación de eliminación de INSTITUCIÓN */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50 max-w-md mx-4">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-8 h-8 text-white" />
              </div>

              <div>
                <h3 className="font-oswald text-xl font-bold text-white mb-2">
                  ¿Eliminar institución?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. La institución <span className="font-semibold text-white">"{institucion.nombre}"</span> será eliminada permanentemente.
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

      {/* Mensaje de éxito de eliminación de INSTITUCIÓN */}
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
                  ¡Institución eliminada exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  La institución <span className="font-semibold">"{institucion.nombre}"</span> ha sido eliminada.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo al listado de instituciones...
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

      {/* Modal de confirmación de eliminación de PARTICIPANTE (nuevo) */}
      {showMemberDeleteConfirm && selectedIntegrante && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50 max-w-md mx-4">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-8 h-8 text-white" />
              </div>

              <div>
                <h3 className="font-oswald text-xl font-bold text-white mb-2">
                  ¿Quitar participante?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. <span className="font-semibold text-white">"{selectedIntegrante.nombre}"</span> será removido de la institución.
                </p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={cancelarEliminarIntegrante}
                  className="flex-1 bg-background border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarEliminarIntegrante}
                  disabled={isMemberDeleting}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isMemberDeleting ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje de éxito de eliminación de PARTICIPANTE (nuevo) */}
      {showMemberDeleteSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡Participante eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  El integrante fue removido de la institución.
                </p>
              </div>
            </div>

            {/* Barra de progreso */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div
                className="bg-white h-full rounded-full transition-all duration-[1600ms] ease-linear"
                style={{ width: `${memberDeleteProgressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para deshabilitar interacciones durante modales */}
      {(showDeleteConfirm || showDeleteSuccess || showMemberDeleteConfirm || showMemberDeleteSuccess) && (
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
            Instituciones
          </button>
          <span className="text-text">/</span>
          <span className="text-white truncate max-w-xs md:max-w-none">{institucion.nombreCorto}</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col space-y-4">
          <h1 className="font-oswald text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
            {institucion.nombre}
          </h1>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              onClick={handleBackToList}
              className="flex items-center justify-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={showDeleteConfirm || showDeleteSuccess || showMemberDeleteConfirm || showMemberDeleteSuccess}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la lista</span>
            </button>

            <button
              onClick={handleEditarInstitucion}
              className="bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess || showMemberDeleteConfirm || showMemberDeleteSuccess}
            >
              <Edit className="w-4 h-4" />
              <span>Editar institución</span>
            </button>

            <button
              onClick={handleEliminarInstitucion}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess || showMemberDeleteConfirm || showMemberDeleteSuccess}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Información principal de la institución */}
      <div className="bg-background-grisclaro rounded-xl p-3 md:p-6 border border-gray-600">
        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6 space-y-4 lg:space-y-0">
          {/* Logo y info */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 flex-1">
            <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-background rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 ring-4 ring-text-primary/20">
              <img
                src={institucion.logo}
                alt={`Logo de ${institucion.nombre}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'%3E%3C/path%3E%3Cpolyline points='9,22 9,12 15,12 15,22'%3E%3C/polyline%3E%3C/svg%3E";
                }}
              />
            </div>
            <div className="space-y-2 text-center md:text-left flex-1">
              <div className="space-y-2">
                <h2 className="font-oswald text-lg md:text-xl lg:text-2xl font-bold text-white leading-tight">
                  {institucion.nombre}
                </h2>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  institucion.estado === 'Activa'
                    ? 'bg-background border border-text-primary text-text-primary'
                    : 'bg-background border border-text-alternative text-text-alternative'
                }`}>
                  {institucion.estado}
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-montserrat text-sm text-text">
                  <span className="font-semibold">Nombre corto:</span> {institucion.nombreCorto}
                </p>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-text">
                  <Mail className="w-4 h-4 text-text-primary" />
                  <span className="font-montserrat text-sm break-words">{institucion.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:w-72">
            <div className="text-center p-3 md:p-4 bg-background rounded-lg">
              <Users className="w-5 h-5 md:w-6 md:h-6 text-text-primary mx-auto mb-2" />
              <p className="font-oswald text-xl md:text-2xl font-bold text-white">{integrantesList.length}</p>
              <p className="font-montserrat text-xs text-text">Integrantes</p>
            </div>

            <div className="text-center p-3 md:p-4 bg-background rounded-lg">
              <FileText className="w-5 h-5 md:w-6 md:h-6 text-text-primary mx-auto mb-2" />
              <p className="font-oswald text-xl md:text-2xl font-bold text-white">{publicaciones.length}</p>
              <p className="font-montserrat text-xs text-text">Publicaciones</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-600 overflow-x-auto">
        <nav className="flex space-x-6 md:space-x-8">
          <button
            onClick={() => setActiveTab('integrantes')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'integrantes'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Integrantes</span>
            <span className="bg-background-grisclaro text-text px-2 py-1 rounded-full text-xs">
              {integrantesList.length}
            </span>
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

      {/* Contenido */}
      <div className="space-y-6">
        {activeTab === 'integrantes' && (
          <>
            {integrantesList.length > 0 && (
              <div className="flex justify-center md:justify-end">
                <button
                  onClick={handleAñadirIntegrante}
                  className="bg-text-primary hover:bg-background-secondary text-white px-3 py-2 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2 w-full sm:w-auto justify-center text-sm"
                  disabled={showDeleteConfirm || showDeleteSuccess || showMemberDeleteConfirm || showMemberDeleteSuccess}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Añadir integrante a la institución</span>
                </button>
              </div>
            )}

            {integrantesList.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {integrantesList.map((integrante) => (
                  <IntegranteCard
                    key={integrante.id}
                    integrante={integrante}
                    onRemove={solicitarEliminarIntegrante}
                  />
                ))}
              </div>
            ) : (
              <EmptyState type="integrantes" />
            )}
          </>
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

export default InstitucionesView;
