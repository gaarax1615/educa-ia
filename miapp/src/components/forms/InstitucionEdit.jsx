import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, Users, FileText, Mail, Building2, Phone, MapPin, Globe, Upload, Check, CheckCircle, X, AlertTriangle } from 'lucide-react';

// Componente MapForm copiado de NuevaInstitucion
const MapForm = ({ onLocationUpdate, initialData }) => {
  const iframeRef = useRef(null);
  
  // Debe existir ./mapform.html en el MISMO folder del componente
  const mapHtmlUrl = new URL("./mapform.html", import.meta.url).href;

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === 'LOCATION_UPDATE') {
        onLocationUpdate(event.data.data);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onLocationUpdate]);

  // Enviar datos iniciales al mapa cuando esté listo
  useEffect(() => {
    if (initialData && iframeRef.current) {
      const tick = setInterval(() => {
        const win = iframeRef.current?.contentWindow;
        if (win && typeof win.updateLocation === "function") {
          clearInterval(tick);
          try { 
            win.updateLocation(initialData); 
          } catch (e) { 
            console.error(e); 
          }
        } else if (win) {
          // Fallback usando postMessage si la función no existe aún
          win.postMessage({
            type: 'UPDATE_LOCATION_DATA',
            data: initialData
          }, '*');
        }
      }, 150);
      return () => clearInterval(tick);
    }
  }, [initialData]);

  return (
    <div className="w-full" style={{ height: '800px' }}>
      <iframe
        ref={iframeRef}
        src={mapHtmlUrl}
        className="w-full h-full rounded-lg"
        title="Mapa de ubicación"
        sandbox="allow-scripts allow-same-origin allow-forms"
        scrolling="no"
      />
    </div>
  );
};

