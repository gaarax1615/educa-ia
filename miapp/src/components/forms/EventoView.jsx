import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, MapPin, Clock, Users, Building2, Eye, User, Mail, Phone, Globe, FileText, UserPlus, CheckCircle, X, Star } from 'lucide-react';
// TODO: Import del hook API personalizado cuando esté disponible
// import { useApi } from './path/to/useApi';

export const EventoView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('detalles');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteProgressWidth, setDeleteProgressWidth] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // TODO: Descomentar cuando el hook esté disponible
  // const { deleteEvento, getEvento } = useApi();

  // TODO: Reemplazar con llamada al API real
  // useEffect(() => {
  //   const fetchEvento = async () => {
  //     try {
  //       const evento = await getEvento(id);
  //       setEvento(evento);
  //     } catch (error) {
  //       console.error('Error al cargar evento:', error);
  //     }
  //   };
  //   fetchEvento();
  // }, [id, getEvento]);

  // Datos genéricos - TODO: Reemplazar con datos del API
  const evento = {
    id: id,
    titulo: "Título del Evento",
    descripcionCompleta: "Descripción completa del evento que será cargada desde el backend.",
    descripcionCorta: "Descripción corta del evento",
    tipo: "eventos",
    modalidad: "Modalidad del evento",
    fechaInicio: "DD/MM/YYYY",
    fechaFin: "DD/MM/YYYY",
    horaInicio: "HH:MM",
    horaFin: "HH:MM",
    lugar: "Lugar del evento",
    direccion: "Dirección completa del evento",
    institucionOrganizadora: "Institución Organizadora",
    institucionCorta: "IO",
    estado: "Estado del evento",
    registradoPor: "Nombre del registrador",
    fechaCreacion: "DD/MM/YYYY",
    colaboradores: ["Colaborador 1", "Colaborador 2"],
    coorganizadoras: ["Co-organizadora 1"],
    capacidadMaxima: 0,
    inscritosActuales: 0,
    requiereInscripcion: true,
    esGratuito: true,
    destacado: false,
    sitioWeb: "https://sitio-web.com",
    contactoEmail: "contacto@evento.com",
    contactoTelefono: "+52 000 000 0000",
    imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop&crop=center"
  };

  // Funciones de navegación
  const handleBackToList = () => {
    navigate('/dashboard/comunicacion');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  // Redirección simple al formulario de eventos (preparado para backend)
  const handleEditarEvento = () => {
    // El backend detectará que es edición por el parámetro edit
    navigate(`/dashboard/Eventsform?edit=${id}`);
  };

  const handleEliminarEvento = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    
    try {
      // TODO: Reemplazar con llamada real al API
      // await deleteEvento(id);
      
      // SIMULACIÓN - Eliminar cuando se conecte el backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Evento ${id} eliminado exitosamente`);
      
      // Mostrar mensaje de éxito
      setShowDeleteSuccess(true);
      
      // Iniciar animación de la barra de progreso
      setTimeout(() => setDeleteProgressWidth(100), 100);
      
      // Después de 2.5 segundos, navegar al listado de comunicación
      setTimeout(() => {
        navigate('/dashboard/comunicacion');
      }, 2500);
      
    } catch (error) {
      console.error('Error al eliminar evento:', error);
      // TODO: Mostrar mensaje de error al usuario
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  const handleAñadirParticipante = () => {
    console.log('Añadir participante');
    // TODO: Implementar lógica para añadir participante
  };

  const ParticipanteCard = ({ participante }) => (
    <div className="bg-background-grisclaro rounded-xl p-6 border border-gray-600 hover:border-text-primary/50 transition-all duration-300 group hover:shadow-large">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-background rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300">
            <img 
              src={participante.avatar} 
              alt={`Avatar de ${participante.nombre}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
              }}
            />
          </div>
          <div>
            <h3 className="font-oswald text-lg font-bold text-text-primary group-hover:text-white transition-colors duration-300">
              {participante.nombre}
            </h3>
            <p className="font-montserrat text-sm text-text group-hover:text-white transition-colors duration-300">
              {participante.email}
            </p>
          </div>
        </div>
        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
          participante.rol === 'Ponente principal' 
            ? 'bg-purple-600 text-white' 
            : participante.rol === 'Coordinadora'
            ? 'bg-blue-600 text-white'
            : 'bg-green-600 text-white'
        }`}>
          {participante.rol}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="font-montserrat text-sm text-text">Institución:</span>
          <span className="font-montserrat text-sm text-white">{participante.institucion}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-montserrat text-sm text-text">Especialidad:</span>
          <span className="font-montserrat text-sm text-white">{participante.especialidad}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-montserrat text-sm text-text">Inscrito:</span>
          <span className="font-montserrat text-sm text-white">{participante.fechaInscripcion}</span>
        </div>
      </div>

      <p className="font-montserrat text-sm text-text mb-4 line-clamp-2">
        {participante.biografia}
      </p>

      <div className="flex space-x-3">
        <button className="flex items-center space-x-2 bg-transparent border border-text-primary text-text-primary px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-text-primary hover:text-white transition-all duration-300 flex-1 justify-center group-hover:scale-105">
          <Eye className="w-4 h-4" />
          <span>Ver perfil</span>
        </button>
        
        <button className="flex items-center space-x-2 bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 flex-1 justify-center group-hover:scale-105">
          <Trash2 className="w-4 h-4" />
          <span>Quitar</span>
        </button>
      </div>
    </div>
  );

  const ActividadCard = ({ actividad }) => (
    <div className="bg-background-grisclaro rounded-lg p-4 border border-gray-600 hover:border-text-primary/50 transition-all duration-300">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-text-primary rounded-lg flex items-center justify-center">
            <Clock className="w-8 h-8 text-white" />
          </div>
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-montserrat text-sm font-bold text-text-primary">
              {actividad.hora}
            </span>
            {actividad.sala && (
              <span className="font-montserrat text-xs text-text bg-background px-2 py-1 rounded">
                {actividad.sala}
              </span>
            )}
          </div>
          <h4 className="font-oswald text-lg font-bold text-white">
            {actividad.titulo}
          </h4>
          <p className="font-montserrat text-sm text-text">
            {actividad.descripcion}
          </p>
          {actividad.ponente && (
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-text-primary" />
              <span className="font-montserrat text-sm text-white">
                {actividad.ponente}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const EmptyState = ({ type }) => (
    <div className="flex flex-col items-center justify-center py-16 space-y-4">
      <div className="w-20 h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
        {type === 'participantes' ? (
          <Users className="w-10 h-10 text-text opacity-50" />
        ) : (
          <Calendar className="w-10 h-10 text-text opacity-50" />
        )}
      </div>
      <div className="text-center space-y-2">
        <h3 className="font-oswald text-xl font-semibold text-white">
          No hay {type === 'participantes' ? 'participantes' : 'programa definido'}
        </h3>
        <p className="font-montserrat text-text">
          {type === 'participantes' 
            ? 'Este evento no tiene participantes registrados'
            : 'Este evento no tiene programa definido'}
        </p>
      </div>
      {type === 'participantes' && (
        <button 
          onClick={handleAñadirParticipante}
          className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <UserPlus className="w-5 h-5" />
          <span>Añadir primer participante</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Modal de confirmación de eliminación */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-background-grisclaro rounded-2xl p-6 md:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50 max-w-md mx-4">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="font-oswald text-xl font-bold text-white mb-2">
                  ¿Eliminar evento?
                </h3>
                <p className="font-montserrat text-text">
                  Esta acción no se puede deshacer. El evento <span className="font-semibold text-white">"{evento.titulo}"</span> será eliminado permanentemente.
                </p>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleCancelDelete}
                  className="flex-1 bg-background border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje de éxito de eliminación */}
      {showDeleteSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-red-500/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
              <div>
                <h3 className="font-oswald text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                  ¡Evento eliminado exitosamente!
                </h3>
                <p className="font-montserrat text-white/90 animate-in slide-in-from-right-4 duration-500 delay-200">
                  El evento <span className="font-semibold">"{evento.titulo}"</span> ha sido eliminado.
                </p>
                <p className="font-montserrat text-white/80 text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                  Redirigiendo al listado de materiales...
                </p>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
              <div 
                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                style={{ width: `${deleteProgressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para deshabilitar interacciones durante modales */}
      {(showDeleteConfirm || showDeleteSuccess) && (
        <div className="fixed inset-0 bg-transparent z-40"></div>
      )}

      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button 
            onClick={handleBackToDashboard}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <button 
            onClick={handleBackToList}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
          >
            Eventos
          </button>
          <span className="text-text">/</span>
          <span className="text-white">{evento.titulo}</span>
        </nav>

        {/* Título y botones de acción */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-3xl font-bold text-white">{evento.titulo}</h1>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button 
              onClick={handleBackToList}
              className="flex items-center space-x-2 bg-background-grisclaro border border-gray-600 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background hover:text-white transition-all duration-300 hover:scale-105"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la lista</span>
            </button>
            
            <button 
              onClick={handleEditarEvento}
              className="bg-text-primary hover:bg-background-secondary text-white px-4 py-2 rounded-lg font-montserrat text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <Edit className="w-4 h-4" />
              <span>Editar evento</span>
            </button>
            
            <button 
              onClick={handleEliminarEvento}
              className="bg-transparent border border-red-500 text-red-500 px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              disabled={showDeleteConfirm || showDeleteSuccess}
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Información principal del evento */}
      <div className="bg-background-grisclaro rounded-xl p-8 border border-gray-600">
        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8 space-y-6 lg:space-y-0">
          {/* Imagen del evento */}
          <div className="flex-shrink-0">
            <div className="w-full lg:w-80 h-48 bg-background rounded-xl overflow-hidden">
              <img 
                src={evento.imagen} 
                alt={`Imagen de ${evento.titulo}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop&crop=center";
                }}
              />
            </div>
          </div>

          {/* Información principal */}
          <div className="flex-1 space-y-6">
            <div className="space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {/* Tipo de evento */}
                <span className="inline-flex px-3 py-1 text-sm font-semibold bg-red-600 text-white rounded-full">
                  Evento
                </span>
                
                {/* Estado del evento */}
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  evento.estado === 'Próximo' 
                    ? 'bg-background text-text border border-text-text' 
                    : evento.estado === 'En curso'
                    ? 'bg-background text-green-500 border border-green-500'
                    : evento.estado === 'Pasado'
                    ? 'bg-background text-text-primary border border-text-primary'
                    : 'bg-background text-text-alternative border border-text-alternative'
                }`}>
                  {evento.estado}
                </span>
                
                {/* Destacado */}
                {evento.destacado && (
                  <span className="inline-flex items-center px-3 py-1 text-sm font-semibold bg-yellow-500 text-black rounded-full">
                    <Star className="w-3 h-3 mr-1" />
                    Destacado
                  </span>
                )}
              </div>

              <p className="font-montserrat text-text">
                {evento.descripcionCompleta}
              </p>
            </div>

            {/* Detalles del evento en grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-text-primary" />
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Fecha:</span>
                    <p className="font-montserrat text-sm text-text">
                      {evento.fechaInicio}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-text-primary" />
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Horario:</span>
                    <p className="font-montserrat text-sm text-text">
                      {evento.horaInicio} hrs
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-text-primary" />
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Lugar:</span>
                    <p className="font-montserrat text-sm text-text">
                      {evento.lugar}
                    </p>
                    <p className="font-montserrat text-xs text-text">
                      {evento.direccion}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Building2 className="w-5 h-5 text-text-primary" />
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Organiza:</span>
                    <p className="font-montserrat text-sm text-text">
                      {evento.institucionOrganizadora}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="border-b border-gray-600">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('detalles')}
            className={`flex items-center space-x-2 py-4 border-b-2 font-montserrat text-sm font-medium transition-colors duration-300 ${
              activeTab === 'detalles'
                ? 'border-text-primary text-text-primary'
                : 'border-transparent text-text hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Detalles</span>
          </button>
        </nav>
      </div>

      {/* Contenido de las tabs */}
      <div className="space-y-6">
        {activeTab === 'detalles' && (
          <div className="space-y-8">
            {/* Información adicional */}
            <div className="bg-background-grisclaro rounded-xl p-6 border border-gray-600">
              <h3 className="font-oswald text-xl font-bold text-white mb-6">Información adicional</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Columna izquierda */}
                <div className="space-y-4">
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Modalidad:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.modalidad}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Requiere inscripción:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.requiereInscripcion ? 'Sí' : 'No'}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Es gratuito:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.esGratuito ? 'Sí' : 'No'}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Capacidad máxima:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.capacidadMaxima} personas
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Inscritos actuales:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.inscritosActuales} personas
                    </p>
                  </div>
                </div>

                {/* Columna derecha */}
                <div className="space-y-4">
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Autor:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.registradoPor}
                    </p>
                  </div>
                  
                  <div>
                    <span className="font-montserrat text-sm font-semibold text-white">Fecha de creación:</span>
                    <p className="font-montserrat text-sm text-text mt-1">
                      {evento.fechaCreacion}
                    </p>
                  </div>
                  
                  {evento.sitioWeb && (
                    <div>
                      <span className="font-montserrat text-sm font-semibold text-white">Sitio web:</span>
                      <p className="font-montserrat text-sm text-text-primary hover:text-text-alternative cursor-pointer mt-1">
                        {evento.sitioWeb}
                      </p>
                    </div>
                  )}
                  
                  {evento.contactoEmail && (
                    <div>
                      <span className="font-montserrat text-sm font-semibold text-white">Email de contacto:</span>
                      <p className="font-montserrat text-sm text-text mt-1">
                        {evento.contactoEmail}
                      </p>
                    </div>
                  )}
                  
                  {evento.contactoTelefono && (
                    <div>
                      <span className="font-montserrat text-sm font-semibold text-white">Teléfono de contacto:</span>
                      <p className="font-montserrat text-sm text-text mt-1">
                        {evento.contactoTelefono}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Sección de colaboradores si existe */}
              {(evento.colaboradores?.length > 0 || evento.coorganizadoras?.length > 0) && (
                <div className="mt-8 pt-6 border-t border-gray-600">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {evento.colaboradores?.length > 0 && (
                      <div>
                        <span className="font-montserrat text-sm font-semibold text-white">Colaboradores:</span>
                        <div className="mt-2 space-y-1">
                          {evento.colaboradores.map((colaborador, index) => (
                            <p key={index} className="font-montserrat text-sm text-text">
                              • {colaborador}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {evento.coorganizadoras?.length > 0 && (
                      <div>
                        <span className="font-montserrat text-sm font-semibold text-white">Co-organizadoras:</span>
                        <div className="mt-2 space-y-1">
                          {evento.coorganizadoras.map((coorganizadora, index) => (
                            <p key={index} className="font-montserrat text-sm text-text">
                              • {coorganizadora}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventoView;