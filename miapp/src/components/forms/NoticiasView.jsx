import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User, FileText, ExternalLink, Tag, Building2, Star, Eye, CheckCircle, X } from 'lucide-react';
// TODO: Import del hook API personalizado cuando esté disponible
// import { useApi } from './path/to/useApi';

export const NoticiasView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('contenido');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // TODO: Descomentar cuando el hook esté disponible
  // const { deleteNoticia, getNoticia } = useApi();

  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchNoticia = async () => {
  //     try {
  //       const noticia = await getNoticia(id);
  //       setNoticia(noticia);
  //     } catch (error) {
  //       console.error('Error al cargar noticia:', error);
  //     }
  //   };
  //   fetchNoticia();
  // }, [id, getNoticia]);

  // Datos genéricos - TODO: Reemplazar con datos del API
  const noticia = {
    id: id,
    titulo: "Título de la Noticia",
    resumen: "Resumen de la noticia que será cargado desde el backend.",
    contenidoCompleto: "Contenido completo de la noticia que será cargado desde el backend.",
    tipo: "noticias",
    categoria: "Categoría de la noticia",
    autor: "Nombre del Autor",
    autorEmail: "autor@email.com",
    fechaPublicacion: "DD/MM/YYYY",
    fechaCreacion: "DD/MM/YYYY",
    institucion: "Institución del Autor",
    estado: "Estado de la noticia",
    destacada: false,
    urlExterna: null,
    imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=center",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
    tags: [],
    visitas: 0,
    compartida: 0,
    iniciativaRelacionada: "Iniciativa relacionada"
  };

  // Funciones de navegación
  const handleBackToList = () => {
    navigate('/dashboard/comunicacion');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };
  
  // Redirección simple al formulario de noticias (preparado para backend)
  const handleEditarNoticia = () => {
    // El backend detectará que es edición por el parámetro edit
    navigate(`/dashboard/Newsform?edit=${id}`);
  };
  
  const handleEliminarNoticia = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    
    try {
      // TODO: Reemplazar con llamada real al API
      // await deleteNoticia(id);
      
      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Noticia ${id} eliminada exitosamente`);
      
      // Mostrar mensaje de éxito
      setShowDeleteSuccess(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar al listado de comunicación
      setTimeout(() => {
        navigate('/dashboard/comunicacion');
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar noticia:', error);
      // TODO: Mostrar mensaje de error al usuario
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  // Componente de botón estandarizado
  const Button = ({ 
    variant = 'primary', 
    size = 'md', 
    icon: Icon, 
    children, 
    onClick,
    className = '',
    disabled = false
  }) => {
    const baseClasses = "inline-flex items-center justify-center font-montserrat font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-text-primary hover:bg-background-secondary text-white focus:ring-text-primary hover:scale-105 hover:shadow-medium",
      secondary: "bg-background-grisclaro border border-gray-600 text-text hover:bg-background hover:text-white focus:ring-gray-500",
      danger: "bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white focus:ring-red-500",
      ghost: "bg-transparent text-text-primary hover:bg-text-primary/10 focus:ring-text-primary"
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
      featured: "bg-yellow-500 text-black"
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
    <div className="space-y-6 md:space-y-8 p-4 md:p-0">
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
                  ¿Eliminar noticia?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. La noticia <span className="font-semibold text-white">"{noticia.titulo}"</span> será eliminada permanentemente.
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
                  ¡Noticia eliminada exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  La noticia <span className="font-semibold">"{noticia.titulo}"</span> ha sido eliminada.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo al listado de materiales...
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

      {/* Header responsivo */}
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors whitespace-nowrap"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors whitespace-nowrap"
          >
            Noticias
          </button>
          <span className="text-text">/</span>
          <span className="text-white truncate">{noticia.titulo}</span>
        </nav>

        {/* Título y acciones */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-start lg:justify-between lg:space-y-0">
          <h1 className="font-oswald text-2xl md:text-3xl font-bold text-white leading-tight">
            {noticia.titulo}
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:flex-shrink-0">
            <Button 
              variant="secondary" 
              icon={ArrowLeft} 
              onClick={handleBackToList}
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <span className="hidden sm:inline">Volver</span>
              <span className="sm:hidden">Lista</span>
            </Button>
            <Button 
              variant="primary" 
              icon={Edit} 
              onClick={handleEditarNoticia}
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              Editar
            </Button>
            <Button 
              variant="danger" 
              icon={Trash2} 
              onClick={handleEliminarNoticia}
              disabled={showDeleteConfirm || showDeleteSuccess}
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
          {/* Imagen */}
          <div className="lg:col-span-1">
            <div className="aspect-video lg:aspect-square w-full bg-background rounded-xl overflow-hidden">
              <img 
                src={noticia.imagen} 
                alt={noticia.titulo}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&crop=center";
                }}
              />
            </div>
          </div>

          {/* Información */}
          <div className="lg:col-span-2 space-y-6">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {/* Tipo de noticia */}
              <Badge variant="info">
                Noticia
              </Badge>
              
              {/* Estado de la noticia */}
              <Badge variant={noticia.estado === 'Publicada' ? 'success' : 'warning'}>
                {noticia.estado}
              </Badge>
              
              {/* Destacada */}
              {noticia.destacada && (
                <Badge variant="featured">
                  <Star className="w-3 h-3 mr-1" />
                  Destacada
                </Badge>
              )}
            </div>

            {/* Resumen */}
            <p className="font-montserrat text-text leading-relaxed">
              {noticia.resumen}
            </p>

            {/* Información en grid responsivo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoItem icon={User} label="Autor" value={
                <div>
                  <div>{noticia.autor}</div>
                  <div className="text-xs opacity-75">{noticia.autorEmail}</div>
                </div>
              } />
              <InfoItem icon={Calendar} label="Publicación" value={noticia.fechaPublicacion} />
              <InfoItem icon={Building2} label="Institución" value={noticia.institucion} />
            </div>

            {/* Enlace externo (si existe) */}
            {noticia.urlExterna && (
              <div className="pt-4 border-t border-gray-600">
                <a 
                  href={noticia.urlExterna} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-text-primary hover:text-text-alternative transition-colors"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Ver fuente original
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs responsivos */}
      <div className="border-b border-gray-600 overflow-x-auto">
        <nav className="flex space-x-8 min-w-max px-1">
          <button
            onClick={() => setActiveTab('contenido')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              activeTab === 'contenido'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Contenido</span>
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
        {activeTab === 'contenido' && (
          <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 lg:p-8 border border-gray-600">
            <h3 className="font-oswald text-xl font-bold text-white mb-6">Contenido de la noticia</h3>
            <div className="prose prose-invert max-w-none font-montserrat text-text prose-headings:text-white prose-strong:text-white prose-ul:text-text">
              <p className="mb-4 leading-relaxed">
                {noticia.contenidoCompleto}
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
                      {noticia.fechaCreacion}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">ID de la noticia:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      #{noticia.id}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Categoría:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.categoria}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Visitas:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.visitas?.toLocaleString() || 0} vistas
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Veces compartida:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.compartida} veces
                    </p>
                  </div>
                </div>

                {/* Columna derecha */}
                <div className="space-y-4">
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Iniciativa relacionada:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.iniciativaRelacionada || 'No especificada'}
                    </p>
                  </div>
                  
                  {noticia.urlExterna && (
                    <div>
                      <span className="font-montserrat text-sm font-semibold text-white">URL externa:</span>
                      <p className="font-montserrat text-sm text-text-primary hover:text-text-alternative cursor-pointer mt-1 break-all">
                        {noticia.urlExterna}
                      </p>
                    </div>
                  )}
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Estado de publicación:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.estado}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Destacada:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {noticia.destacada ? 'Sí' : 'No'}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Sección de tags si existe */}
              {noticia.tags?.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-600">
                  <span className="font-montserrat text-sm font-semibold text-white">Etiquetas:</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {noticia.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2 py-1 text-xs font-medium bg-background text-text-primary rounded border border-gray-600"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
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
            disabled={showDeleteConfirm || showDeleteSuccess}
          >
            Volver
          </Button>
          <Button 
            variant="primary" 
            icon={Edit} 
            onClick={handleEditarNoticia} 
            className="flex-1"
            disabled={showDeleteConfirm || showDeleteSuccess}
          >
            Editar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NoticiasView;