export const InstitucionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showDeleteMessage, setShowDeleteMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  // Datos simulados - vendrán del backend (AGREGADAS COORDENADAS)
  const institucionesData = {
    1: {
      id: 1,
      nombreCompleto: "Benemérita Universidad Autónoma de Puebla",
      nombreCorto: "BUAP",
      siglas: "BUAP",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center",
      email: "richard.torrealba@correo.buap.mx",
      telefono: "+52 222 123 4567",
      sitioWeb: "https://www.buap.mx",
      direccion: "4 Sur 104, Centro Histórico, 72000 Puebla, Pue., México",
      ubicacionLat: "19.0414", // Coordenadas de Puebla
      ubicacionLon: "-98.2063",
      estado: "Inactiva",
      activa: false,
      integrantes: 1,
      publicaciones: 0
    }
  };

  const institucionOriginal = institucionesData[id] || institucionesData[1];

  // Estado del formulario inicializado con los datos existentes (AGREGADOS CAMPOS DE UBICACIÓN)
  const [formData, setFormData] = useState({
    nombreCompleto: institucionOriginal.nombreCompleto,
    nombreCorto: institucionOriginal.nombreCorto,
    siglas: institucionOriginal.siglas,
    email: institucionOriginal.email,
    telefono: institucionOriginal.telefono,
    sitioWeb: institucionOriginal.sitioWeb,
    direccion: institucionOriginal.direccion,
    ubicacionLat: institucionOriginal.ubicacionLat || '',
    ubicacionLon: institucionOriginal.ubicacionLon || '',
    activa: institucionOriginal.activa,
    logo: null // Para nuevos uploads
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Callback para recibir datos del MapForm
  const handleLocationUpdate = (locationData) => {
    setFormData(prev => ({
      ...prev,
      ubicacionLat: locationData.latitude || '',
      ubicacionLon: locationData.longitude || '',
      direccion: locationData.address || prev.direccion
    }));
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validar tipo de archivo
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          logo: 'Formato no válido. Use JPG, PNG, GIF o WEBP'
        }));
        return;
      }
      
      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          logo: 'El archivo es muy grande. Máximo 5MB'
        }));
        return;
      }

      setFormData(prev => ({
        ...prev,
        logo: file
      }));
      
      setErrors(prev => ({
        ...prev,
        logo: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nombreCompleto.trim()) {
      newErrors.nombreCompleto = 'El nombre completo es obligatorio';
    }
    
    if (!formData.nombreCorto.trim()) {
      newErrors.nombreCorto = 'El nombre corto es obligatorio';
    }
    
    if (!formData.siglas.trim()) {
      newErrors.siglas = 'Las siglas son obligatorias';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ingrese un correo electrónico válido';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API
      console.log('Datos a enviar:', formData); // Para debugging
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mostrar mensaje de éxito con animación
      setShowSuccessMessage(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar de vuelta
      setTimeout(() => {
        navigate(`/dashboard/instituciones/${id}`);
      }, 2500);
      
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Funciones de navegación
  const handleBackToView = () => {
    navigate(`/dashboard/instituciones/${id}`);
  };

  const handleBackToList = () => {
    navigate('/dashboard/instituciones');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handleEliminarInstitucion = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    setShowDeleteConfirm(false);
    
    try {
      // Simular llamada a API para eliminar
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mostrar mensaje de eliminación exitosa
      setShowDeleteMessage(true);
      
      // Iniciar animación de la barra de progreso de eliminación
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar a la lista
      setTimeout(() => {
        navigate('/dashboard/instituciones');
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="space-y-8 relative">
      {/* Mensajes de éxito y eliminación - CÓDIGO EXISTENTE MANTENIDO */}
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
                  ¡Institución actualizada exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  Los cambios en <span className="font-semibold">{formData.nombreCorto}</span> han sido guardados.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo a la vista de la institución...
                </p>
              </div>
            </div>
            
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${progressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmación de eliminación - CÓDIGO EXISTENTE MANTENIDO */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-background-grisclaro rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 border border-red-500/50 max-w-md mx-4">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-red-500/20 rounded-full">
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-oswald text-xl font-bold text-white mb-2">
                  ¿Eliminar institución?
                </h3>
                <p className="font-montserrat text-text mb-4">
                  ¿Estás seguro de que deseas eliminar <span className="font-semibold text-white">{formData.nombreCorto}</span>? 
                  Esta acción no se puede deshacer.
                </p>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4">
                  <p className="font-montserrat text-sm text-red-300">
                    ⚠️ Se eliminarán permanentemente:
                  </p>
                  <ul className="font-montserrat text-xs text-red-200 mt-2 space-y-1">
                    <li>• Todos los datos de la institución</li>
                    <li>• {institucionOriginal.integrantes} integrante(s) asociado(s)</li>
                    <li>• {institucionOriginal.publicaciones} publicacion(es)</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={cancelDelete}
                className="flex-1 bg-background border border-gray-600 text-text px-4 py-3 rounded-lg font-montserrat font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <X className="w-4 h-4" />
                <span>Cancelar</span>
              </button>
              
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-4 h-4" />
                <span>{isDeleting ? 'Eliminando...' : 'Sí, eliminar'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header - CÓDIGO EXISTENTE MANTENIDO */}
      <div className="flex flex-col space-y-4">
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
            Instituciones
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToView}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={showSuccessMessage}
          >
            {institucionOriginal.nombreCorto}
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Editar</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-3xl font-bold text-white">Editar {institucionOriginal.nombreCorto}</h1>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button 
              onClick={handleBackToView}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={showSuccessMessage || showDeleteMessage || isDeleting}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cancelar</span>
            </button>
            
            <button 
              onClick={handleEliminarInstitucion}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              disabled={showSuccessMessage || showDeleteMessage || isDeleting}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Formulario de edición unificado */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-text-primary rounded-lg">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Información de la institución</h2>
          </div>

          <div className="space-y-8">
            {/* Sección Logo y campos básicos */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8 space-y-6 lg:space-y-0">
              {/* Logo */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 bg-background rounded-xl overflow-hidden border border-gray-600">
                  <img 
                    src={formData.logo ? URL.createObjectURL(formData.logo) : institucionOriginal.logo}
                    alt={`Logo de ${institucionOriginal.nombreCompleto}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'%3E%3C/path%3E%3Cpolyline points='9,22 9,12 15,12 15,22'%3E%3C/polyline%3E%3C/svg%3E";
                    }}
                  />
                </div>
                
                <label className={`cursor-pointer bg-background-secondary text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex items-center space-x-2 ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <Upload className="w-4 h-4" />
                  <span>Cambiar logo</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleLogoUpload}
                    className="hidden"
                    disabled={showSuccessMessage}
                  />
                </label>
                
                {errors.logo && (
                  <p className="font-montserrat text-xs text-red-400 text-center">{errors.logo}</p>
                )}
              </div>

              {/* Información básica */}
              <div className="flex-1 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                      Nombre de la Institución <span className="text-text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.nombreCompleto}
                      onChange={(e) => handleInputChange('nombreCompleto', e.target.value)}
                      className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                        errors.nombreCompleto ? 'border-red-500' : 'border-gray-600'
                      }`}
                      disabled={showSuccessMessage}
                    />
                    {errors.nombreCompleto && (
                      <p className="font-montserrat text-xs text-red-400">{errors.nombreCompleto}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                      Nombre corto <span className="text-text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.nombreCorto}
                      onChange={(e) => handleInputChange('nombreCorto', e.target.value)}
                      className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                        errors.nombreCorto ? 'border-red-500' : 'border-gray-600'
                      }`}
                      disabled={showSuccessMessage}
                    />
                    {errors.nombreCorto && (
                      <p className="font-montserrat text-xs text-red-400">{errors.nombreCorto}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                      Siglas <span className="text-text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.siglas}
                      onChange={(e) => handleInputChange('siglas', e.target.value)}
                      className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                        errors.siglas ? 'border-red-500' : 'border-gray-600'
                      }`}
                      disabled={showSuccessMessage}
                    />
                    {errors.siglas && (
                      <p className="font-montserrat text-xs text-red-400">{errors.siglas}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">Estado</label>
                    <label className={`flex items-center space-x-3 cursor-pointer group ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={formData.activa}
                          onChange={(e) => handleInputChange('activa', e.target.checked)}
                          className="sr-only"
                          disabled={showSuccessMessage}
                        />
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                          formData.activa 
                            ? 'bg-text-primary border-text-primary' 
                            : 'bg-background border-gray-600 group-hover:border-text-primary'
                        }`}>
                          {formData.activa && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                      <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                        Institución activa
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Separador visual sutil */}
            <div className="border-t border-gray-600"></div>

            {/* Información de contacto */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-text-primary" />
                <h3 className="font-oswald text-lg font-semibold text-white">Información de contacto</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Correo de contacto <span className="text-text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.email ? 'border-red-500' : 'border-gray-600'
                    }`}
                    disabled={showSuccessMessage}
                  />
                  {errors.email && (
                    <p className="font-montserrat text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Teléfono de contacto</label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => handleInputChange('telefono', e.target.value)}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                    disabled={showSuccessMessage}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Sitio web</label>
                  <input
                    type="url"
                    value={formData.sitioWeb}
                    onChange={(e) => handleInputChange('sitioWeb', e.target.value)}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                    disabled={showSuccessMessage}
                  />
                </div>
              </div>
            </div>

            {/* Separador visual sutil */}
            <div className="border-t border-gray-600"></div>

            {/* Ubicación */}
            <div className="space-y-1">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-text-primary" />
                <h3 className="font-oswald text-lg font-semibold text-white">Ubicación</h3>
              </div>

              <p className="font-montserrat text-xs text-text mb-2">
                Haz clic en el mapa para actualizar la ubicación o busca una nueva dirección.
              </p>

              {/* Mapa */}
              <MapForm 
                onLocationUpdate={handleLocationUpdate}
                initialData={{
                  latitude: formData.ubicacionLat,
                  longitude: formData.ubicacionLon,
                  address: formData.direccion
                }}
              />
            </div>
          </div>
        </div>

        {/* Botón de guardar */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Save className="w-4 h-4" />
            <span>{isSubmitting ? 'Guardando cambios...' : 'Guardar cambios'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default InstitucionEdit;