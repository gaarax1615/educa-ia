import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { FileText } from 'lucide-react';
import BasicFormFields from './BasicFormFields';

const BlogForm = ({
  showSuccess,
  isSubmitting,
  setIsSubmitting,
  showSuccessMessage
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Obtener la ruta de redirección desde el estado o sessionStorage
  const getRedirectPath = () => {
    // Primero intentar desde el state
    const stateRedirect = location.state?.redirectAfterSuccess;
    if (stateRedirect) return stateRedirect;
    
    // Luego desde sessionStorage
    const sessionRedirect = sessionStorage.getItem('redirectAfterSuccess');
    if (sessionRedirect) return sessionRedirect;
    
    // Fallback por defecto
    return '/dashboard/materiales';
  };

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
      textoEnriquecido: '',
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

  const onSubmit = async (data) => {
    console.log('Iniciando creación de blog...');
    setIsSubmitting(true);

    try {
      // Preparar FormData solo con campos que tienen contenido
      const formData = new FormData();

      // Campos obligatorios - siempre enviar
      formData.append('titulo', data.titulo.trim());
      formData.append('autor', data.autor.trim());
      formData.append('institucion', data.institucion.trim());
      formData.append('descripcionCorta', data.descripcionCorta.trim());
      formData.append('textoEnriquecido', data.textoEnriquecido.trim());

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

      formData.append('publicado', data.publicado);
      formData.append('destacado', data.destacado);

      
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newId = Math.floor(Math.random() * 1000) + 10;
      console.log('Blog creado con ID:', newId);
      showSuccess();

      // REDIRECCIÓN CORREGIDA - Usar la ruta dinámica
      const redirectPath = getRedirectPath();
      console.log('Redirigiendo a:', redirectPath);
      
      setTimeout(() => {
        // Limpiar sessionStorage después de usar
        sessionStorage.removeItem('redirectAfterSuccess');
        sessionStorage.removeItem('tipoMaterialSeleccionado');
        
        navigate(redirectPath);
      }, 2000); // Espera 2 segundos para mostrar el mensaje de éxito

    } catch (error) {
      console.error('Error al crear blog:', error);

      if (error.fieldErrors) {
        Object.keys(error.fieldErrors).forEach(field => {
          setError(field, {
            type: 'server',
            message: error.fieldErrors[field]
          });
        });
      } else {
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
    console.log('Guardando y agregando otro blog...');
    setIsSubmitting(true);

    try {
      // Aquí iría la lógica de guardado
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newId = Math.floor(Math.random() * 1000) + 10;
      console.log('Blog guardado con ID:', newId);
      
      // Mostrar mensaje de éxito
      showSuccess();
      
      // Para "Guardar y añadir otro", volver al selector de materiales
      setTimeout(() => {
        // Limpiar sessionStorage
        sessionStorage.removeItem('redirectAfterSuccess');
        sessionStorage.removeItem('tipoMaterialSeleccionado');
        
        navigate('/dashboard/materiales/nuevo'); // Volver al selector para crear otro
      }, 2000);

    } catch (error) {
      console.error('Error al guardar blog:', error);
      // Manejo de errores...
    } finally {
      setIsSubmitting(false);
    }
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

        {/* CAMPO ESPECÍFICO DEL BLOG */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Contenido del blog</h2>
          </div>
          
          <div className="space-y-2">
            <label className="block font-montserrat text-sm font-medium text-white">
              Contenido <span className="text-text-primary">*</span>
            </label>
            <textarea
              {...register('textoEnriquecido')}
              rows={12}
              className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${
                errors.textoEnriquecido ? 'border-red-500' : 'border-gray-600'
              }`}
              disabled={showSuccessMessage || isSubmitting}
            />
            {errors.textoEnriquecido && (
              <p className="font-montserrat text-xs text-red-400">{errors.textoEnriquecido.message}</p>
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
            <FileText className="w-4 h-4" />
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
              {isSubmitting && !showSuccessMessage ? 'Creando blog...' : 'Crear blog'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;