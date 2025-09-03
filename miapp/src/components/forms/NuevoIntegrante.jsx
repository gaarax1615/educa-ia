import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, User, Building2, UserPlus, Check, CheckCircle, Users, Shield, Mail } from 'lucide-react';

export const NuevoIntegrante = () => {
  const navigate = useNavigate();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [continueEditing, setContinueEditing] = useState(false);
  
  const initialFormData = {
    usuario: '',
    organizacion: '',
    cargoEnOrganizacion: '',
    activo: true,
    perfilPublico: true,
    rol: 'Normal'
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Opciones para los selectores
  const usuariosDisponibles = [
    { id: 1, username: 'carlos.mendoza', nombre: 'Dr. Carlos Mendoza', email: 'carlos.mendoza@universidad.mx' },
    { id: 2, username: 'ana.garcia', nombre: 'Dra. Ana García', email: 'ana.garcia@cidesi.mx' },
    { id: 3, username: 'jose.martinez', nombre: 'Dr. José Martínez', email: 'jose.martinez@itchihuahua.mx' },
    { id: 4, username: 'maria.lopez', nombre: 'Lic. María López', email: 'maria.lopez@unam.mx' },
    { id: 5, username: 'roberto.diaz', nombre: 'Ing. Roberto Díaz', email: 'roberto.diaz@tec.mx' }
  ];

  const organizacionesDisponibles = [
    { id: 1, nombre: 'Universidad Tecnológica de Tijuana (UTT)', siglas: 'UTT' },
    { id: 2, nombre: 'Universidad Tecnológica de Querétaro (UTEQ)', siglas: 'UTEQ' },
    { id: 3, nombre: 'Universidad Politécnica de Yucatán (UPY)', siglas: 'UPY' },
    { id: 4, nombre: 'Universidad Nacional Autónoma de México (UNAM)', siglas: 'UNAM' },
    { id: 5, nombre: 'Universidad Nacional (Colombia)', siglas: 'UN' },
    { id: 6, nombre: 'Tecnológico de Monterrey', siglas: 'TEC' },
    { id: 7, nombre: 'Universidad de La Habana', siglas: 'UH' },
    { id: 8, nombre: 'Universidad de Guanajuato', siglas: 'UG' },
    { id: 9, nombre: 'CIDESI', siglas: 'CIDESI' },
    { id: 10, nombre: 'Instituto Tecnológico de Chihuahua', siglas: 'ITCH' }
  ];

  const rolesDisponibles = [
    'Normal',
    'Moderador', 
    'Administrador'
  ];

  const cargosComunes = [
    'Director General',
    'Director Académico',
    'Jefe de Departamento',
    'Coordinador de Proyectos',
    'Investigador Senior',
    'Investigador',
    'Profesor Titular',
    'Profesor Asociado',
    'Profesor Asistente',
    'Coordinador',
    'Analista',
    'Especialista',
    'Técnico',
    'Asistente',
    'Pasante',
    'Becario'
  ];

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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.usuario) {
      newErrors.usuario = 'El usuario es obligatorio';
    }
    
    if (!formData.organizacion) {
      newErrors.organizacion = 'La organización es obligatoria';
    }
    
    if (!formData.cargoEnOrganizacion.trim()) {
      newErrors.cargoEnOrganizacion = 'El cargo en la organización es obligatorio';
    }
    
    if (!formData.rol) {
      newErrors.rol = 'El rol es obligatorio';
    }
    
    return newErrors;
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
  };

  const showSuccessAnimation = (shouldContinueEditing = false) => {
    setContinueEditing(shouldContinueEditing);
    setShowSuccessMessage(true);
    setProgressWidth(0);
    
    // Iniciar animación de la barra de progreso
    setTimeout(() => setProgressWidth(100), 100);
    
    // Después de 2.5 segundos, ejecutar la acción correspondiente
    setTimeout(() => {
      setShowSuccessMessage(false);
      setProgressWidth(0);
      
      if (shouldContinueEditing) {
        // Resetear el formulario para continuar editando
        resetForm();
      } else {
        // Navegar de vuelta a la lista
        navigate('/dashboard/integrantes');
      }
    }, 2500);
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
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mostrar mensaje de éxito con animación (navegar después)
      showSuccessAnimation(false);
      
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndContinue = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mostrar mensaje de éxito con animación (resetear formulario después)
      showSuccessAnimation(true);
      
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndAddAnother = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mostrar mensaje de éxito con animación (resetear formulario después)
      showSuccessAnimation(true);
      
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/integrantes');
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

  // Obtener datos del usuario seleccionado
  const usuarioSeleccionado = usuariosDisponibles.find(u => u.id.toString() === formData.usuario);
  const organizacionSeleccionada = organizacionesDisponibles.find(o => o.id.toString() === formData.organizacion);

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
                  ¡Usuario añadido a organización!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  <span className="font-semibold">{usuarioSeleccionado?.nombre}</span> ha sido añadido a{' '}
                  <span className="font-semibold">{organizacionSeleccionada?.siglas}</span> exitosamente.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  {continueEditing 
                    ? 'Preparando formulario para nuevo integrante...' 
                    : 'Redirigiendo a la lista de integrantes...'
                  }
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
            Integrantes
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Añadir usuario a organización</span>
        </nav>

        {/* Título */}
        <h1 className="font-oswald text-3xl font-bold text-white">Añadir usuario a organización</h1>
        <p className="font-montserrat text-text">
          Asocia un usuario existente con una organización y define su rol y cargo dentro de la misma.
        </p>
      </div>

      {/* Formulario unificado */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-text-primary rounded-lg">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-oswald text-xl font-bold text-white">Información del integrante</h2>
          </div>

          <div className="space-y-8">
            {/* Sección: Usuario y Organización */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Usuario y Organización
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Usuario */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Usuario <span className="text-text-primary">*</span>
                  </label>
                  <select
                    value={formData.usuario}
                    onChange={(e) => handleInputChange('usuario', e.target.value)}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.usuario ? 'border-red-500' : 'border-gray-600'
                    }`}
                  >
                    <option value="">Seleccionar usuario</option>
                    {usuariosDisponibles.map((usuario) => (
                      <option key={usuario.id} value={usuario.id}>
                        {usuario.nombre} ({usuario.username})
                      </option>
                    ))}
                  </select>
                  {errors.usuario && (
                    <p className="font-montserrat text-xs text-red-400">{errors.usuario}</p>
                  )}
                  {usuarioSeleccionado && (
                    <div className="mt-2 p-3 bg-background rounded-lg border border-gray-600">
                      <p className="font-montserrat text-sm text-white">
                        <span className="font-medium">Email:</span> {usuarioSeleccionado.email}
                      </p>
                      <p className="font-montserrat text-sm text-text">
                        <span className="font-medium">Username:</span> {usuarioSeleccionado.username}
                      </p>
                    </div>
                  )}
                </div>

                {/* Organización */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Organización <span className="text-text-primary">*</span>
                  </label>
                  <select
                    value={formData.organizacion}
                    onChange={(e) => handleInputChange('organizacion', e.target.value)}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.organizacion ? 'border-red-500' : 'border-gray-600'
                    }`}
                  >
                    <option value="">Seleccionar organización</option>
                    {organizacionesDisponibles.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.siglas} - {org.nombre}
                      </option>
                    ))}
                  </select>
                  {errors.organizacion && (
                    <p className="font-montserrat text-xs text-red-400">{errors.organizacion}</p>
                  )}
                  {organizacionSeleccionada && (
                    <div className="mt-2 p-3 bg-background rounded-lg border border-gray-600">
                      <p className="font-montserrat text-sm text-white">
                        <span className="font-medium">Nombre completo:</span> {organizacionSeleccionada.nombre}
                      </p>
                      <p className="font-montserrat text-sm text-text">
                        <span className="font-medium">Siglas:</span> {organizacionSeleccionada.siglas}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sección: Cargo y Rol */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Cargo y Rol
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Cargo en organización */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Cargo en organización <span className="text-text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    list="cargos-list"
                    value={formData.cargoEnOrganizacion}
                    onChange={(e) => handleInputChange('cargoEnOrganizacion', e.target.value)}
                    placeholder="Ej: Jefe de Departamento, Investigador Senior, Pasante..."
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.cargoEnOrganizacion ? 'border-red-500' : 'border-gray-600'
                    }`}
                  />
                  <datalist id="cargos-list">
                    {cargosComunes.map((cargo, index) => (
                      <option key={index} value={cargo} />
                    ))}
                  </datalist>
                  {errors.cargoEnOrganizacion && (
                    <p className="font-montserrat text-xs text-red-400">{errors.cargoEnOrganizacion}</p>
                  )}
                  <p className="font-montserrat text-xs text-text">
                    Especifica el puesto o cargo que tiene el usuario dentro de la organización
                  </p>
                </div>

                {/* Rol */}
                <div className="space-y-2">
                  <label className="block font-montserrat text-sm font-medium text-white">
                    Rol <span className="text-text-primary">*</span>
                  </label>
                  <select
                    value={formData.rol}
                    onChange={(e) => handleInputChange('rol', e.target.value)}
                    className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300 ${
                      errors.rol ? 'border-red-500' : 'border-gray-600'
                    }`}
                  >
                    {rolesDisponibles.map((rol, index) => (
                      <option key={index} value={rol}>{rol}</option>
                    ))}
                  </select>
                  {errors.rol && (
                    <p className="font-montserrat text-xs text-red-400">{errors.rol}</p>
                  )}
                  <div className="mt-2 space-y-1">
                    <p className="font-montserrat text-xs text-text">
                      <span className="font-medium text-white">Normal:</span> Permisos básicos de lectura
                    </p>
                    <p className="font-montserrat text-xs text-text">
                      <span className="font-medium text-white">Moderador:</span> Puede editar contenido y gestionar usuarios básicos
                    </p>
                    <p className="font-montserrat text-xs text-text">
                      <span className="font-medium text-white">Administrador:</span> Control total sobre la organización
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sección: Configuración */}
            <div className="space-y-6">
              <h3 className="font-oswald text-lg font-semibold text-text border-b border-gray-600 pb-2 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Configuración
              </h3>

              <div className="space-y-6">
                {/* Activo */}
                <div className="flex items-center space-x-3">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.activo}
                        onChange={(e) => handleInputChange('activo', e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                        formData.activo 
                          ? 'bg-text-primary border-text-primary' 
                          : 'bg-background border-gray-600 group-hover:border-text-primary'
                      }`}>
                        {formData.activo && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                    <div>
                      <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                        Activo
                      </span>
                      <p className="font-montserrat text-xs text-text">
                        Determina si la relación usuario-organización está activa y vigente
                      </p>
                    </div>
                  </label>
                </div>

                {/* Perfil público */}
                <div className="flex items-center space-x-3">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.perfilPublico}
                        onChange={(e) => handleInputChange('perfilPublico', e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                        formData.perfilPublico 
                          ? 'bg-text-primary border-text-primary' 
                          : 'bg-background border-gray-600 group-hover:border-text-primary'
                      }`}>
                        {formData.perfilPublico && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                    <div>
                      <span className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300">
                        Perfil público
                      </span>
                      <p className="font-montserrat text-xs text-text">
                        Permite que la información del usuario sea visible públicamente en la organización
                      </p>
                    </div>
                  </label>
                </div>
              </div>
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
            <UserPlus className="w-4 h-4" />
            <span>{isSubmitting ? 'Guardando relación...' : 'Guardar'}</span>
          </button>
          
          <button
            type="button"
            onClick={handleSaveAndAddAnother}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-background-secondary hover:bg-text-primary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <UserPlus className="w-4 h-4" />
            <span>Guardar y añadir otro</span>
          </button>
          
          <button
            type="button"
            onClick={handleSaveAndContinue}
            disabled={isSubmitting || showSuccessMessage}
            className="bg-background-secondary hover:bg-text-primary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <UserPlus className="w-4 h-4" />
            <span>Guardar y continuar editando</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevoIntegrante;