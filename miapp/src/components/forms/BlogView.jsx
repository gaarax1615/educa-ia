import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User, FileText, ExternalLink, Tag, Building2, Star, Eye, Clock, CheckCircle, X } from 'lucide-react';
// TODO: Import del hook API personalizado cuando esté disponible
// import { useApi } from './path/to/useApi';

export const BlogView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('contenido');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // TODO: Descomentar cuando el hook esté disponible
  // const { deleteBlog, getBlog } = useApi();

  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchBlog = async () => {
  //     try {
  //       const blog = await getBlog(id);
  //       setBlog(blog);
  //     } catch (error) {
  //       console.error('Error al cargar blog:', error);
  //     }
  //   };
  //   fetchBlog();
  // }, [id, getBlog]);

  // Datos genéricos - TODO: Reemplazar con datos del API
  const blog = {
    id: id,
    titulo: "Título del Blog",
    resumen: "Resumen del blog que será cargado desde el backend.",
    contenidoCompleto: "Contenido completo del blog que será cargado desde el backend.",
    tipo: "blog",
    categoria: "Categoría del blog",
    autor: "Nombre del Autor",
    autorEmail: "autor@email.com",
    fechaPublicacion: "DD/MM/YYYY",
    fechaCreacion: "DD/MM/YYYY",
    institucion: "Institución del Autor",
    estado: "Estado del blog",
    destacado: false,
    tiempoLectura: "0 min",
    imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&crop=center",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face",
    tags: ["Tag1", "Tag2", "Tag3"],
    vistas: 0,
    likes: 0,
    comentarios: 0,
    compartidas: 0,
    iniciativaRelacionada: "Iniciativa relacionada",
    audienciaObjetivo: "Audiencia objetivo"
  };

  // Funciones de navegación
  const handleBackToList = () => {
    navigate('/dashboard/comunicacion');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };
  
  // Redirección simple al formulario de blog (preparado para backend)
  const handleEditarBlog = () => {
    // El backend detectará que es edición por el parámetro edit
    navigate(`/dashboard/blogform?edit=${id}`);
  };
  
  const handleEliminarBlog = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    
    try {
      // TODO: Reemplazar con llamada real al API
      // await deleteBlog(id);
      
      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Blog ${id} eliminado exitosamente`);
      
      // Mostrar mensaje de éxito
      setShowDeleteSuccess(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar al listado de comunicación
      setTimeout(() => {
        navigate('/dashboard/comunicacion');
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar blog:', error);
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
                  ¿Eliminar blog?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. El blog <span className="font-semibold text-white">"{blog.titulo}"</span> será eliminado permanentemente.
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
                  ¡Blog eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  El blog <span className="font-semibold">"{blog.titulo}"</span> ha sido eliminado.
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
            Blog
          </button>
          <span className="text-text">/</span>
          <span className="text-white truncate">{blog.titulo}</span>
        </nav>

        {/* Título y acciones */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-start lg:justify-between lg:space-y-0">
          <h1 className="font-oswald text-2xl md:text-3xl font-bold text-white leading-tight">
            {blog.titulo}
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
              onClick={handleEditarBlog}
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              Editar
            </Button>
            <Button 
              variant="danger" 
              icon={Trash2} 
              onClick={handleEliminarBlog}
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
                src={blog.imagen} 
                alt={blog.titulo}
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
              <Badge variant="info">
                {blog.tipo}
              </Badge>
              <Badge variant={blog.estado === 'Publicado' ? 'success' : 'warning'}>
                {blog.estado}
              </Badge>
              {blog.destacado && (
                <Badge variant="featured">
                  <Star className="w-3 h-3 mr-1" />
                  Destacado
                </Badge>
              )}
            </div>

            {/* Resumen */}
            <p className="font-montserrat text-text leading-relaxed">
              {blog.resumen}
            </p>

            {/* Información en grid responsivo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoItem icon={User} label="Autor" value={
                <div>
                  <div>{blog.autor}</div>
                  <div className="text-xs opacity-75">{blog.autorEmail}</div>
                </div>
              } />
              <InfoItem icon={Calendar} label="Publicación" value={blog.fechaPublicacion} />
              <InfoItem icon={Building2} label="Institución" value={blog.institucion} />
            </div>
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
            <h3 className="font-oswald text-xl font-bold text-white mb-6">Contenido del artículo</h3>
            <div className="prose prose-invert max-w-none font-montserrat text-text prose-headings:text-white prose-strong:text-white prose-ul:text-text">
              <p className="mb-4 leading-relaxed">
                {blog.contenidoCompleto}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'detalles' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Información técnica */}
            <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 border border-gray-600">
              <h3 className="font-oswald text-xl font-bold text-white mb-4">Información técnica</h3>
              <div className="space-y-4">
                <InfoItem icon={Calendar} label="Fecha de creación" value={blog.fechaCreacion} />
                <InfoItem icon={FileText} label="ID del artículo" value={`#${blog.id}`} />
              </div>
            </div>

            {/* Información adicional */}
            <div className="bg-background-grisclaro rounded-xl p-4 md:p-6 border border-gray-600">
              <h3 className="font-oswald text-xl font-bold text-white mb-4">Información adicional</h3>
              <div className="space-y-4">
                <InfoItem icon={Tag} label="Categoría" value={blog.categoria} />
                {blog.audienciaObjetivo && (
                  <InfoItem icon={User} label="Dirigido a" value={blog.audienciaObjetivo} />
                )}
                {blog.iniciativaRelacionada && (
                  <InfoItem icon={Building2} label="Iniciativa relacionada" value={blog.iniciativaRelacionada} />
                )}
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
            disabled={showDeleteConfirm || showDeleteSuccess}
          >
            Volver
          </Button>
          <Button 
            variant="primary" 
            icon={Edit} 
            onClick={handleEditarBlog} 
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

export default BlogView;