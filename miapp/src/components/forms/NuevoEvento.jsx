import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle, Upload, MapPin, Clock, Globe, FileText } from 'lucide-react';

export const NuevoEvento = ({ onBack = () => {} }) => {
  const navigate = useNavigate(); // Usar useNavigate directamente
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Estado del formulario
  const [formData, setFormData] = useState({
    titulo: '',
    slug: '',
    descripcionCorta: '',
    cuerpoEvento: '',
    autor: '',
    modalidad: '',
    fechaHoraInicio: '',
    lugar: '',
    enlaceVirtual: '',
    enlaceRegistro: '',
    imagenPortada: null,
    imagenPortadaThumbnail: null,
    tipoEvento: '',
    publicado: false,
    destacado: false,
    cancelado: false,
    estado: 'Borrador'
  });

  // Opciones para selectores
  const modalidadesDisponibles = [
    'Presencial',
    'Virtual',
    'Híbrido'
  ];

  const tiposEventoDisponibles = [
    'Conferencia',
    'Seminario',
    'Taller',
    'Congreso',
    'Simposio',
    'Mesa redonda',
    'Workshop',
    'Curso',
    'Diplomado'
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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.titulo.trim()) {
      newErrors.titulo = 'El título es obligatorio';
    }
    
    if (!formData.descripcionCorta.trim()) {
      newErrors.descripcionCorta = 'La descripción corta es obligatoria';
    }
    
    if (!formData.cuerpoEvento.trim()) {
      newErrors.cuerpoEvento = 'El cuerpo del evento es obligatorio';
    }
    
    if (!formData.autor.trim()) {
      newErrors.autor = 'El autor es obligatorio';
    }
    
    if (!formData.modalidad.trim()) {
      newErrors.modalidad = 'La modalidad es obligatoria';
    }
    
    if (!formData.fechaHoraInicio.trim()) {
      newErrors.fechaHoraInicio = 'La fecha y hora de inicio es obligatoria';
    }
    
    if (!formData.lugar.trim()) {
      newErrors.lugar = 'El lugar es obligatorio';
    }
    
    if (!formData.tipoEvento.trim()) {
      newErrors.tipoEvento = 'El tipo de evento es obligatorio';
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
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newId = Math.floor(Math.random() * 1000) + 10;
      
      setShowSuccessMessage(true);
      setTimeout(() => setProgressWidth(100), 100);
      
      setTimeout(() => {
        try {
          navigate('/dashboard/comunicacion');
        } catch (error) {
          console.error('Error navigating after success:', error);
          window.location.href = '/dashboard/comunicacion';
        }
      }, 2500);
      
    } catch (error) {
      console.error('Error al crear evento:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Mensaje de éxito animado */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 ">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡Evento creado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  <span className="font-semibold">{formData.titulo}</span> ha sido creado correctamente.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo a la lista de eventos...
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
          <span className="text-white">Nuevo evento</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onBack}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-3 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300"
              disabled={showSuccessMessage}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cambiar tipo</span>
            </button>
            <div>
              <h1 className="font-oswald text-3xl font-bold text-white">Crear nuevo evento</h1>
              <p className="font-montserrat text-text text-sm">Completa la información para crear tu evento</p>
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

      {/* Formulario de evento */}
      <div className="space-y-8">
        {/* Información básica */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-red-600 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Información del evento</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Título */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Título del evento <span className="text-text-primary">*</span>
              </label>
              <input
                type="text"
                value={formData.titulo}
                onChange={(e) => handleInputChange('titulo', e.target.value)}
                placeholder="Ingrese el título del evento"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.titulo ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.titulo && (
                <p className="font-montserrat text-xs text-red-400">{errors.titulo}</p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Slug
              </label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => handleInputChange('slug', e.target.value)}
                placeholder="url-amigable-del-evento"
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage}
              />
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
                placeholder="Nombre del organizador"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.autor ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.autor && (
                <p className="font-montserrat text-xs text-red-400">{errors.autor}</p>
              )}
            </div>

            {/* Modalidad */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Modalidad <span className="text-text-primary">*</span>
              </label>
              <select
                value={formData.modalidad}
                onChange={(e) => handleInputChange('modalidad', e.target.value)}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.modalidad ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              >
                <option value="">Seleccionar modalidad</option>
                {modalidadesDisponibles.map((modalidad, index) => (
                  <option key={index} value={modalidad}>{modalidad}</option>
                ))}
              </select>
              {errors.modalidad && (
                <p className="font-montserrat text-xs text-red-400">{errors.modalidad}</p>
              )}
            </div>

            {/* Tipo de evento */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Tipo de evento <span className="text-text-primary">*</span>
              </label>
              <select
                value={formData.tipoEvento}
                onChange={(e) => handleInputChange('tipoEvento', e.target.value)}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.tipoEvento ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              >
                <option value="">Seleccionar tipo</option>
                {tiposEventoDisponibles.map((tipo, index) => (
                  <option key={index} value={tipo}>{tipo}</option>
                ))}
              </select>
              {errors.tipoEvento && (
                <p className="font-montserrat text-xs text-red-400">{errors.tipoEvento}</p>
              )}
            </div>

            {/* Fecha y hora de inicio */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Fecha y hora de inicio <span className="text-text-primary">*</span>
              </label>
              <input
                type="datetime-local"
                value={formData.fechaHoraInicio}
                onChange={(e) => handleInputChange('fechaHoraInicio', e.target.value)}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.fechaHoraInicio ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.fechaHoraInicio && (
                <p className="font-montserrat text-xs text-red-400">{errors.fechaHoraInicio}</p>
              )}
            </div>

            {/* Lugar */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Lugar <span className="text-text-primary">*</span>
              </label>
              <input
                type="text"
                value={formData.lugar}
                onChange={(e) => handleInputChange('lugar', e.target.value)}
                placeholder="Ubicación del evento"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.lugar ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.lugar && (
                <p className="font-montserrat text-xs text-red-400">{errors.lugar}</p>
              )}
            </div>

            {/* Enlace virtual */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Enlace virtual
              </label>
              <input
                type="url"
                value={formData.enlaceVirtual}
                onChange={(e) => handleInputChange('enlaceVirtual', e.target.value)}
                placeholder="https://zoom.us/j/123456789"
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Enlace de registro */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Enlace de registro
              </label>
              <input
                type="url"
                value={formData.enlaceRegistro}
                onChange={(e) => handleInputChange('enlaceRegistro', e.target.value)}
                placeholder="https://registro.evento.com"
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Descripción corta */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Descripción corta <span className="text-text-primary">*</span>
              </label>
              <textarea
                value={formData.descripcionCorta}
                onChange={(e) => handleInputChange('descripcionCorta', e.target.value)}
                placeholder="Breve descripción del evento..."
                rows={3}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                  errors.descripcionCorta ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.descripcionCorta && (
                <p className="font-montserrat text-xs text-red-400">{errors.descripcionCorta}</p>
              )}
            </div>

            {/* Cuerpo del evento */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Cuerpo del evento <span className="text-text-primary">*</span>
              </label>
              <textarea
                value={formData.cuerpoEvento}
                onChange={(e) => handleInputChange('cuerpoEvento', e.target.value)}
                placeholder="Descripción completa del evento..."
                rows={8}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                  errors.cuerpoEvento ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.cuerpoEvento && (
                <p className="font-montserrat text-xs text-red-400">{errors.cuerpoEvento}</p>
              )}
            </div>
          </div>
        </div>

        {/* Imágenes */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <Upload className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Imágenes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Imagen portada */}
            <div className="space-y-4">
              <label className="block font-montserrat text-sm font-medium text-white">Imagen portada</label>
              
              <div className="flex items-center space-x-4">
                <label className={`cursor-pointer bg-background-secondary text-text px-6 py-3 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <Upload className="w-4 h-4" />
                  <span>Examinar...</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={(e) => handleImageUpload('imagenPortada', e)}
                    className="hidden"
                    disabled={showSuccessMessage}
                  />
                </label>
                
                <span className="font-montserrat text-sm text-text">
                  {formData.imagenPortada ? formData.imagenPortada.name : 'Ningún archivo seleccionado.'}
                </span>
              </div>
              
              {errors.imagenPortada && (
                <p className="font-montserrat text-xs text-red-400">{errors.imagenPortada}</p>
              )}
            </div>

            {/* Imagen portada thumbnail */}
            <div className="space-y-4">
              <label className="block font-montserrat text-sm font-medium text-white">Imagen portada thumbnail</label>
              
              <div className="flex items-center space-x-4">
                <label className={`cursor-pointer bg-background-secondary text-text px-6 py-3 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <Upload className="w-4 h-4" />
                  <span>Examinar...</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={(e) => handleImageUpload('imagenPortadaThumbnail', e)}
                    className="hidden"
                    disabled={showSuccessMessage}
                  />
                </label>
                
                <span className="font-montserrat text-sm text-text">
                  {formData.imagenPortadaThumbnail ? formData.imagenPortadaThumbnail.name : 'Ningún archivo seleccionado.'}
                </span>
              </div>
              
              {errors.imagenPortadaThumbnail && (
                <p className="font-montserrat text-xs text-red-400">{errors.imagenPortadaThumbnail}</p>
              )}
            </div>
          </div>
        </div>

        {/* Estado del evento */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Estado del evento</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Publicado */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="publicado"
                checked={formData.publicado}
                onChange={(e) => handleInputChange('publicado', e.target.checked)}
                className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary focus:ring-2"
                disabled={showSuccessMessage}
              />
              <label htmlFor="publicado" className="font-montserrat text-sm font-medium text-white">
                Publicado
              </label>
            </div>

            {/* Destacado */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="destacado"
                checked={formData.destacado}
                onChange={(e) => handleInputChange('destacado', e.target.checked)}
                className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary focus:ring-2"
                disabled={showSuccessMessage}
              />
              <label htmlFor="destacado" className="font-montserrat text-sm font-medium text-white">
                Destacado
              </label>
            </div>

            {/* Cancelado */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="cancelado"
                checked={formData.cancelado}
                onChange={(e) => handleInputChange('cancelado', e.target.checked)}
                className="w-4 h-4 text-red-500 bg-background border-gray-600 rounded focus:ring-red-500 focus:ring-2"
                disabled={showSuccessMessage}
              />
              <label htmlFor="cancelado" className="font-montserrat text-sm font-medium text-white">
                Cancelado
              </label>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <Calendar className="w-4 h-4" />
            <span>
              {isSubmitting 
                ? 'Creando evento...' 
                : 'Crear evento'
              }
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NuevoEvento;