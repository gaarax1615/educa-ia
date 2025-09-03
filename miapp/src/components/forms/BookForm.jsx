import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import BasicFormFields from './BasicFormFields';


const BookForm = ({
  showSuccess,
  isSubmitting,
  setIsSubmitting,
  showSuccessMessage
}) => {
  const navigate = useNavigate();
  // TODO: Descomentar cuando el hook esté disponible
  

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
      archivoPdf: null,
      urlLibro: '',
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
  const watchedPdf = watch('archivoPdf');

  const onSubmit = async (data) => {
    console.log('Iniciando creación de libro...');
    setIsSubmitting(true);

    try {
      // Preparar FormData solo con campos que tienen contenido
      const formData = new FormData();

      // Campos obligatorios - siempre enviar
      formData.append('titulo', data.titulo.trim());
      formData.append('autor', data.autor.trim());
      formData.append('institucion', data.institucion.trim());
      formData.append('descripcionCorta', data.descripcionCorta.trim());

      // Campos opcionales - solo si tienen contenido
      if (data.urlLibro && data.urlLibro.trim()) {
        formData.append('urlLibro', data.urlLibro.trim());
      }

      if (data.fechaPublicacion && data.fechaPublicacion.trim()) {
        formData.append('fechaPublicacion', data.fechaPublicacion.trim());
      }

      if (data.horaPublicacion && data.horaPublicacion.trim()) {
        formData.append('horaPublicacion', data.horaPublicacion.trim());
      }

      // Archivos - solo si se seleccionaron
      if (data.archivoPdf && data.archivoPdf.length > 0) {
        formData.append('archivoPdf', data.archivoPdf[0]);
      }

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
      const result = await createBook(formData);
      console.log('Libro creado exitosamente:', result);
      showSuccess();
      */

      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newId = Math.floor(Math.random() * 1000) + 10;
      console.log('Libro creado con ID:', newId);
      showSuccess();

    } catch (error) {
      console.error('Error al crear libro:', error);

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
    console.log('Guardando y agregando otro libro...');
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

        {/* CAMPO ESPECÍFICO DEL LIBRO */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Archivo del libro</h2>
          </div>
          
          <div className="space-y-6">
            <p className="font-montserrat text-sm text-text">
              Puede subir un archivo PDF o proporcionar una URL donde esté alojado el contenido.
            </p>
            
            {/* Subir archivo PDF */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Subir archivo PDF
              </label>
              <input
                {...register('archivoPdf')}
                type="file"
                accept=".pdf"
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-text-primary file:text-white hover:file:bg-red-700"
                disabled={showSuccessMessage || isSubmitting}
              />
              {watchedPdf && watchedPdf.length > 0 && (
                <p className="font-montserrat text-xs text-green-400">
                  Archivo seleccionado: {watchedPdf[0].name}
                </p>
              )}
            </div>

            <div className="text-center font-montserrat text-sm text-text">
              O
            </div>

            {/* URL del libro */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                URL del libro
              </label>
              <input
                {...register('urlLibro')}
                type="url"
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300"
                disabled={showSuccessMessage || isSubmitting}
              />
            </div>

            {errors.archivoPdf && (
              <p className="font-montserrat text-xs text-red-400">{errors.archivoPdf.message}</p>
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
              {isSubmitting && !showSuccessMessage ? 'Guardando...' : 'Guardar y añadir otro'}
            </span>
          </button>

          <button
            type="submit"
            disabled={isSubmitting || showSuccessMessage}
            className="bg-text-primary hover:bg-background-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 justify-center"
          >
            <span>
              {isSubmitting && !showSuccessMessage ? 'Creando libro...' : 'Crear libro'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;