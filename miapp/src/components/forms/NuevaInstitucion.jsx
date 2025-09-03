import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { X, Upload, Building2, Mail, MapPin, Phone, Globe, Check, CheckCircle } from 'lucide-react';

// Componente MapForm que llama al HTML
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
    <div className="w-full" style={{ height: '1050px' }}>
      <iframe
        ref={iframeRef}
        src={mapHtmlUrl}
        className="w-full h-full border border-gray-600 rounded-lg"
        title="Mapa de ubicación"
        sandbox="allow-scripts allow-same-origin allow-forms"
        scrolling="no"
      />
    </div>
  );
};

export const NuevaInstitucion = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hook de navegación
  const navigate = useNavigate();

  // =================================================================
  // TODO: CONECTAR HOOK useApi
  // Importar: import useApi from './path/to/useApi';
  // Descomentar: const { createOrganizacion } = useApi();
  // =================================================================

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    setError,
    clearErrors
  } = useForm({
    defaultValues: {
      nombre: '',
      slug: '',
      descripcionCorta: '',
      descripcionLarga: '',
      correoContacto: '',
      telefonoContacto: '',
      ubicacion: '',
      ubicacionLat: '',
      ubicacionLon: '',
      sitioWeb: '',
      logo: null,
      activa: true,
      esPrincipal: false
    }
  });

  // Watch para obtener valores actuales
  const watchedValues = watch();
  const logoFile = watch('logo');

  // Callback para recibir datos del MapForm
  const handleLocationUpdate = (locationData) => {
    setValue('ubicacionLat', locationData.latitude || '');
    setValue('ubicacionLon', locationData.longitude || '');
    setValue('ubicacion', locationData.address || '');
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      // =================================================================
      // TODO: IMPLEMENTAR LLAMADA AL BACKEND
      // 
      // 1. Preparar FormData (solo campos con contenido):
      // const formData = new FormData();
      // 
      // // Campos obligatorios
      // formData.append('nombre', data.nombre.trim());
      // formData.append('correoContacto', data.correoContacto.trim());
      // 
      // // Campos opcionales - solo agregar si tienen contenido
      // if (data.slug && data.slug.trim()) formData.append('slug', data.slug.trim());
      // if (data.descripcionCorta && data.descripcionCorta.trim()) formData.append('descripcionCorta', data.descripcionCorta.trim());
      // if (data.descripcionLarga && data.descripcionLarga.trim()) formData.append('descripcionLarga', data.descripcionLarga.trim());
      // if (data.telefonoContacto && data.telefonoContacto.trim()) formData.append('telefonoContacto', data.telefonoContacto.trim());
      // if (data.ubicacion && data.ubicacion.trim()) formData.append('ubicacion', data.ubicacion.trim());
      // if (data.sitioWeb && data.sitioWeb.trim()) formData.append('sitioWeb', data.sitioWeb.trim());
      // 
      // // Coordenadas - solo si tienen valor válido
      // if (data.ubicacionLat && data.ubicacionLat !== '') formData.append('ubicacionLat', parseFloat(data.ubicacionLat));
      // if (data.ubicacionLon && data.ubicacionLon !== '') formData.append('ubicacionLon', parseFloat(data.ubicacionLon));
      // 
      // // Booleans - siempre enviar
      // formData.append('activa', data.activa);
      // formData.append('esPrincipal', data.esPrincipal);
      // 
      // // Archivo - solo si se seleccionó
      // if (data.logo && data.logo.length > 0) formData.append('logo', data.logo[0]);
      //
      // 2. Llamar al API:
      // const result = await createOrganizacion(formData);
      // console.log('Organización creada:', result);
      // =================================================================
      
      // SIMULACIÓN TEMPORAL - ELIMINAR ESTA LÍNEA
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mostrar mensaje de éxito
      setShowSuccessMessage(true);
      setTimeout(() => setProgressWidth(100), 100);
      
      // Navegar después del éxito
      setTimeout(() => {
        navigate('/dashboard/instituciones');
        setShowSuccessMessage(false);
      }, 2500);
      
    } catch (error) {
      console.error('Error al guardar:', error);
      
      // =================================================================
      // TODO: MANEJAR ERRORES DEL BACKEND
      // 
      // Ejemplo de manejo de errores por campo:
      // if (error.fieldErrors) {
      //   Object.keys(error.fieldErrors).forEach(field => {
      //     setError(field, {
      //       type: 'server',
      //       message: error.fieldErrors[field]
      //     });
      //   });
      // } else {
      //   setError('root', {
      //     type: 'server',
      //     message: error.message || 'Error al crear la organización'
      //   });
      // }
      // =================================================================
      
      // Error temporal por defecto
      setError('root', {
        type: 'server',
        message: 'Error al crear la organización. Intente nuevamente.'
      });
      
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/organizaciones');
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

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
                  ¡Organización creada exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  La organización <span className="font-semibold">{watchedValues.nombre}</span> ha sido agregada al sistema.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo a la lista de organizaciones...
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
            onClick={handleBreadcrumbHome}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={showSuccessMessage}
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleCancel}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={showSuccessMessage}
          >
            Organizaciones
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Nueva organización</span>
        </nav>

        {/* Título */}
        <h1 className="font-oswald text-3xl font-bold text-white">Añadir organización</h1>
      </div>

      {/* Error general */}
      {errors.root && (
        <div className="bg-red-500/10 border border-red-500 rounded-lg p-4">
          <p className="font-montserrat text-red-400 text-sm">{errors.root.message}</p>
        </div>
      )}

      {/* Formulario unificado */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-text-primary rounded-lg">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Información de la organización</h2>
          </div>

          <div className="space-y-8">
            {/* Sección: Información básica */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2">
                Información básica
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Nombre */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Nombre <span className="text-text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    {...register('nombre')}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.nombre ? 'border-red-500' : 'border-gray-600'
                    }`}
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  {errors.nombre && (
                    <p className="font-montserrat text-xs text-red-400">{errors.nombre.message}</p>
                  )}
                </div>

                {/* Slug */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Slug</label>
                  <input
                    type="text"
                    {...register('slug')}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.slug ? 'border-red-500' : 'border-gray-600'
                    }`}
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  {errors.slug && (
                    <p className="font-montserrat text-xs text-red-400">{errors.slug.message}</p>
                  )}
                  <p className="font-montserrat text-xs text-text">URL amigable para la organización</p>
                </div>

                {/* Descripción corta */}
                <div className="lg:col-span-2 space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Descripción corta</label>
                  <textarea
                    {...register('descripcionCorta')}
                    rows={3}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  {errors.descripcionCorta && (
                    <p className="font-montserrat text-xs text-red-400">{errors.descripcionCorta.message}</p>
                  )}
                </div>

                {/* Descripción larga */}
                <div className="lg:col-span-2 space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Descripción larga</label>
                  <textarea
                    {...register('descripcionLarga')}
                    rows={6}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                </div>

                {/* Logo */}
                <div className="lg:col-span-2 space-y-4">
                  <label className="block font-montserrat text-sm font-medium text-white">Logo</label>
                  
                  <div className="flex items-center space-x-4">
                    <label className={`cursor-pointer bg-background-secondary text-text px-6 py-3 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 ${showSuccessMessage || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      <Upload className="w-4 h-4" />
                      <span>Seleccionar archivo</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/gif,image/webp"
                        {...register('logo')}
                        className="hidden"
                        disabled={showSuccessMessage || isSubmitting}
                      />
                    </label>
                    
                    <span className="font-montserrat text-sm text-text">
                      {logoFile && logoFile.length > 0 ? logoFile[0].name : 'Ningún archivo seleccionado'}
                    </span>
                  </div>
                  
                  <p className="font-montserrat text-xs text-text">
                    Logotipo oficial (formatos: JPG, PNG, GIF, WEBP)
                  </p>

                  {/* Vista previa del logo */}
                  {logoFile && logoFile.length > 0 && (
                    <div className="mt-4">
                      <p className="font-montserrat text-sm font-medium text-white mb-2">Logo actual:</p>
                      <div className="w-32 h-32 bg-background rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden">
                        <img
                          src={URL.createObjectURL(logoFile[0])}
                          alt="Vista previa del logo"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Checkboxes */}
                  <div className="space-y-4">
                    {/* Checkbox Activa */}
                    <div className="flex items-center space-x-3">
                      <label className={`flex items-center space-x-3 cursor-pointer group ${showSuccessMessage || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <div className="relative">
                          <input
                            type="checkbox"
                            {...register('activa')}
                            className="sr-only"
                            disabled={showSuccessMessage || isSubmitting}
                          />
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                            watchedValues.activa 
                              ? 'bg-text-primary border-text-primary' 
                              : 'bg-background border-gray-600 group-hover:border-text-primary'
                          }`}>
                            {watchedValues.activa && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                        <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                          Activa
                        </span>
                      </label>
                    </div>

                    {/* Checkbox Es principal */}
                    <div className="flex items-center space-x-3">
                      <label className={`flex items-center space-x-3 cursor-pointer group ${showSuccessMessage || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <div className="relative">
                          <input
                            type="checkbox"
                            {...register('esPrincipal')}
                            className="sr-only"
                            disabled={showSuccessMessage || isSubmitting}
                          />
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                            watchedValues.esPrincipal 
                              ? 'bg-text-primary border-text-primary' 
                              : 'bg-background border-gray-600 group-hover:border-text-primary'
                          }`}>
                            {watchedValues.esPrincipal && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                        <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                          Es principal
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sección: Información de contacto */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Información de contacto
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Correo de contacto */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Correo contacto <span className="text-text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    {...register('correoContacto')}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.correoContacto ? 'border-red-500' : 'border-gray-600'
                    }`}
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  {errors.correoContacto && (
                    <p className="font-montserrat text-xs text-red-400">{errors.correoContacto.message}</p>
                  )}
                </div>

                {/* Teléfono de contacto */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Teléfono contacto</label>
                  <input
                    type="tel"
                    {...register('telefonoContacto')}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                </div>

                {/* Sitio web */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Sitio web</label>
                  <input
                    type="url"
                    {...register('sitioWeb')}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.sitioWeb ? 'border-red-500' : 'border-gray-600'
                    }`}
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  {errors.sitioWeb && (
                    <p className="font-montserrat text-xs text-red-400">{errors.sitioWeb.message}</p>
                  )}
                </div>

                {/* Ubicación (solo lectura, se actualiza desde el mapa) */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Ubicación</label>
                  <input
                    type="text"
                    {...register('ubicacion')}
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 opacity-75"
                    disabled={true}
                  />
                  <p className="font-montserrat text-xs text-text">Se actualiza automáticamente desde el mapa</p>
                </div>
              </div>
            </div>

            {/* Sección: Ubicación geográfica */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Ubicación geográfica
              </h3>

              {/* Mostrar información actual de ubicación */}
              {(watchedValues.ubicacionLat && watchedValues.ubicacionLon) && (
                <div className="p-4 bg-background border border-gray-600 rounded-lg">
                  <p className="font-montserrat text-sm text-white mb-2">
                    <strong>Ubicación seleccionada:</strong>
                  </p>
                  <p className="font-montserrat text-xs text-gray-300">
                    Latitud: {watchedValues.ubicacionLat}, Longitud: {watchedValues.ubicacionLon}
                  </p>
                  {watchedValues.ubicacion && (
                    <p className="font-montserrat text-xs text-gray-300 mt-1">
                      Dirección: {watchedValues.ubicacion}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block font-montserrat text-sm font-medium text-white mb-3">
                  Seleccionar ubicación en el mapa
                </label>
                <p className="font-montserrat text-xs text-text mb-4">
                  Haz clic en el mapa para establecer la ubicación de la organización. También puedes buscar una dirección específica.
                </p>
              </div>

              {/* Componente del mapa sin contenedores extra */}
              <MapForm 
                onLocationUpdate={handleLocationUpdate}
                initialData={{
                  latitude: watchedValues.ubicacionLat,
                  longitude: watchedValues.ubicacionLon,
                  address: watchedValues.ubicacion
                }}
              />
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            disabled={showSuccessMessage || isSubmitting}
            className="bg-background border border-gray-600 text-text px-6 py-3 rounded-lg font-montserrat font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-4 h-4" />
            <span>Cancelar</span>
          </button>
          
          <button
            type="submit"
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Building2 className="w-4 h-4" />
            <span>{isSubmitting ? 'Creando organización...' : 'Crear organización'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevaInstitucion;