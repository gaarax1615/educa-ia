import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Plus, Newspaper, Calendar, MessageSquare, PlayCircle, CheckCircle, Upload } from 'lucide-react';



export const ComunicacionNuevo = ({ onBack = () => {} }) => {
  const navigate = useNavigate(); // Usar useNavigate directamente
  const [selectedComunicacionType, setSelectedComunicacionType] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Tipos de comunicación disponibles
  const tiposComunicacion = [
    {
      id: 'blog',
      titulo: 'Blog',
      descripcion: 'Crear artículos educativos y contenido de blog',
      icono: MessageSquare,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary'
    },
    {
      id: 'noticias',
      titulo: 'Noticia',
      descripcion: 'Crear noticias y comunicados institucionales',
      icono: Newspaper,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary'
    },
    {
      id: 'eventos',
      titulo: 'Evento',
      descripcion: 'Crear eventos, conferencias y actividades',
      icono: Calendar,
      color: 'bg-background',
      colorHover: 'bg-background',
      borderColor: 'border-background',
      iconBg: 'bg-background-grisclaro text-text-primary',
      text:'text-text-primary'
    }
  ];

  // Estado del formulario para blog
  const [formData, setFormData] = useState({
    titulo: '',
    slug: '',
    imagenPortada: null,
    imagenPortadaThumbnail: null,
    descripcionCorta: '',
    autor: '',
    publicado: false,
    destacado: false,
    cuerpoEvento: '',
    fechaPublicacion: '',
    horaPublicacion: '',
    imagenInicial: null,
    estado: 'Borrador',
    tiempoLectura: '',
    categoria: '',
    autorEmail: '',
    resumen: '',
    contenido: ''
  });

  // Opciones para selectores
  const categoriasDisponibles = [
    'Educación',
    'Tecnología',
    'Investigación',
    'Innovación',
    'Ciencia',
    'Tutorial',
    'Opinión',
    'Noticia'
  ];

  // Funciones de navegación con validación
  const handleBackToList = () => {
    try {
      navigate('/dashboard/comunicacion');
    } catch (error) {
      console.error('Error navigating:', error);
      window.location.href = '/dashboard/comunicacion';
    }
  };

  const handleBackToDashboard = () => {
    try {
      navigate('/dashboard');
    } catch (error) {
      console.error('Error navigating:', error);
      window.location.href = '/dashboard';
    }
  };

  const handleSelectComunicacionType = (tipo) => {
    console.log('Seleccionando tipo:', tipo);
    if (tipo === 'blog') {
      setSelectedComunicacionType('blog');
    } else if (tipo === 'noticias') {
      setSelectedComunicacionType('noticias');
    } else if (tipo === 'eventos') {
      setSelectedComunicacionType('eventos');
    }
  };

  const handleBackToSelector = () => {
    setSelectedComunicacionType(null);
    setFormData({
      titulo: '',
      slug: '',
      imagenPortada: null,
      imagenPortadaThumbnail: null,
      descripcionCorta: '',
      autor: '',
      publicado: false,
      destacado: false,
      cuerpoEvento: '',
      fechaPublicacion: '',
      horaPublicacion: '',
      imagenInicial: null,
      estado: 'Borrador',
      tiempoLectura: '',
      categoria: '',
      autorEmail: '',
      resumen: '',
      contenido: ''
    });
    setErrors({});
  };

  const handleImageUpload = (field, event) => {
    const file = event.target.files[0];
    if (file) {
      // Validar tipo de archivo
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          [field]: 'Formato no válido. Use JPG, PNG, GIF o WEBP'
        }));
        return;
      }
      
      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          [field]: 'El archivo es muy grande. Máximo 5MB'
        }));
        return;
      }

      setFormData(prev => ({
        ...prev,
        [field]: file
      }));
      
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.titulo.trim()) {
      newErrors.titulo = 'El título es obligatorio';
    }
    
    if (!formData.tiempoLectura.trim()) {
      newErrors.tiempoLectura = 'El tiempo de lectura es obligatorio';
    }
    
    if (!formData.categoria.trim()) {
      newErrors.categoria = 'La categoría es obligatoria';
    }
    
    if (!formData.autor.trim()) {
      newErrors.autor = 'El autor es obligatorio';
    }
    
    if (!formData.autorEmail.trim()) {
      newErrors.autorEmail = 'El email del autor es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.autorEmail)) {
      newErrors.autorEmail = 'Ingrese un correo electrónico válido';
    }
    
    if (!formData.resumen.trim()) {
      newErrors.resumen = 'El resumen es obligatorio';
    }
    
    if (!formData.contenido.trim()) {
      newErrors.contenido = 'El contenido es obligatorio';
    }
    
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newId = Math.floor(Math.random() * 1000) + 10;
      
      // Mostrar mensaje de éxito con animación
      setShowSuccessMessage(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar a la vista del blog
      setTimeout(() => {
        try {
          navigate(`/dashboard/comunicacion/`);
        } catch (error) {
          console.error('Error navigating after success:', error);
          window.location.href = `/dashboard/comunicacion/`;
        }
      }, 2500);
      
    } catch (error) {
      console.error('Error al crear contenido:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAsDraft = async () => {
    setFormData(prev => ({ ...prev, estado: 'Borrador' }));
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API para guardar como borrador
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newId = Math.floor(Math.random() * 1000) + 10;
      
      // Mostrar mensaje de éxito con animación
      setShowSuccessMessage(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar a la vista del blog
      setTimeout(() => {
        try {
          navigate(`/dashboard/blogs/${newId}`);
        } catch (error) {
          console.error('Error navigating after success:', error);
          window.location.href = `/dashboard/blogs/${newId}`;
        }
      }, 2500);
      
    } catch (error) {
      console.error('Error al guardar borrador:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Función para obtener el icono y título según el tipo seleccionado
  const getTipoInfo = () => {
    const tipo = tiposComunicacion.find(t => t.id === selectedComunicacionType);
    return tipo || { titulo: 'Contenido', icono: FileText };
  };

  // Si se seleccionó noticias o eventos, mostrar el componente correspondiente
  if (selectedComunicacionType === 'noticias') {
    return (
      <NoticiasNuevo 
        onBack={handleBackToSelector}
      />
    );
  }

  if (selectedComunicacionType === 'eventos') {
    return (
      <NuevoEvento 
        onBack={handleBackToSelector}
      />
    );
  }

  // Si se seleccionó blog, mostrar el formulario de blog (formulario interno)
  if (selectedComunicacionType === 'blog') {
    const tipoInfo = getTipoInfo();
    const IconComponent = tipoInfo.icono;

    return (
      <div className="space-y-8 relative">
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
                    ¡{tipoInfo.titulo} creado exitosamente!
                  </h3>
                  <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                    <span className="font-semibold">{formData.titulo}</span> ha sido creado correctamente.
                  </p>
                  <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                    Redirigiendo a la vista del {tipoInfo.titulo.toLowerCase()}...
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

        {/* Overlay para deshabilitar interacciones durante el éxito */}
        {showSuccessMessage && (
          <div className="fixed inset-0 bg-transparent z-40"></div>
        )}

        {/* Header */}
        <div className="flex flex-col space-y-4">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm font-montserrat">
            <button 
              onClick={handleBackToDashboard}
              className="text-text-primary hover:text-text-alternative transition-colors duration-300"
              disabled={showSuccessMessage}
            >
              Inicio
            </button>
            <span className="text-text">/</span>
            <button 
              onClick={handleBackToList}
              className="text-text-primary hover:text-text-alternative transition-colors duration-300"
              disabled={showSuccessMessage}
            >
              Comunicación
            </button>
            <span className="text-text">/</span>
            <span className="text-white">Nuevo {tipoInfo.titulo.toLowerCase()}</span>
          </nav>

          {/* Título y botones de acción */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleBackToSelector}
                className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-3 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300"
                disabled={showSuccessMessage}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Cambiar tipo</span>
              </button>
              <div>
                <h1 className="font-oswald text-3xl font-bold text-white">Crear nuevo {tipoInfo.titulo.toLowerCase()}</h1>
                <p className="font-montserrat text-text text-sm">Completa la información para crear tu {tipoInfo.titulo.toLowerCase()}</p>
              </div>
            </div>
            
            <button 
              onClick={handleBackToList}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={showSuccessMessage}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cancelar</span>
            </button>
          </div>
        </div>

        {/* Formulario de blog */}
        <div className="space-y-8">
          {/* Información básica */}
          <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-background-secondary rounded-lg">
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Información del {tipoInfo.titulo.toLowerCase()}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Título */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Título del artículo <span className="text-text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => handleInputChange('titulo', e.target.value)}
                  placeholder="Ingrese el título del artículo"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.titulo ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.titulo && (
                  <p className="font-montserrat text-xs text-red-400">{errors.titulo}</p>
                )}
              </div>

              {/* Tiempo de lectura */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Tiempo de lectura <span className="text-text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={formData.tiempoLectura}
                  onChange={(e) => handleInputChange('tiempoLectura', e.target.value)}
                  placeholder="ej: 5 min"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.tiempoLectura ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.tiempoLectura && (
                  <p className="font-montserrat text-xs text-red-400">{errors.tiempoLectura}</p>
                )}
              </div>

              {/* Categoría */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Categoría <span className="text-text-primary">*</span>
                </label>
                <select
                  value={formData.categoria}
                  onChange={(e) => handleInputChange('categoria', e.target.value)}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.categoria ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                >
                  <option value="">Seleccionar categoría</option>
                  {categoriasDisponibles.map((categoria, index) => (
                    <option key={index} value={categoria}>{categoria}</option>
                  ))}
                </select>
                {errors.categoria && (
                  <p className="font-montserrat text-xs text-red-400">{errors.categoria}</p>
                )}
              </div>

              {/* Autor */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Autor <span className="text-text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={formData.autor}
                  onChange={(e) => handleInputChange('autor', e.target.value)}
                  placeholder="Nombre del autor"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.autor ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.autor && (
                  <p className="font-montserrat text-xs text-red-400">{errors.autor}</p>
                )}
              </div>

              {/* Email del autor */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Email del autor <span className="text-text-primary">*</span>
                </label>
                <input
                  type="email"
                  value={formData.autorEmail}
                  onChange={(e) => handleInputChange('autorEmail', e.target.value)}
                  placeholder="email@universidad.mx"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.autorEmail ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.autorEmail && (
                  <p className="font-montserrat text-xs text-red-400">{errors.autorEmail}</p>
                )}
              </div>

              {/* Resumen */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Resumen <span className="text-text-primary">*</span>
                </label>
                <textarea
                  value={formData.resumen}
                  onChange={(e) => handleInputChange('resumen', e.target.value)}
                  placeholder="Breve descripción del artículo..."
                  rows={3}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                    errors.resumen ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.resumen && (
                  <p className="font-montserrat text-xs text-red-400">{errors.resumen}</p>
                )}
              </div>

              {/* Contenido */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Contenido completo <span className="text-text-primary">*</span>
                </label>
                <textarea
                  value={formData.contenido}
                  onChange={(e) => handleInputChange('contenido', e.target.value)}
                  placeholder="Contenido completo del artículo..."
                  rows={8}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                    errors.contenido ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage}
                />
                {errors.contenido && (
                  <p className="font-montserrat text-xs text-red-400">{errors.contenido}</p>
                )}
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              type="button"
              onClick={handleSaveAsDraft}
              disabled={isSubmitting || showSuccessMessage}
              className="bg-background-secondary hover:bg-background-grisclaro text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
            >
              <FileText className="w-4 h-4" />
              <span>
                {isSubmitting && formData.estado === 'Borrador' 
                  ? 'Guardando borrador...' 
                  : 'Guardar como borrador'
                }
              </span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || showSuccessMessage}
              className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
            >
              <IconComponent className="w-4 h-4" />
              <span>
                {isSubmitting && formData.estado !== 'Borrador'
                  ? `Creando ${tipoInfo.titulo.toLowerCase()}...` 
                  : `Crear ${tipoInfo.titulo.toLowerCase()}`
                }
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
   

  // Si no se ha seleccionado un tipo, mostrar el selector
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
          >
            Comunicación
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Nuevo contenido</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="font-oswald text-3xl font-bold text-white mb-2">Crear nuevo contenido</h1>
            <p className="font-montserrat text-text">Selecciona el tipo de contenido que deseas crear</p>
          </div>
          
          <button 
            onClick={handleBackToList}
            className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Cancelar</span>
          </button>
        </div>
      </div>

      {/* Selector de tipo de comunicación */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {tiposComunicacion.map((tipo) => {
          const IconComponent = tipo.icono;
          return (
            <div
              key={tipo.id}
              onClick={() => handleSelectComunicacionType(tipo.id)}
              className={`group cursor-pointer bg-gradient-to-br ${tipo.color} hover:${tipo.colorHover} rounded-2xl p-8 border-2 ${tipo.borderColor} hover:border-white/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl`}
            >
              <div className="text-center space-y-6">
                {/* Icono */}
                <div className={`inline-flex items-center justify-center w-20 h-20 ${tipo.iconBg} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>

                {/* Contenido */}
                <div className="space-y-3">
                  <h3 className="font-oswald text-2xl font-bold text-white group-hover:text-white/90 transition-colors duration-300">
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

      {/* Información adicional */}
      <div className="bg-background-grisclaro rounded-xl p-6 border border-gray-600">
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-text-primary rounded-lg flex-shrink-0">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-oswald text-lg font-bold text-white mb-2">Información sobre los tipos de contenido</h3>
            <div className="space-y-3 font-montserrat text-sm text-text">
              <div>
                <span className="font-semibold text-text-alternative">Blog:</span> Perfecto para artículos educativos, tutoriales, análisis y contenido de valor para la comunidad académica.
              </div>
              <div>
                <span className="font-semibold text-text-alternative">Noticias:</span> Ideal para comunicados oficiales, logros institucionales, convenios y noticias relevantes.
              </div>
              <div>
                <span className="font-semibold text-text-alternative">Eventos:</span> Excelente para conferencias, talleres, seminarios, webinars y actividades académicas.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComunicacionNuevo;