import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Trash2, User, FileText, Mail, Building2, Upload, Check, CheckCircle, UserCheck } from 'lucide-react';

export const IntegranteEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO: Implementar useApi hook
  // import useApi from './path/to/useApi';
  // const { updateIntegrante, deleteIntegrante } = useApi();

  // Estados para UI
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Datos simulados - TODO: Reemplazar con API call
  const integrantesData = {
    1: {
      id: 1,
      nombre: "César Ortega Corral",
      email: "cesar.ortegac@uttijuana.edu.mx",
      telefono: "+52 664 123 4567",
      institucion: "Universidad Tecnológica de Tijuana",
      rol: "Administrador(a) de institución",
      estado: "Activo",
      emailConfirmado: true,
      tieneAcceso: true,
      fechaRegistro: "15/01/2025",
      ultimoAcceso: "07/08/2025",
      biografia: "Especialista en tecnologías educativas con más de 10 años de experiencia en gestión académica.",
      ubicacion: "Tijuana, Baja California, México",
      sitioWeb: "https://www.uttijuana.edu.mx",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face"
    },
    2: {
      id: 2,
      nombre: "Mario Eduardo Donjuán Carreño",
      email: "mario.donjuan@uteq.edu.mx",
      telefono: "+52 442 555 0123",
      institucion: "Universidad Tecnológica de Querétaro",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      fechaRegistro: "20/07/2025",
      ultimoAcceso: "Nunca",
      biografia: "Director académico con enfoque en la modernización de procesos educativos.",
      ubicacion: "Querétaro, Querétaro, México",
      sitioWeb: "https://www.uteq.edu.mx",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face"
    }
  };

  const integranteOriginal = integrantesData[id] || integrantesData[1];

  // React Hook Form
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setError,
    setValue
  } = useForm({
    defaultValues: {
      nombre: integranteOriginal.nombre,
      email: integranteOriginal.email,
      telefono: integranteOriginal.telefono,
      institucion: integranteOriginal.institucion,
      rol: integranteOriginal.rol,
      biografia: integranteOriginal.biografia,
      ubicacion: integranteOriginal.ubicacion,
      sitioWeb: integranteOriginal.sitioWeb,
      activo: integranteOriginal.estado === 'Activo',
      emailConfirmado: integranteOriginal.emailConfirmado,
      tieneAcceso: integranteOriginal.tieneAcceso,
      avatar: null
    }
  });

  const watchedValues = watch();

  // Instituciones disponibles
  const instituciones = [
    'Universidad Tecnológica de Tijuana (UTT)',
    'Universidad Tecnológica de Querétaro (UTEQ)',
    'Universidad Politécnica de Yucatán (UPY)',
    'Universidad Nacional Autónoma de México (UNAM)',
    'Universidad Nacional (Colombia)',
    'Tecnológico de Monterrey',
    'Universidad de La Habana',
    'Universidad de Guanajuato'
  ];

  const roles = [
    'Administrador(a) de institución',
    'Director Académico',
    'Jefa de Investigación',
    'Coordinador de Proyectos',
    'Investigador Senior',
    'Investigador',
    'Coordinador',
    'Director'
  ];

  // Handlers
  const handleAvatarUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('avatar', { type: 'validation', message: 'Formato no válido. Use JPG, PNG, GIF o WEBP' });
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      setError('avatar', { type: 'validation', message: 'El archivo es muy grande. Máximo 5MB' });
      return;
    }
    
    setValue('avatar', file);
    setError('avatar', '');
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Preparar FormData para backend
      const formData = new FormData();
      
      // Campos obligatorios
      formData.append('nombre', data.nombre.trim());
      formData.append('email', data.email.trim());
      formData.append('institucion', data.institucion.trim());
      formData.append('rol', data.rol.trim());
      
      // Campos opcionales - solo si tienen contenido
      if (data.telefono && data.telefono.trim()) {
        formData.append('telefono', data.telefono.trim());
      }
      
      if (data.biografia && data.biografia.trim()) {
        formData.append('biografia', data.biografia.trim());
      }
      
      if (data.ubicacion && data.ubicacion.trim()) {
        formData.append('ubicacion', data.ubicacion.trim());
      }
      
      if (data.sitioWeb && data.sitioWeb.trim()) {
        formData.append('sitioWeb', data.sitioWeb.trim());
      }
      
      // Booleans - siempre enviar
      formData.append('activo', data.activo);
      formData.append('emailConfirmado', data.emailConfirmado);
      formData.append('tieneAcceso', data.tieneAcceso);
      
      // Archivo - solo si se seleccionó
      if (data.avatar) {
        formData.append('avatar', data.avatar);
      }

      // TODO: Llamada real al API
      // const result = await updateIntegrante(id, formData);
      // console.log('Actualizado exitosamente:', result);

      // Simulación de API
      await new Promise(r => setTimeout(r, 2000));
      
      setShowSuccessMessage(true);
      setTimeout(() => setProgressWidth(100), 100);
      setTimeout(() => {
        navigate(`/dashboard/integrantes/${id}`);
      }, 2500);
      
    } catch (error) {
      console.error('Error al actualizar:', error);
      
      // Manejo de errores del servidor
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

  // Navegación
  const handleBackToView = () => navigate(`/dashboard/integrantes/${id}`);
  const handleBackToList = () => navigate('/dashboard/integrantes');
  const handleBackToDashboard = () => navigate('/dashboard');

  // Eliminación
  const handleEliminarIntegrante = () => setShowDeleteConfirm(true);
  
  const confirmarEliminarIntegrante = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    
    try {
      // TODO: Llamada real al API
      // await deleteIntegrante(id);
      
      // Simulación
      await new Promise(r => setTimeout(r, 1200));
      
      setShowDeleteSuccess(true);
      setTimeout(() => setDeleteProgressWidth(100), 100);
      setTimeout(() => {
        navigate('/dashboard/integrantes');
      }, 2000);
      
    } catch (error) {
      console.error('Error al eliminar integrante', error);
    } finally {
      setIsDeleting(false);
    }
  };
  
  const cancelarEliminarIntegrante = () => setShowDeleteConfirm(false);

  // Estado de bloqueo durante operaciones
  const isBlocked = showSuccessMessage || showDeleteConfirm || showDeleteSuccess;



  // Componente de input unificado
  const InputField = ({ label, name, type = "text", required = false, options = null, ...props }) => (
    <div className="space-y-2">
      <label className="block font-montserrat text-sm font-medium text-white">
        {label} {required && <span className="text-text-primary">*</span>}
      </label>
      {options ? (
        <select
          {...register(name)}
          className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${errors[name] ? 'border-red-500' : 'border-gray-600'}`}
          disabled={isBlocked}
          {...props}
        >
          {options.map((option, index) => (
            <option key={index} value={option}>{option}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          {...register(name)}
          rows={4}
          className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 resize-none ${errors[name] ? 'border-red-500' : 'border-gray-600'}`}
          disabled={isBlocked}
          {...props}
        />
      ) : (
        <input
          type={type}
          {...register(name)}
          className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${errors[name] ? 'border-red-500' : 'border-gray-600'}`}
          disabled={isBlocked}
          {...props}
        />
      )}
      {errors[name] && (
        <p className="font-montserrat text-xs text-red-400">{errors[name].message}</p>
      )}
    </div>
  );

  // Componente de checkbox unificado
  const CheckboxField = ({ name, label, description }) => (
    <div className="flex items-center space-x-3">
      <label className={`flex items-center space-x-3 cursor-pointer group ${isBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}>
        <div className="relative">
          <input
            type="checkbox"
            {...register(name)}
            className="sr-only"
            disabled={isBlocked}
          />
          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
            watchedValues[name] 
              ? 'bg-text-primary border-text-primary' 
              : 'bg-background border-gray-600 group-hover:border-text-primary'
          }`}>
            {watchedValues[name] && <Check className="w-3 h-3 text-white" />}
          </div>
        </div>
        <div>
          <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
            {label}
          </span>
          {description && (
            <p className="font-montserrat text-xs text-text">{description}</p>
          )}
        </div>
      </label>
    </div>
  );

  // Modal unificado
  const Modal = ({ show, onClose, title, content, actions }) => {
    if (!show) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
        <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 max-w-md mx-4">
          {content}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 relative">
      {/* Modal de éxito guardar */}
      <Modal
        show={showSuccessMessage}
        content={
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2">
                  ¡Integrante actualizado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90">
                  Los cambios de <span className="font-semibold">{watchedValues.nombre}</span> han sido guardados.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2">
                  Redirigiendo al perfil del integrante...
                </p>
              </div>
            </div>
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${progressWidth}%` }}
              />
            </div>
          </div>
        }
      />

      {/* Modal de confirmación eliminación */}
      <Modal
        show={showDeleteConfirm}
        content={
          <div className="text-center space-y-4 border border-red-500/50">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-oswald text-xl font-bold text-white mb-2">
                ¿Eliminar integrante?
              </h3>
              <p className="font-montserrat text-text">
                Esta acción no se puede deshacer. El integrante <span className="font-semibold text-white">"{integranteOriginal.nombre}"</span> será removido del sistema.
              </p>
            </div>
            <div className="flex space-x-3 pt-4">
              <button
                onClick={cancelarEliminarIntegrante}
                className="flex-1 bg-background border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300"
                disabled={isDeleting}
              >
                Cancelar
              </button>
              <button
                onClick={confirmarEliminarIntegrante}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isDeleting}
              >
                {isDeleting ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        }
      />

      {/* Modal de éxito eliminación */}
      <Modal
        show={showDeleteSuccess}
        content={
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 shadow-2xl border border-red-500/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2">
                  ¡Integrante eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90">
                  Se removió a <span className="font-semibold">{integranteOriginal.nombre}</span>.
                </p>
              </div>
            </div>
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-[1600ms] ease-linear"
                style={{ width: `${deleteProgressWidth}%` }}
              />
            </div>
          </div>
        }
      />

      {/* Overlay para deshabilitar interacciones */}
      {isBlocked && <div className="fixed inset-0 bg-transparent z-40" />}

      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={isBlocked}
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={isBlocked}
          >
            Integrantes
          </button>
          <span className="text-text">/</span>
          <button
            onClick={handleBackToView}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
            disabled={isBlocked}
          >
            {integranteOriginal.nombre}
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Editar</span>
        </nav>

        {/* Título + acciones */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-3xl font-bold text-white">Editar {integranteOriginal.nombre}</h1>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              onClick={handleBackToView}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={isBlocked}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cancelar</span>
            </button>

            <button
              onClick={handleEliminarIntegrante}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              disabled={isBlocked}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Formulario unificado */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600 space-y-12">
          
          {/* Información personal */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Información personal</h2>
            </div>
            
            <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8 space-y-6 lg:space-y-0">
              {/* Avatar */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 bg-background rounded-full overflow-hidden">
                  <img
                    src={watchedValues.avatar ? URL.createObjectURL(watchedValues.avatar) : integranteOriginal.avatar}
                    alt={`Avatar de ${integranteOriginal.nombre}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
                    }}
                  />
                </div>

                <label className={`cursor-pointer bg-background-secondary text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex items-center space-x-2 ${isBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <Upload className="w-4 h-4" />
                  <span>Cambiar foto</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleAvatarUpload}
                    className="hidden"
                    disabled={isBlocked}
                  />
                </label>

                {errors.avatar && (
                  <p className="font-montserrat text-xs text-red-400 text-center">{errors.avatar.message}</p>
                )}

                {/* Estados */}
                <div className="text-center space-y-2">
                  <span className={`inline-flex px-4 py-2 text-sm font-semibold rounded-full ${watchedValues.activo ? 'bg-background border border-text-primary text-text-primary' : 'bg-background border border-text-alternative text-text-alternative'}`}>
                    {watchedValues.activo ? 'Activo' : 'Pendiente'}
                  </span>
                  <div className="flex flex-col space-y-2">
                    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${watchedValues.emailConfirmado ? 'bg-background-secondary text-text' : 'bg-background border border-text-primary text-text-primary'}`}>
                      {watchedValues.emailConfirmado ? 'Email confirmado' : 'Email no confirmado'}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${watchedValues.tieneAcceso ? 'bg-background-secondary text-text' : 'bg-background border border-text-primary text-text-primary'}`}>
                      {watchedValues.tieneAcceso ? 'Con acceso' : 'Sin acceso'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Campos del formulario */}
              <div className="flex-1 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <InputField label="Nombre completo" name="nombre" required />
                  </div>
                  <InputField label="Correo electrónico" name="email" type="email" required />
                  <InputField label="Teléfono" name="telefono" type="tel" />
                  <InputField label="Ubicación" name="ubicacion" />
                  <InputField label="Sitio web" name="sitioWeb" type="url" />
                </div>
              </div>
            </div>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-600"></div>

          {/* Información institucional */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Información institucional</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField 
                label="Institución" 
                name="institucion" 
                options={['Seleccionar institución', ...instituciones]}
                required 
              />
              <InputField 
                label="Rol" 
                name="rol" 
                options={roles}
                required 
              />
            </div>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-600"></div>

          {/* Información académica */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Información académica</h2>
            </div>
            
            <InputField 
              label="Biografía" 
              name="biografia" 
              type="textarea" 
            />
          </div>

          {/* Separador */}
          <div className="border-t border-gray-600"></div>

          {/* Configuración de cuenta */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Configuración de cuenta</h2>
            </div>
            
            <div className="space-y-6">
              <CheckboxField
                name="activo"
                label="Cuenta activa"
                description="El integrante podrá acceder a la plataforma"
              />
              <CheckboxField
                name="emailConfirmado"
                label="Email confirmado"
                description="El integrante ha confirmado su correo electrónico"
              />
              <CheckboxField
                name="tieneAcceso"
                label="Cuenta validada"
                description="Selecciona si quieres verificar al usuario/a"
              />
            </div>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-600"></div>

          {/* Estadísticas */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-oswald text-xl font-bold text-white">Estadísticas</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="text-center p-4 bg-background rounded-lg">
                <User className="w-8 h-8 text-text-primary mx-auto mb-2" />
                <p className="font-oswald text-lg font-bold text-white">{integranteOriginal.fechaRegistro}</p>
                <p className="font-montserrat text-sm text-text">Fecha de registro</p>
              </div>
              <div className="text-center p-4 bg-background rounded-lg">
                <UserCheck className="w-8 h-8 text-text-primary mx-auto mb-2" />
                <p className="font-oswald text-lg font-bold text-white">{integranteOriginal.ultimoAcceso}</p>
                <p className="font-montserrat text-sm text-text">Último acceso</p>
              </div>
            </div>
          </div>
        </div>

        {/* Error general */}
        {errors.root && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
            <p className="font-montserrat text-sm text-red-400">{errors.root.message}</p>
          </div>
        )}

        {/* Botón guardar */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || isBlocked}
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