import React, { useState } from 'react';
import { X, Upload, Settings, Mail, MapPin, Phone, Globe, Check, CheckCircle, Eye, FileText } from 'lucide-react';
import CustomForm  from './CustomForm';
export const ConfGen = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [formData, setFormData] = useState({
    nombreSitio: '',
    logoSitio: null,
    faviconSitio: null,
    quiEn: '',
    porQue: '',
    acercaDe: '',
    vision: '',
    mision: '',
    valores: '',
    nuestraHistoria: '',
    nuestraHistoriaImagen1: null,
    nuestraHistoriaImagen2: null,
    nuestraHistoriaImagen3: null,
    nuestraHistoriaImagen4: null,
    nuestraHistoriaImagen5: null,
    correoContacto: '',
    politicaPrivacidad: '',
    terminosCondiciones: '',
    esUnaMd: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleFileUpload = (field, event) => {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          [field]: 'Formato no válido. Use JPG, PNG, GIF o WEBP'
        }));
        return;
      }
      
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
    
    if (!formData.nombreSitio.trim()) {
      newErrors.nombreSitio = 'El nombre del sitio es obligatorio';
    }
    
    if (formData.correoContacto && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correoContacto)) {
      newErrors.correoContacto = 'Ingrese un correo electrónico válido';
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
      
      setShowSuccessMessage(true);
      setTimeout(() => setProgressWidth(100), 100);
      
      setTimeout(() => {
        console.log('Configuración guardada exitosamente');
        setShowSuccessMessage(false);
      }, 2500);
      
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    console.log('Navegando a /dashboard/configuracion');
  };

  const handleBreadcrumbHome = () => {
    console.log('Navegando a /dashboard');
  };

  const handleBreadcrumbConfig = () => {
    console.log('Navegando a /dashboard/configuracion');
  };

  const FileUploadField = ({ field, label, currentFile, accept = "image/*" }) => (
    <div className="space-y-2">
      <label className="block font-montserrat text-sm font-medium text-white">{label}</label>
      
      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
        <label className={`cursor-pointer bg-background-secondary text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <Upload className="w-4 h-4" />
          <span>Examinar...</span>
          <input
            type="file"
            accept={accept}
            onChange={(e) => handleFileUpload(field, e)}
            className="hidden"
            disabled={showSuccessMessage}
          />
        </label>
        
        <span className="font-montserrat text-sm text-text">
          {currentFile ? currentFile.name : 'Ningún archivo seleccionado'}
        </span>
      </div>
      
      {errors[field] && (
        <p className="font-montserrat text-xs text-red-400">{errors[field]}</p>
      )}

      {currentFile && (
        <div className="mt-2">
          <div className="w-20 h-20 bg-background rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden">
            <img
              src={URL.createObjectURL(currentFile)}
              alt="Vista previa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6 sm:space-y-8 relative px-4 sm:px-0">
      {/* Mensaje de éxito animado */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300 p-4">
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-6 sm:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 max-w-md w-full">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-lg sm:text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡Configuración guardada!
                </h3>
                <p className="font-montserrat text-white/90 text-sm sm:text-base animate-in slide-in-from-right-4 duration-500 delay-200">
                  La configuración general ha sido actualizada exitosamente.
                </p>
                <p className="font-montserrat text-white/80 text-xs sm:text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Regresando al panel...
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

      {showSuccessMessage && (
        <div className="fixed inset-0 bg-transparent z-40"></div>
      )}

      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto">
          <button 
            onClick={handleBreadcrumbHome}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
            disabled={showSuccessMessage}
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBreadcrumbConfig}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
            disabled={showSuccessMessage}
          >
            Configuración general
          </button>
          <span className="text-text">/</span>
          <span className="text-white whitespace-nowrap">Añadir configuración general</span>
        </nav>

        {/* Título */}
        <h1 className="font-oswald text-2xl sm:text-3xl font-bold text-white">Añadir configuración general</h1>
      </div>
      
      {/* Formulario */}
      <div className="space-y-6 sm:space-y-8">
        {/* Configuración básica del sitio */}
        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-text-primary rounded-lg">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Configuración básica del sitio</h2>
          </div>

          <div className="space-y-6">
            {/* Nombre sitio */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Nombre sitio <span className="text-text-primary">*</span>
              </label>
              <input
                type="text"
                value={formData.nombreSitio}
                onChange={(e) => handleInputChange('nombreSitio', e.target.value)}
               
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.nombreSitio ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.nombreSitio && (
                <p className="font-montserrat text-xs text-red-400">{errors.nombreSitio}</p>
              )}
            </div>

            {/* Logo sitio */}
            <FileUploadField
              field="logoSitio"
              label="Logo sitio"
              currentFile={formData.logoSitio}
            />

            {/* Favicon sitio */}
            <FileUploadField
              field="faviconSitio"
              label="Favicon sitio"
              currentFile={formData.faviconSitio}
            />
          </div>
        </div>
        <CustomForm />
        {/* Contenido institucional */}
        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-text-primary rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Contenido institucional</h2>
          </div>

          <div className="space-y-6">
            {/* Quién es */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Quién es</label>
              <textarea
                value={formData.quiEn}
                onChange={(e) => handleInputChange('quiEn', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Por qué */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Por qué</label>
              <textarea
                value={formData.porQue}
                onChange={(e) => handleInputChange('porQue', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Acerca de */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Acerca de</label>
              <textarea
                value={formData.acercaDe}
                onChange={(e) => handleInputChange('acercaDe', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Visión */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Visión</label>
              <textarea
                value={formData.vision}
                onChange={(e) => handleInputChange('vision', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Misión */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Misión</label>
              <textarea
                value={formData.mision}
                onChange={(e) => handleInputChange('mision', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Valores */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Valores</label>
              <textarea
                value={formData.valores}
                onChange={(e) => handleInputChange('valores', e.target.value)}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>
          </div>
        </div>

        {/* Historia y recursos */}
        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-text-primary rounded-lg">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Historia y recursos</h2>
          </div>

          <div className="space-y-6">
            {/* Nuestra historia */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Nuestra historia</label>
              <textarea
                value={formData.nuestraHistoria}
                onChange={(e) => handleInputChange('nuestraHistoria', e.target.value)}
                rows={6}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Imágenes de historia */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <FileUploadField
                field="nuestraHistoriaImagen1"
                label="Nuestra historia imagen 1"
                currentFile={formData.nuestraHistoriaImagen1}
              />
              
              <FileUploadField
                field="nuestraHistoriaImagen2"
                label="Nuestra historia imagen 2"
                currentFile={formData.nuestraHistoriaImagen2}
              />
              
              <FileUploadField
                field="nuestraHistoriaImagen3"
                label="Nuestra historia imagen 3"
                currentFile={formData.nuestraHistoriaImagen3}
              />
              
              <FileUploadField
                field="nuestraHistoriaImagen4"
                label="Nuestra historia imagen 4"
                currentFile={formData.nuestraHistoriaImagen4}
              />
              
              <FileUploadField
                field="nuestraHistoriaImagen5"
                label="Nuestra historia imagen 5"
                currentFile={formData.nuestraHistoriaImagen5}
              />
            </div>
          </div>
        </div>

        {/* Contacto y políticas */}
        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-text-primary rounded-lg">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Contacto y políticas</h2>
          </div>

          <div className="space-y-6">
            {/* Correo contacto */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Correo contacto</label>
              <input
                type="email"
                value={formData.correoContacto}
                onChange={(e) => handleInputChange('correoContacto', e.target.value)}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.correoContacto ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage}
              />
              {errors.correoContacto && (
                <p className="font-montserrat text-xs text-red-400">{errors.correoContacto}</p>
              )}
            </div>

            {/* Política privacidad */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Política privacidad</label>
              <textarea
                value={formData.politicaPrivacidad}
                onChange={(e) => handleInputChange('politicaPrivacidad', e.target.value)}
                rows={6}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Términos y condiciones */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">Términos y condiciones</label>
              <textarea
                value={formData.terminosCondiciones}
                onChange={(e) => handleInputChange('terminosCondiciones', e.target.value)}
                rows={6}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage}
              />
            </div>

            {/* Checkbox Es una md */}
            <div className="flex items-center space-x-3 pt-4">
              <label className={`flex items-center space-x-3 cursor-pointer group ${showSuccessMessage ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={formData.esUnaMd}
                    onChange={(e) => handleInputChange('esUnaMd', e.target.checked)}
                    className="sr-only"
                    disabled={showSuccessMessage}
                  />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                    formData.esUnaMd 
                      ? 'bg-text-primary border-text-primary' 
                      : 'bg-background border-gray-600 group-hover:border-text-primary'
                  }`}>
                    {formData.esUnaMd && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
                <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                  Es una md
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            disabled={showSuccessMessage || isSubmitting}
            className="bg-background border border-gray-600 text-text px-6 py-3 rounded-lg font-montserrat font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed order-2 sm:order-1"
          >
            <X className="w-4 h-4" />
            <span>Cancelar</span>
          </button>
          
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 order-1 sm:order-2"
          >
            <Settings className="w-4 h-4" />
            <span>{isSubmitting ? 'Guardando...' : 'Guardar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfGen;