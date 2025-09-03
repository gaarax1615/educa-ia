import React from 'react';
import { User, Building, FileText, Upload, Eye, EyeOff, Calendar, Clock } from 'lucide-react';

const BasicFormFields = ({ 
  register,
  errors = {},
  watchedValues = {},
  showSuccessMessage = false, 
  isSubmitting = false 
}) => {
  
  return (
    <div className="space-y-8">
      {/* Formulario unificado */}
      <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 bg-background-secondary rounded-lg">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <h2 className="font-oswald text-xl font-bold text-white">Información del contenido</h2>
        </div>
        
        <div className="space-y-8">
          {/* Sección: Información básica */}
          <div className="space-y-6">
            <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2">
              Información básica
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Título */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Título <span className="text-text-primary">*</span>
                </label>
                <input
                  {...register('titulo')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.titulo ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.titulo && (
                  <p className="font-montserrat text-xs text-red-400">{errors.titulo.message}</p>
                )}
              </div>

              {/* Autor */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Autor <span className="text-text-primary">*</span>
                </label>
                <input
                  {...register('autor')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.autor ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.autor && (
                  <p className="font-montserrat text-xs text-red-400">{errors.autor.message}</p>
                )}
              </div>

              {/* Institución */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Institución <span className="text-text-primary">*</span>
                </label>
                <input
                  {...register('institucion')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.institucion ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.institucion && (
                  <p className="font-montserrat text-xs text-red-400">{errors.institucion.message}</p>
                )}
              </div>

              {/* Descripción corta */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Descripción corta <span className="text-text-primary">*</span>
                </label>
                <textarea
                  {...register('descripcionCorta')}
                  rows={3}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                    errors.descripcionCorta ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.descripcionCorta && (
                  <p className="font-montserrat text-xs text-red-400">{errors.descripcionCorta.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Sección: Imágenes */}
          <div className="space-y-6">
            <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Imágenes
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Imagen de portada */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Imagen de portada
                </label>
                <input
                  {...register('imagenPortada')}
                  type="file"
                  accept="image/*"
                  className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-text-primary file:text-white hover:file:bg-red-700"
                  disabled={showSuccessMessage || isSubmitting}
                />
                {/* Vista previa - TODO: Implementar con watchedValues si es necesario */}
              </div>

              {/* Thumbnail */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Thumbnail (miniatura)
                </label>
                <input
                  {...register('thumbnail')}
                  type="file"
                  accept="image/*"
                  className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-text-primary file:text-white hover:file:bg-red-700"
                  disabled={showSuccessMessage || isSubmitting}
                />
                {/* Vista previa - TODO: Implementar con watchedValues si es necesario */}
              </div>
            </div>
          </div>

          {/* Sección: Configuración de publicación */}
          <div className="space-y-6">
            <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Configuración de publicación
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-lg">
              {/* Fecha de publicación */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Fecha de publicación
                </label>
                <div className="relative">
                  <input
                    {...register('fechaPublicacion')}
                    type="date"
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 [&::-webkit-calendar-picker-indicator]:opacity-0"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-primary pointer-events-none" />
                </div>
              </div>

              {/* Hora de publicación */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Hora de publicación
                </label>
                <div className="relative">
                  <input
                    {...register('horaPublicacion')}
                    type="time"
                    className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 [&::-webkit-calendar-picker-indicator]:opacity-0"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-primary pointer-events-none" />
                </div>
              </div>

              {/* Estado de publicación */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Estado
                </label>
                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      {...register('publicado')}
                      type="checkbox"
                      className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary"
                      disabled={showSuccessMessage || isSubmitting}
                    />
                    <span className="font-montserrat text-sm text-white">Publicado</span>
                  </label>
                  
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      {...register('destacado')}
                      type="checkbox"
                      className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary"
                      disabled={showSuccessMessage || isSubmitting}
                    />
                    <span className="font-montserrat text-sm text-white">Destacado</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        /* Estilos para cambiar el color de los iconos de fecha y hora a rojo */
        .date-input::-webkit-calendar-picker-indicator,
        .time-input::-webkit-calendar-picker-indicator {
          filter: invert(20%) sepia(100%) saturate(7500%) hue-rotate(0deg) brightness(95%) contrast(105%);
          cursor: pointer;
        }
        
        /* Para Firefox */
        .date-input,
        .time-input {
          color-scheme: dark;
        }
        
        /* Hover state para los iconos */
        .date-input::-webkit-calendar-picker-indicator:hover,
        .time-input::-webkit-calendar-picker-indicator:hover {
          filter: invert(15%) sepia(100%) saturate(7500%) hue-rotate(0deg) brightness(85%) contrast(105%);
        }
      `}</style>
    </div>
  );
};

export default BasicFormFields;