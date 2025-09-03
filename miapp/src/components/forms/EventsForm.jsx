import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import BasicFormFields from './BasicFormFields';


const EventsForm = ({
  showSuccess,
  isSubmitting,
  setIsSubmitting,
  showSuccessMessage
}) => {
  const navigate = useNavigate();
  // TODO: Descomentar cuando el hook esté disponible


  const tiposEventos = [
    'Conferencia',
    'Taller',
    'Webinar',
    'Mesa redonda',
    'Presentación',
    'Entrevista',
    'Seminario',
    'Curso'
  ];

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
      lugar: '',
      tipoEvento: '',
      esGratuito: true,
      instructores: '',
      requisitos: '',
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
    console.log('Iniciando creación de evento...');
    setIsSubmitting(true);

    try {
      // Preparar FormData solo con campos que tienen contenido
      const formData = new FormData();

      // Campos obligatorios - siempre enviar
      formData.append('titulo', data.titulo.trim());
      formData.append('autor', data.autor.trim());
      formData.append('institucion', data.institucion.trim());
      formData.append('descripcionCorta', data.descripcionCorta.trim());
      formData.append('lugar', data.lugar.trim());
      formData.append('tipoEvento', data.tipoEvento.trim());
      formData.append('instructores', data.instructores.trim());

      // Campos opcionales - solo si tienen contenido
      if (data.requisitos && data.requisitos.trim()) {
        formData.append('requisitos', data.requisitos.trim());
      }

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
      formData.append('esGratuito', data.esGratuito);
      formData.append('publicado', data.publicado);
      formData.append('destacado', data.destacado);

      // TODO: Reemplazar con llamada real al API
      /*
      const result = await createEvent(formData);
      console.log('Evento creado exitosamente:', result);
      showSuccess();
      */

      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newId = Math.floor(Math.random() * 1000) + 10;
      console.log('Evento creado con ID:', newId);
      showSuccess();

    } catch (error) {
      console.error('Error al crear evento:', error);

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
    console.log('Guardando y agregando otro evento...');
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

        {/* CAMPOS ESPECÍFICOS DEL EVENTO */}
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-background-secondary rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Detalles del evento</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lugar */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Lugar <span className="text-text-primary">*</span>
              </label>
              <input
                {...register('lugar')}
                type="text"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.lugar ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.lugar && (
                <p className="font-montserrat text-xs text-red-400">{errors.lugar.message}</p>
              )}
            </div>

            {/* Tipo de evento */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Tipo de evento <span className="text-text-primary">*</span>
              </label>
              <select
                {...register('tipoEvento')}
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.tipoEvento ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              >
                <option value="">Seleccionar tipo</option>
                {tiposEventos.map((tipo, index) => (
                  <option key={index} value={tipo}>{tipo}</option>
                ))}
              </select>
              {errors.tipoEvento && (
                <p className="font-montserrat text-xs text-red-400">{errors.tipoEvento.message}</p>
              )}
            </div>

            {/* Es gratuito */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Costo
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    {...register('esGratuito')}
                    type="radio"
                    value={true}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Gratuito</span>
                </label>
                
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    {...register('esGratuito')}
                    type="radio"
                    value={false}
                    className="w-4 h-4 text-text-primary bg-background border-gray-600"
                    disabled={showSuccessMessage || isSubmitting}
                  />
                  <span className="font-montserrat text-sm text-white">Con costo</span>
                </label>
              </div>
            </div>

            {/* Instructores */}
            <div className="space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Instructores/Ponentes <span className="text-text-primary">*</span>
              </label>
              <input
                {...register('instructores')}
                type="text"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                  errors.instructores ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={showSuccessMessage || isSubmitting}
              />
              {errors.instructores && (
                <p className="font-montserrat text-xs text-red-400">{errors.instructores.message}</p>
              )}
            </div>

            {/* Requisitos */}
            <div className="md:col-span-2 space-y-2">
              <label className="block font-montserrat text-sm font-medium text-white">
                Requisitos
              </label>
              <textarea
                {...register('requisitos')}
                rows={4}
                className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none"
                disabled={showSuccessMessage || isSubmitting}
              />
            </div>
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
              {isSubmitting && !showSuccessMessage ? 'Creando evento...' : 'Crear evento'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventsForm;