import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User, Download, Share2, BookOpen, Tag, Building2, CheckCircle, FileText, Book, Star } from 'lucide-react';
// TODO: Import del hook API personalizado cuando esté disponible
// import { useApi } from './path/to/useApi';

export const LibrosView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('descripcion');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDeleteMessage, setShowDeleteMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // TODO: Descomentar cuando el hook esté disponible
  // const { deleteMaterial, getMaterial } = useApi();

  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchMaterial = async () => {
  //     try {
  //       const material = await getMaterial(id);
  //       setMaterial(material);
  //     } catch (error) {
  //       console.error('Error al cargar material:', error);
  //     }
  //   };
  //   fetchMaterial();
  // }, [id, getMaterial]);

  // Datos genéricos - TODO: Reemplazar con datos del API
  const material = {
    id: id,
    titulo: "Título del Material",
    resumen: "Resumen del material que será cargado desde el backend.",
    descripcionCompleta: "Descripción completa del material que será cargada desde el backend.",
    categoria: "Categoría del material",
    autor: "Nombre del Autor",
    autorEmail: "autor@email.com",
    fechaPublicacion: "DD/MM/YYYY",
    fechaCreacion: "DD/MM/YYYY",
    institucion: "Institución del Autor",
    estado: "Estado del material",
    destacado: false,
    imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop&crop=center",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
    idioma: "Idioma del material",
    tipo: "libros", // TODO: Este valor determinará el formulario de edición (libros/infografias)
    urlArchivo: "/files/material.pdf" // TODO: URL del archivo para descarga
  };

  // Determinar si es libro o infografía
  const esLibro = material.tipo === 'libros';
  const esInfografia = material.tipo === 'infografias';

  // Funciones de navegación
  const handleBackToList = () => {
    navigate('/dashboard/materiales');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };
  
  // Redirección condicional según el tipo de material (preparado para backend)
  const handleEditarMaterial = () => {
    // Redireccionar al formulario correcto según el tipo de material
    if (esLibro) {
      navigate(`/dashboard/Bookform?edit=${id}`);
    } else if (esInfografia) {
      navigate(`/dashboard/InfographicsForm?edit=${id}`);
    } else {
      // Fallback por si hay un tipo no reconocido
      console.error('Tipo de material no reconocido:', material.tipo);
      navigate(`/dashboard/materiales`);
    }
  };

  // Función para descargar el archivo
  const handleDescargarArchivo = () => {
    if (material.urlArchivo) {
      // TODO: Implementar descarga real desde el backend
      const link = document.createElement('a');
      link.href = material.urlArchivo;
      link.download = `${material.titulo}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  
  const handleEliminarMaterial = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    setShowDeleteModal(false);
    
    try {
      // TODO: Reemplazar con llamada real al API
      // await deleteMaterial(id);
      
      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log(`Material ${id} eliminado exitosamente`);
      
      // Mostrar mensaje de eliminación exitosa
      setShowDeleteMessage(true);
      
      // Iniciar animación de la barra de progreso de eliminación
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar a la lista de materiales
      setTimeout(() => {
        navigate('/dashboard/materiales');
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar material:', error);
      // TODO: Mostrar mensaje de error al usuario
    } finally {
      setIsDeleting(false);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };

  // Componente de botón estandarizado
  const Button = ({ 
    variant = 'primary', 
    size = 'md', 
    icon: Icon, 
    children, 
    onClick,
    disabled = false,
    className = '' 
  }) => {
    const baseClasses = "inline-flex items-center justify-center font-montserrat font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-text-primary hover:bg-background-secondary text-white focus:ring-text-primary hover:scale-105 hover:shadow-medium",
      secondary: "bg-background-grisclaro border border-gray-600 text-text hover:bg-background hover:text-white focus:ring-gray-500",
      danger: "bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white focus:ring-red-500",
      success: "bg-background-secondary hover:bg-red-700 text-white focus:ring-red-500"
    };
    
    const sizes = {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base"
    };
    
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {Icon && <Icon className="w-4 h-4 mr-2" />}
        {children}
      </button>
    );
  };

  // Componente de badge estandarizado
  const Badge = ({ variant = 'default', children, className = '' }) => {
    const variants = {
      default: "bg-background",
      success: "bg-background border",
      warning: "bg-background",
      info: "bg-background-secondary",
      featured: "bg-yellow-500 text-black",
      category: "bg-background-secondary text-white"
    };
    
    return (
      <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${variants[variant]} ${className}`}>
        {children}
      </span>
    );
  };

  // Componente de información estandarizado
  const InfoItem = ({ icon: Icon, label, value, className = '' }) => (
    <div className={`flex items-start space-x-3 ${className}`}>
      <Icon className="w-5 h-5 text-text-primary mt-0.5 flex-shrink-0" />
      <div className="min-w-0 flex-1">
        <span className="font-montserrat text-sm font-semibold text-white block">{label}:</span>
        <div className="font-montserrat text-sm text-text break-words">
          {value}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8 p-4 md:p-0 relative">
      {/* Mensaje de eliminación exitosa */}
      {showDeleteMessage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡{esLibro ? 'Libro' : 'Infografía'} eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  <span className="font-semibold">{material.titulo}</span> ha sido eliminado del sistema.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo a la lista de materiales...
                </p>
              </div>
            </div>
            
            {/* Barra de progreso de eliminación */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${deleteProgressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para deshabilitar interacciones durante operaciones */}
      {showDeleteMessage && (
        <div className="fixed inset-0 bg-transparent z-40"></div>
      )}
      
      {/* Header responsivo */}
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors whitespace-nowrap"
            disabled={showDeleteMessage}
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors whitespace-nowrap"
            disabled={showDeleteMessage}
          >
            {esLibro ? 'Libros' : 'Infografías'}
          </button>
          <span className="text-text">/</span>
          <span className="text-white truncate">{material.titulo}</span>
        </nav>

        {/* Título y acciones */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-start lg:justify-between lg:space-y-0">
          <h1 className="font-oswald text-2xl md:text-3xl font-bold text-white leading-tight">
            {material.titulo}
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:flex-shrink-0">
            <Button 
              variant="secondary" 
              icon={ArrowLeft} 
              onClick={handleBackToList} 
              disabled={showDeleteMessage}
            >
              <span className="hidden sm:inline">Volver</span>
              <span className="sm:hidden">Lista</span>
            </Button>
            <Button 
              variant="primary" 
              icon={Edit} 
              onClick={handleEditarMaterial} 
              disabled={showDeleteMessage}
            >
              Editar
            </Button>
            <Button 
              variant="danger" 
              icon={Trash2} 
              onClick={handleEliminarMaterial} 
              disabled={showDeleteMessage}
            >
              <span className="hidden sm:inline">Eliminar</span>
              <span className="sm:hidden">Eliminar</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Información principal - Responsivo */}
      <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 lg:p-8 border border-gray-600">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Imagen/Portada */}
          <div className="lg:col-span-1">
            <div className={`${esLibro ? 'aspect-[3/4]' : 'aspect-video'} w-full bg-background rounded-xl overflow-hidden relative group`}>
              <img 
                src={material.imagen} 
                alt={material.titulo}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=800&fit=crop&crop=center";
                }}
              />
              {/* Overlay de descarga */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Download className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>

          {/* Información */}
          <div className="lg:col-span-2 space-y-6">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {/* Tipo de material */}
              <Badge variant="category">
                {esLibro ? 'Libro' : 'Infografía'}
              </Badge>
              
              {/* Categoría */}
              <Badge variant="info">
                {material.categoria}
              </Badge>
              
              {/* Estado */}
              <Badge variant={material.estado === 'Publicado' ? 'success' : 'warning'}>
                {material.estado}
              </Badge>
              
              {/* Destacado */}
              {material.destacado && (
                <Badge variant="featured">
                  <Star className="w-3 h-3 mr-1" />
                  Destacado
                </Badge>
              )}
            </div>

            {/* Resumen */}
            <p className="font-montserrat text-text leading-relaxed">
              {material.resumen}
            </p>

            {/* Información en grid responsivo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoItem icon={User} label="Autor" value={
                <div>
                  <div>{material.autor}</div>
                  <div className="text-xs opacity-75">{material.autorEmail}</div>
                </div>
              } />
              <InfoItem icon={Calendar} label="Publicación" value={material.fechaPublicacion} />
              <InfoItem icon={Building2} label="Institución" value={material.institucion} />
              <InfoItem icon={FileText} label="Idioma" value={material.idioma} />
            </div>

            {/* Botones de acción */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-600">
              <Button variant="success" icon={Download} size="lg" onClick={handleDescargarArchivo}>
                Descargar {esLibro ? 'libro' : 'infografía'}
              </Button>
              <Button variant="secondary" icon={Share2}>
                Compartir
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs responsivos */}
      <div className="border-b border-gray-600 overflow-x-auto">
        <nav className="flex space-x-8 min-w-max px-1">
          <button
            onClick={() => setActiveTab('descripcion')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'descripcion'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Descripción</span>
          </button>
          
          <button
            onClick={() => setActiveTab('detalles')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'detalles'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Detalles</span>
          </button>
        </nav>
      </div>

      {/* Contenido de las tabs */}
      <div className="space-y-6">
        {activeTab === 'descripcion' && (
          <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 lg:p-8 border border-gray-600">
            <h3 className="font-oswald text-xl font-bold text-white mb-6">
              Descripción {esLibro ? 'del libro' : 'de la infografía'}
            </h3>
            <div className="prose prose-invert max-w-none font-montserrat text-text prose-headings:text-white prose-strong:text-white prose-ul:text-text">
              <p className="mb-4 leading-relaxed">
                {material.descripcionCompleta}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'detalles' && (
          <div className="space-y-8">
            {/* Información adicional */}
            <div className="bg-background-grisclaro rounded-xl p-6 border border-gray-600">
              <h3 className="font-oswald text-xl font-bold text-white mb-6">Información adicional</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Columna izquierda */}
                <div className="space-y-4">
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Fecha de creación:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.fechaCreacion}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">ID del material:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      #{material.id}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Idioma:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.idioma}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Tipo de material:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {esLibro ? 'Libro digital' : 'Infografía'}
                    </p>
                  </div>
                </div>

                {/* Columna derecha */}
                <div className="space-y-4">
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Institución:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.institucion}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Categoría:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.categoria}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Estado de publicación:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.estado}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Destacado:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {material.destacado ? 'Sí' : 'No'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Botones de acción inferior - Solo móvil */}
      <div className="lg:hidden sticky bottom-0 bg-background border-t border-gray-600 p-4 -mx-4 mt-8">
        <div className="flex gap-3">
          <Button 
            variant="secondary" 
            icon={ArrowLeft} 
            onClick={handleBackToList} 
            className="flex-1"
            disabled={showDeleteMessage}
          >
            Volver
          </Button>
          <Button 
            variant="success" 
            icon={Download} 
            onClick={handleDescargarArchivo} 
            className="flex-1"
            disabled={showDeleteMessage}
          >
            Descargar
          </Button>
        </div>
      </div>

      {/* Modal de confirmación de eliminación */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300 p-4">
          <div className="bg-background-grisclaro rounded-2xl shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50 max-w-md w-full">
            <div className="p-6">
              {/* Icono de advertencia */}
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-600 rounded-full animate-in zoom-in-0 duration-500 delay-200">
                <Trash2 className="w-8 h-8 text-white" />
              </div>

              {/* Título */}
              <h3 className="font-oswald text-xl font-bold text-white text-center mb-2 animate-in slide-in-from-bottom-4 duration-500 delay-100">
                ¿Eliminar {esLibro ? 'libro' : 'infografía'}?
              </h3>

              {/* Descripción */}
              <p className="font-montserrat text-text text-center mb-6 animate-in slide-in-from-bottom-4 duration-500 delay-200">
                Esta acción no se puede deshacer. {esLibro ? 'El libro' : 'La infografía'}{" "}
                <span className="font-semibold text-white">"{material.titulo}"</span>{" "}
                será eliminado permanentemente.
              </p>

              {/* Botones */}
              <div className="flex flex-col sm:flex-row gap-3 animate-in slide-in-from-bottom-4 duration-500 delay-300">
                <Button
                  variant="secondary"
                  onClick={cancelDelete}
                  disabled={isDeleting}
                  className="flex-1 justify-center"
                >
                  Cancelar
                </Button>
                <Button
                  variant="danger"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  icon={isDeleting ? null : Trash2}
                  className="flex-1 justify-center"
                >
                  {isDeleting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Eliminando...</span>
                    </div>
                  ) : (
                    'Eliminar definitivamente'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para deshabilitar interacciones durante la eliminación */}
      {isDeleting && (
        <div className="fixed inset-0 bg-transparent z-40"></div>
      )}
    </div>
  );
};

export default LibrosView;