import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, FileText, User, Building2, Calendar, Tag, Image, CheckCircle, X, Upload, Check, Video, Clock, Star } from 'lucide-react';

export const MaterialesEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Datos simulados del video - vendrán del backend
  const videoData = {
    id: id,
    tipoMaterial: 'videos',
    titulo: 'Fundamentos de Python para Principiantes',
    autor: 'Dr. Carlos Mendoza',
    institucion: 'Universidad de Guanajuato',
    descripcionCorta: 'Serie de videos que cubren desde la instalación hasta programación orientada a objetos en Python.',
    imagenPortadaUrl: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=300&fit=crop&crop=center',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop&crop=center',
    publicado: true,
    destacado: true,
    fechaPublicacion: '2024-01-15',
    horaPublicacion: '10:30',
    // Campo específico para videos
    urlVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  };

  // Estado del formulario inicializado con los datos del video
  const [formData, setFormData] = useState({
    // Campos generales
    tipoMaterial: videoData.tipoMaterial,
    titulo: videoData.titulo,
    autor: videoData.autor,
    institucion: videoData.institucion,
    descripcionCorta: videoData.descripcionCorta,
    imagenPortada: null,
    imagenPortadaPreview: videoData.imagenPortadaUrl,
    thumbnail: null,
    thumbnailPreview: videoData.thumbnailUrl,
    publicado: videoData.publicado,
    destacado: videoData.destacado,
    fechaPublicacion: videoData.fechaPublicacion,
    horaPublicacion: videoData.horaPublicacion,
    
    // Campo específico para videos
    urlVideo: videoData.urlVideo
  });

  // Función para navegar a materiales con manejo de errores
  const navigateToMateriales = () => {
    try {
      navigate('/dashboard/materiales');
    } catch (error) {
      console.error('Error navigating:', error);
      window.location.href = '/dashboard/materiales';
    }
  };

  // Efecto para manejar la redirección después del éxito
  useEffect(() => {
    if (showSuccessMessage) {
      console.log('Iniciando proceso de redirección...');
      
      // Iniciar la animación de la barra de progreso
      const progressTimer = setTimeout(() => {
        setProgressWidth(100);
      }, 100);

      // Configurar la redirección después de 2.5 segundos
      const redirectTimer = setTimeout(() => {
        navigateToMateriales();
      }, 2500);

      // Cleanup
      return () => {
        clearTimeout(progressTimer);
        clearTimeout(redirectTimer);
      };
    }
  }, [showSuccessMessage]);

  // Funciones de navegación con manejo de errores
  const handleBackToList = () => {
    try {
      navigate('/dashboard/materiales');
    } catch (error) {
      console.error('Error navigating:', error);
      window.location.href = '/dashboard/materiales';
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

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        imagenPortada: file
      }));
      
      // Crear preview de la imagen
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          imagenPortadaPreview: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        thumbnail: file
      }));
      
      // Crear preview del thumbnail
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          thumbnailPreview: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validaciones generales
    if (!formData.titulo.trim()) {
      newErrors.titulo = 'El título es obligatorio';
    }
    
    if (!formData.autor.trim()) {
      newErrors.autor = 'El autor es obligatorio';
    }
    
    if (!formData.institucion.trim()) {
      newErrors.institucion = 'La institución es obligatoria';
    }
    
    if (!formData.descripcionCorta.trim()) {
      newErrors.descripcionCorta = 'La descripción corta es obligatoria';
    }
    
    // Validación específica para videos
    if (!formData.urlVideo.trim()) {
      newErrors.urlVideo = 'La URL del video es obligatoria';
    }
    
    return newErrors;
  };

  const handleUpdateMaterial = async () => {
    console.log('Iniciando actualización de video...');
    
    // Validar formulario
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      console.log('Errores de validación:', newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API para actualizar
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Video actualizado con ID:', id);
      
      // Mostrar mensaje de éxito
      setShowSuccessMessage(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setProgressWidth(100), 100);
      
    } catch (error) {
      console.error('Error al actualizar video:', error);
      alert('Error al actualizar el video. Por favor intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndContinue = async () => {
    console.log('Guardando cambios...');
    
    // Validar formulario
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Cambios guardados para video ID:', id);
      
      // Mostrar notificación temporal
      alert('Cambios guardados exitosamente');
      
    } catch (error) {
      console.error('Error al guardar cambios:', error);
      alert('Error al guardar los cambios. Por favor intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEliminarMaterial = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este video? Esta acción no se puede deshacer.')) {
      console.log('Eliminar video con ID:', id);
      // Aquí iría la lógica para eliminar
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Mensaje de éxito animado */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2">
                  ¡Video actualizado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90">
                  <span className="font-semibold">{formData.titulo || 'El video'}</span> ha sido actualizado correctamente.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2">
                  Redirigiendo a materiales...
                </p>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${progressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={showSuccessMessage || isSubmitting}
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={showSuccessMessage || isSubmitting}
          >
            Materiales
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Editar video</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="font-oswald text-3xl font-bold text-white">Editar video</h1>
              <p className="font-montserrat text-text text-sm">Modifica la información de tu video</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button 
              onClick={handleBackToList}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              disabled={showSuccessMessage || isSubmitting}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cancelar</span>
            </button>
            
            <button 
              onClick={handleEliminarMaterial}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={showSuccessMessage || isSubmitting}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Formulario unificado */}
      <div className="space-y-8">
        {/* Información básica */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <Video className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Información general</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Título */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Título <span className="text-text-primary">*</span>
              </label>
              <input
                type="text"
                value={formData.titulo}
                onChange={(e) => handleInputChange('titulo', e.target.value)}
                placeholder="Ingrese el título"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.titulo ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.titulo && (
                <p className="font-montserrat text-xs text-red-400">{errors.titulo}</p>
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
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.autor && (
                <p className="font-montserrat text-xs text-red-400">{errors.autor}</p>
              )}
            </div>

            {/* Institución */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Institución <span className="text-text-primary">*</span>
              </label>
              <input
                type="text"
                value={formData.institucion}
                onChange={(e) => handleInputChange('institucion', e.target.value)}
                placeholder="Nombre de la institución"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.institucion ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.institucion && (
                <p className="font-montserrat text-xs text-red-400">{errors.institucion}</p>
              )}
            </div>

            {/* Descripción corta */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Descripción corta <span className="text-text-primary">*</span>
              </label>
              <textarea
                value={formData.descripcionCorta}
                onChange={(e) => handleInputChange('descripcionCorta', e.target.value)}
                placeholder="Breve descripción..."
                rows={3}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                  errors.descripcionCorta ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.descripcionCorta && (
                <p className="font-montserrat text-xs text-red-400">{errors.descripcionCorta}</p>
              )}
            </div>

            {/* Imagen de portada */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Imagen de portada
              </label>
              <div className="flex items-start space-x-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-text-primary file:text-white hover:file:bg-red-700"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <p className="font-montserrat text-xs text-text mt-1">
                    Deja vacío para mantener la imagen actual
                  </p>
                </div>
                {formData.imagenPortadaPreview && (
                  <div className="w-32 h-24">
                    <img
                      src={formData.imagenPortadaPreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Thumbnail
              </label>
              <div className="flex items-start space-x-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-text-primary file:text-white hover:file:bg-red-700"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <p className="font-montserrat text-xs text-text mt-1">
                    Deja vacío para mantener el thumbnail actual
                  </p>
                </div>
                {formData.thumbnailPreview && (
                  <div className="w-32 h-24">
                    <img
                      src={formData.thumbnailPreview}
                      alt="Thumbnail Preview"
                      className="w-full h-full object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Checkboxes */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.publicado}
                    onChange={(e) => handleInputChange('publicado', e.target.checked)}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Publicado</span>
                </label>
                
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.destacado}
                    onChange={(e) => handleInputChange('destacado', e.target.checked)}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Destacado</span>
                </label>
              </div>
            </div>

            {/* Fecha y hora de publicación */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Fecha de publicación
              </label>
              <input
                type="date"
                value={formData.fechaPublicacion}
                onChange={(e) => handleInputChange('fechaPublicacion', e.target.value)}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage || isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Hora de publicación
              </label>
              <input
                type="time"
                value={formData.horaPublicacion}
                onChange={(e) => handleInputChange('horaPublicacion', e.target.value)}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage || isSubmitting}
              />
            </div>
          </div>
        </div>

        {/* Configuración del video */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <Video className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Configuración del video</h2>
          </div>
          
          <div className="space-y-2">
            <label className="block font-montserrat text-sm font-medium text-white">
              URL del video (YouTube) <span className="text-text-primary">*</span>
            </label>
            <input
              type="url"
              value={formData.urlVideo}
              onChange={(e) => handleInputChange('urlVideo', e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                errors.urlVideo ? 'border-red-500' : 'border-gray-600'
              }`}
              disabled={showSuccessMessage || isSubmitting}
            />
            {errors.urlVideo && (
              <p className="font-montserrat text-xs text-red-400">{errors.urlVideo}</p>
            )}
            <p className="font-montserrat text-xs text-text">
              Ingrese la URL completa del video de YouTube
            </p>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
          <button
            type="button"
            onClick={handleSaveAndContinue}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <Save className="w-4 h-4" />
            <span>
              {isSubmitting && !showSuccessMessage ? 'Guardando...' : 'Guardar cambios'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleUpdateMaterial}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <Save className="w-4 h-4" />
            <span>
              {isSubmitting && !showSuccessMessage ? 'Actualizando video...' : 'Actualizar video'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MaterialesEdit;