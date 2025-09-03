import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  User,
  Lock,
  Clock,
  Calendar,
  Users,
  Mail,
  Save,
  CheckCircle,
  Shield,
  Check
} from 'lucide-react';

export const Perfil = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setError,
    setValue
  } = useForm({
    defaultValues: {
      nombre: '',
      email: '',
      lastLogin: '',
      lastLoginTime: '',
      slug: '',
      apellido1: '',
      apellido2: '',
      genero: 'o',
      fotoPerfil: null,
      fechaNacimiento: '',
      semblanza: '',
      institucion: '',
      institucionOtro: '',
      isStaff: false,
      isActive: false,
      correoConfirmado: false,
      isAdmin: false,
      grupos: [1, 3]
    }
  });

  const formData = watch();

  const generoOpciones = [
    { value: '', label: 'Seleccionar...' },
    { value: 'masculino', label: 'Masculino' },
    { value: 'femenino', label: 'Femenino' },
    { value: 'otro', label: 'Otro' },
    { value: 'prefiero_no_decir', label: 'Prefiero no decir' }
  ];

  const institucionOpciones = [
    { value: '', label: 'Seleccionar...' },
    { value: 'UACH', label: 'Universidad Autónoma de Chihuahua' },
    { value: 'UNAM', label: 'Universidad Nacional Autónoma de México' },
    { value: 'otro', label: 'Otro' }
  ];

  const gruposDisponibles = [{ id: 1, nombre: 'Administradores' }];

  const handleGrupoToggle = (grupoId) => {
    const currentGrupos = formData.grupos || [];
    const newGrupos = currentGrupos.includes(grupoId)
      ? currentGrupos.filter((id) => id !== grupoId)
      : [...currentGrupos, grupoId];
    setValue('grupos', newGrupos, { shouldDirty: true });
  };

  const showSuccessAnimation = () => {
    setShowSuccessMessage(true);
    setProgressWidth(0);
    setTimeout(() => setProgressWidth(100), 100);
    setTimeout(() => {
      setShowSuccessMessage(false);
      setProgressWidth(0);
    }, 2500);
  };

  const prepareFormData = (data) => {
    const formDataToSend = new FormData();
    formDataToSend.append('nombre', data.nombre.trim());
    formDataToSend.append('email', data.email.trim());
    if (data.slug?.trim()) formDataToSend.append('slug', data.slug.trim());
    if (data.apellido1?.trim()) formDataToSend.append('apellido1', data.apellido1.trim());
    if (data.apellido2?.trim()) formDataToSend.append('apellido2', data.apellido2.trim());
    if (data.genero?.trim()) formDataToSend.append('genero', data.genero.trim());
    if (data.fechaNacimiento?.trim()) formDataToSend.append('fechaNacimiento', data.fechaNacimiento.trim());
    if (data.semblanza?.trim()) formDataToSend.append('semblanza', data.semblanza.trim());

    if (data.institucion === 'otro') {
      if (data.institucionOtro?.trim()) {
        formDataToSend.append('institucion', data.institucionOtro.trim());
      }
    } else if (data.institucion) {
      formDataToSend.append('institucion', data.institucion);
    }

    if (data.fotoPerfil && data.fotoPerfil.length > 0) {
      formDataToSend.append('fotoPerfil', data.fotoPerfil[0]);
    }

    formDataToSend.append('isStaff', data.isStaff);
    formDataToSend.append('isActive', data.isActive);
    formDataToSend.append('correoConfirmado', data.correoConfirmado);
    formDataToSend.append('isAdmin', data.isAdmin);

    if (data.grupos?.length > 0) {
      formDataToSend.append('grupos', JSON.stringify(data.grupos));
    }
    return formDataToSend;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const formDataToSend = prepareFormData(data);
      // TODO: llamada real a backend
      await new Promise((r) => setTimeout(r, 1200));
      console.log('Perfil actualizado exitosamente', formDataToSend);
      showSuccessAnimation();
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      if (error.fieldErrors) {
        Object.keys(error.fieldErrors).forEach((field) => {
          setError(field, { type: 'server', message: error.fieldErrors[field] });
        });
      } else {
        setError('root', { type: 'server', message: error.message || 'Error al procesar la solicitud' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBreadcrumbHome = () => navigate('/dashboard');

  const handleResetPassword = () => {
    const currentPath = location?.pathname || '/perfil';
    navigate(`/forgot-password?redirect=${encodeURIComponent(currentPath)}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Éxito */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2">¡Perfil actualizado!</h3>
                <p className="font-montserrat text-white/90">Los cambios en tu perfil han sido guardados exitosamente.</p>
              </div>
            </div>
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
              <div className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear" style={{ width: `${progressWidth}%` }} />
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6 sm:space-y-8 p-4 sm:p-8">
        {/* Previsualización */}
        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-6 ">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-text-primary to-background-secondary flex items-center justify-center border-4 border-text-primary/20">
                {formData.fotoPerfil && formData.fotoPerfil.length > 0 ? (
                  <img src={URL.createObjectURL(formData.fotoPerfil[0])} alt="Foto de perfil" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <User className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-text-primary rounded-full border-2 border-gray-800 flex items-center justify-center">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-oswald text-xl sm:text-2xl font-bold text-white mb-1 hidden sm:block">
                {formData.nombre} {formData.apellido1} {formData.apellido2}
              </h2>
              <h2 className="font-oswald text-xl sm:text-2xl font-bold text-white mb-1 sm:hidden">
                {formData.nombre} {formData.apellido1}
              </h2>
              <p className="font-montserrat text-sm sm:text-base text-text-primary mb-3">
                {formData.isAdmin ? 'Administrador(a) de institución' : formData.isStaff ? 'Miembro del equipo' : 'Usuario'}
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4">
                {formData.isActive && (
                  <span className="bg-text-primary text-white px-3 py-1 rounded-full text-xs font-montserrat font-medium">Activo</span>
                )}
                <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm">
                  {formData.correoConfirmado && (
                    <div className="flex items-center space-x-1 text-text-alternative">
                      <Check className="w-4 h-4" />
                      <span className="font-montserrat">Email confirmado</span>
                    </div>
                  )}
                  {formData.isActive && (
                    <div className="flex items-center space-x-1 text-text-alternative">
                      <Check className="w-4 h-4" />
                      <span className="font-montserrat">Con acceso</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Breadcrumb + título */}
        <div className="flex flex-col space-y-4">
          <nav className="flex items-center space-x-2 text-sm font-montserrat">
            <button onClick={handleBreadcrumbHome} className="text-text-primary hover:text-text-alternative transition-colors duration-300" disabled={showSuccessMessage}>
              Inicio
            </button>
            <span className="text-text">/</span>
            <span className="text-white">Mi Perfil</span>
          </nav>

          <h1 className="font-oswald text-3xl font-bold text-white">Mi Perfil</h1>
          <p className="font-montserrat text-text">Actualiza tu información personal y configuración de cuenta</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
          {errors.root && (
            <div className="bg-red-500/20 border border-red-500 rounded-lg p-4">
              <p className="font-montserrat text-sm text-red-400">{errors.root.message}</p>
            </div>
          )}

          {/* ---- 1) INFORMACIÓN PERSONAL (ahora primero) ---- */}
          <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Información Personal</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Nombre */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Nombre</label>
                <input
                  {...register('nombre')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.nombre ? 'border-red-500' : 'border-gray-600'}`}
                />
                {errors.nombre && <p className="font-montserrat text-xs text-red-400">{errors.nombre.message}</p>}
              </div>

              {/* Apellido 1 */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Apellido 1</label>
                <input
                  {...register('apellido1')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.apellido1 ? 'border-red-500' : 'border-gray-600'}`}
                />
                {errors.apellido1 && <p className="font-montserrat text-xs text-red-400">{errors.apellido1.message}</p>}
              </div>

              {/* Apellido 2 */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Apellido 2</label>
                <input
                  {...register('apellido2')}
                  type="text"
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.apellido2 ? 'border-red-500' : 'border-gray-600'}`}
                />
                {errors.apellido2 && <p className="font-montserrat text-xs text-red-400">{errors.apellido2.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-primary" />
                  <input
                    {...register('email')}
                    type="email"
                    className={`w-full bg-background border rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-text-primary ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
                  />
                </div>
                {errors.email && <p className="font-montserrat text-xs text-red-400">{errors.email.message}</p>}
              </div>

              {/* Género */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Género</label>
                <select
                  {...register('genero')}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.genero ? 'border-red-500' : 'border-gray-600'}`}
                >
                  {generoOpciones.map((op) => (
                    <option key={op.value} value={op.value}>{op.label}</option>
                  ))}
                </select>
                {errors.genero && <p className="font-montserrat text-xs text-red-400">{errors.genero.message}</p>}
              </div>

              {/* Institución (select) */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Institución</label>
                <select
                  {...register('institucion')}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.institucion ? 'border-red-500' : 'border-gray-600'}`}
                >
                  {institucionOpciones.map((op) => (
                    <option key={op.value} value={op.value}>{op.label}</option>
                  ))}
                </select>
                {errors.institucion && <p className="font-montserrat text-xs text-red-400">{errors.institucion.message}</p>}
              </div>

              {/* Institución - Otro (condicional) */}
              {formData.institucion === 'otro' && (
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">Escribe el nombre de tu institución</label>
                  <input
                    {...register('institucionOtro')}
                    type="text"
                    
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary ${errors.institucionOtro ? 'border-red-500' : 'border-gray-600'}`}
                  />
                  {errors.institucionOtro && <p className="font-montserrat text-xs text-red-400">{errors.institucionOtro.message}</p>}
                </div>
              )}

              {/* Foto de perfil */}
              <div className="space-y-2 lg:col-span-2">
                <label className="block font-montserrat text-sm font-medium text-white">Foto de perfil</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <input
                      {...register('fotoPerfil')}
                      type="file"
                      accept="image/*"
                      className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary file:bg-text-primary file:text-white file:border-0 file:rounded file:px-3 file:py-1 file:mr-3 ${errors.fotoPerfil ? 'border-red-500' : 'border-gray-600'}`}
                    />
                    {errors.fotoPerfil && <p className="font-montserrat text-xs text-red-400 mt-1">{errors.fotoPerfil.message}</p>}
                  </div>
                  <span className="font-montserrat text-sm text-text hidden sm:block">
                    {formData.fotoPerfil && formData.fotoPerfil.length > 0 ? formData.fotoPerfil[0].name : 'Ningún archivo seleccionado.'}
                  </span>
                  <span className="font-montserrat text-xs text-text sm:hidden">
                    {formData.fotoPerfil && formData.fotoPerfil.length > 0 ? 'Archivo seleccionado' : 'Sin archivo'}
                  </span>
                </div>
              </div>

              {/* Fecha de nacimiento con icono rojo */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Fecha de nacimiento</label>
                <div className="relative">
                  <input
                    {...register('fechaNacimiento')}
                    type="date"
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary [&::-webkit-calendar-picker-indicator]:opacity-0 ${errors.fechaNacimiento ? 'border-red-500' : 'border-gray-600'}`}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-primary pointer-events-none" />
                </div>
                {errors.fechaNacimiento && <p className="font-montserrat text-xs text-red-400">{errors.fechaNacimiento.message}</p>}
                <p className="font-montserrat text-xs text-text">Debes ser mayor de 18 años</p>
              </div>

              {/* Semblanza */}
              <div className="space-y-2 lg:col-span-2">
                <label className="block font-montserrat text-sm font-medium text-white">Semblanza</label>
                <textarea
                  {...register('semblanza')}
                  rows={6}
                  className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary resize-none ${errors.semblanza ? 'border-red-500' : 'border-gray-600'}`}
                />
                {errors.semblanza && <p className="font-montserrat text-xs text-red-400">{errors.semblanza.message}</p>}
              </div>
            </div>
          </div>

          {/* ---- 2) AUTENTICACIÓN Y AUTORIZACIÓN (ahora después) ---- */}
          <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Seguridad</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Botón Restablecer contraseña */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Contraseña</label>
                <button
                  type="button"
                  onClick={handleResetPassword}
                  className="w-full bg-text-primary hover:bg-background-secondary text-white px-4 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>Restablecer contraseña</span>
                </button>
                <p className="font-montserrat text-xs text-text">
                  Serás redirigido al flujo de restablecimiento y, al finalizar, volverás aquí.
                </p>
              </div>

              {/* Último inicio de sesión con iconos rojos */}
              <div className="space-y-2">
                <label className="block font-montserrat text-sm font-medium text-white">Último inicio de sesión</label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-primary" />
                    <input
                      type="date"
                      value={formData.lastLogin}
                      className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none cursor-not-allowed opacity-60 [&::-webkit-calendar-picker-indicator]:opacity-0"
                      readOnly
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-primary" />
                    <input
                      type="time"
                      value={formData.lastLoginTime}
                      className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none cursor-not-allowed opacity-60 [&::-webkit-calendar-picker-indicator]:opacity-0"
                      readOnly
                    />
                  </div>
                </div>
                <p className="font-montserrat text-xs text-text">Información del sistema - Solo lectura</p>
              </div>
            </div>
          </div>

          {/* Permisos y Estado */}
          <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="p-2 bg-text-primary rounded-lg">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Permisos y Estado</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Checkboxes de permisos */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input {...register('isStaff')} type="checkbox" id="isStaff" className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary" />
                  <label htmlFor="isStaff" className="font-montserrat text-sm text-white">Es staff</label>
                </div>
                <p className="font-montserrat text-xs text-text ml-7">
                  Indica que este usuario tiene todos los permisos de administración explícitamente.
                </p>

                <div className="flex items-center space-x-3">
                  <input {...register('isActive')} type="checkbox" id="isActive" className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary" />
                  <label htmlFor="isActive" className="font-montserrat text-sm text-white">Is active</label>
                </div>

                <div className="flex items-center space-x-3">
                  <input {...register('correoConfirmado')} type="checkbox" id="correoConfirmado" className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary" />
                  <label htmlFor="correoConfirmado" className="font-montserrat text-sm text-white">Correo confirmado</label>
                </div>

                <div className="flex items-center space-x-3">
                  <input {...register('isAdmin')} type="checkbox" id="isAdmin" className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary" />
                  <label htmlFor="isAdmin" className="font-montserrat text-sm text-white">Is admin</label>
                </div>
              </div>

              {/* Grupos */}
              <div className="space-y-4">
                <h3 className="font-montserrat text-sm font-medium text-white">Grupos</h3>
                <div className="bg-background border border-gray-600 rounded-lg p-4 max-h-48 overflow-y-auto">
                  {gruposDisponibles.map((grupo) => (
                    <div key={grupo.id} className="flex items-center space-x-3 py-2">
                      <input
                        type="checkbox"
                        id={`grupo-${grupo.id}`}
                        checked={formData.grupos && formData.grupos.includes(grupo.id)}
                        onChange={() => handleGrupoToggle(grupo.id)}
                        className="w-4 h-4 text-text-primary bg-background border-gray-600 rounded focus:ring-text-primary"
                      />
                      <label htmlFor={`grupo-${grupo.id}`} className="font-montserrat text-sm text-white">
                        {grupo.nombre}
                      </label>
                    </div>
                  ))}
                </div>
                <p className="font-montserrat text-xs text-text">
                  Los grupos a los que pertenece este usuario. Un usuario tendrá todos los permisos asignados a cada uno de sus grupos.
                </p>
              </div>
            </div>
          </div>

          {/* Botón Guardar */}
          <div className="flex justify-center sm:justify-end px-4 sm:px-0">
            <button
              type="submit"
              disabled={isSubmitting || showSuccessMessage}
              className="w-full sm:w-auto bg-background-secondary hover:bg-text-primary text-white px-6 sm:px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Guardando...' : 'Guardar'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Perfil;