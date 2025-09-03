import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import BasicFormFields from './BasicFormFields';
// TODO: Importar hook personalizado cuando esté disponible
// import useApi from './path/to/useApi';

const NewsForm = ({
  showSuccess,
  isSubmitting,
  setIsSubmitting,
  showSuccessMessage
}) => {
  const navigate = useNavigate();
  // TODO: Descomentar cuando el hook esté disponible
  // const { createNews } = useApi();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setError
  } = useForm({
    defaultValues: {
      titulo: '',
      autor: '',
      institucion: '',
      descripcionCorta: '',
      esNoticiasInterna: true,
      textoNoticiasInternas: '',
      urlExterna: '',
      imagenPortada: null,
      thumbnail: null,
      publicado: false,
      destacado: false,
      fechaPublicacion: new Date().toISOString().split('T')[0],
      horaPublicacion: ''
    }
  });

  // Watch para obtener valores actuales
  const watchedValues = watch();
  const isInterna = watch('esNoticiasInterna');

  const onSubmit = async (data) => {
    console.log('Iniciando creación de noticia...');
    setIsSubmitting(true);

    try {
      // Preparar FormData solo con campos que tienen contenido
      const formData = new FormData();

      // Campos obligatorios - siempre enviar
      formData.append('titulo', data.titulo.trim());
      formData.append('autor', data.autor.trim());
      formData.append('institucion', data.institucion.trim());
      formData.append('descripcionCorta', data.descripcionCorta.trim());
      
      // Boolean - siempre enviar
      formData.append('esNoticiasInterna', data.esNoticiasInterna);

      // Campos condicionales según tipo de noticia
      if (data.esNoticiasInterna && data.textoNoticiasInternas && data.textoNoticiasInternas.trim()) {
        formData.append('textoNoticiasInternas', data.textoNoticiasInternas.trim());
      }

      if (!data.esNoticiasInterna && data.urlExterna && data.urlExterna.trim()) {
        formData.append('urlExterna', data.urlExterna.trim());
      }

      // Campos opcionales - solo si tienen contenido
      if (data.fechaPublicacion && data.fechaPublicacion.trim()) {
        formData.append('fechaPublicacion', data.fechaPublicacion.trim());
      }

      if (data.horaPublicacion && data.horaPublicacion.trim()) {
        formData.append('horaPublicacion', data.horaPublicacion.trim());
      }

      // Archivos - solo si se seleccionaron
      if (data.imagenPortada && data.imagenPortada.length > 0) {
        formData.append('imagenPortada', data.imagenPortada[0]);
      }

      if (data.thumbnail && data.thumbnail.length > 0) {
        formData.append('thumbnail', data.thumbnail[0]);
      }

      // Booleans - siempre enviar
      formData.append('publicado', data.publicado);
      formData.append('destacado', data.destacado);

      // TODO: Reemplazar con llamada real al API
      /*
      const result = await createNews(formData);
      console.log('Noticia creada exitosamente:', result);
      showSuccess();
      */

      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newId = Math.floor(Math.random() * 1000) + 10;
      console.log('Noticia creada con ID:', newId);
      showSuccess();

    } catch (error) {
      console.error('Error al crear noticia:', error);

      // Manejo de errores del servidor
      if (error.fieldErrors) {
        // Errores específicos por campo
        Object.keys(error.fieldErrors).forEach(field => {
          setError(field, {
            type: 'server',
            message: error.fieldErrors[field]
          });
        });
      } else {
        // Error general
        setError('root', {
          type: 'server',
          message: error.message || 'Error al procesar la solicitud'
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndAddAnother = async () => {
    console.log('Guardando y agregando otra noticia...');
    handleSubmit(onSubmit)();
  };

  const handleSaveAndContinue = () => {
    console.log('Guardar y continuar editando...');
    alert('Función "Guardar y continuar editando" en desarrollo');
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* CAMPOS BÁSICOS REUTILIZABLES */}
        <BasicFormFields
          register={register}
          errors={errors}
          watchedValues={watchedValues}
          showSuccessMessage={showSuccessMessage}
          isSubmitting={isSubmitting}
        />

        {/* CAMPOS ESPECÍFICOS DE NOTICIAS */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <Newspaper className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Configuración de noticias</h2>
          </div>
          
          <div className="space-y-6">
            {/* Toggle para tipo de noticia */}
            <div className="space-y-4">
              <label className="block font-montserrat text-sm font-medium text-white">
                Tipo de noticia
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    {...register('esNoticiasInterna')}
                    type="radio"
                    value={true}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Noticia interna</span>
                </label>
                
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    {...register('esNoticiasInterna')}
                    type="radio"
                    value={false}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Noticia externa</span>
                </label>
              </div>
            </div>

            {/* Contenido para noticia interna */}
            {isInterna && (
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  Contenido de la noticia <span className="text-text-primary">*</span>
                </label>
                <textarea
                  {...register('textoNoticiasInternas')}
                  rows={8}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                    errors.textoNoticiasInternas ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.textoNoticiasInternas && (
                  <p className="font-montserrat text-xs text-red-400">{errors.textoNoticiasInternas.message}</p>
                )}
              </div>
            )}

            {/* URL para noticia externa */}
            {!isInterna && (
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">
                  URL externa <span className="text-text-primary">*</span>
                </label>
                <input
                  {...register('urlExterna')}
                  type="url"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                    errors.urlExterna ? 'border-red-500' : 'border-gray-600'
                  }`}
                  disabled={showSuccessMessage || isSubmitting}
                />
                {errors.urlExterna && (
                  <p className="font-montserrat text-xs text-red-400">{errors.urlExterna.message}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOSTRAR ERROR GENERAL SI EXISTE */}
        {errors.root && (
          <div className="bg-red-500/20 border border-red-500 rounded-lg p-4">
            <p className="font-montserrat text-red-400 text-sm">{errors.root.message}</p>
          </div>
        )}

        {/* BOTONES DE ACCIÓN */}
        <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
          <button
            type="button"
            onClick={handleSaveAndContinue}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <span>Guardar y continuar editando</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAndAddAnother}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-background-secondary hover:bg-background-grisclaro text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <span>
              {isSubmitting && !showSuccessMessage ? 'Guardando...' : 'Guardar y añadir otra'}
            </span>
          </button>

          <button
            type="submit"
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <span>
              {isSubmitting && !showSuccessMessage ? 'Creando noticia...' : 'Crear noticia'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewsForm;