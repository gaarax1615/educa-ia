import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, Edit, Mail, User, Building2, UserCheck, Filter } from 'lucide-react';

export const Integrantes = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [filtroInstitucion, setFiltroInstitucion] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  
  // Datos simulados - estos vendrán del backend
  const integrantes = [
    {
      id: 1,
      nombre: "César Ortega Corral",
      email: "cesar.ortegac@uttijuana.edu.mx",
      institucion: "UTT",
      rol: "Administrador(a) de institución",
      estado: "Activo",
      emailConfirmado: true,
      tieneAcceso: true,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 2,
      nombre: "Mario Eduardo Donjuán Carreño",
      email: "mario.donjuan@uteq.edu.mx",
      institucion: "UTEQ",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 3,
      nombre: "Angel Arturo Pech Che",
      email: "angel.pech@upy.edu.mx",
      institucion: "UPY",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 4,
      nombre: "Jaime Camacho",
      email: "jcamachoe@comunidad.unam.mx",
      institucion: "UNAM",
      rol: "Administrador(a) de institución",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 5,
      nombre: "Andrés Molano",
      email: "andres.molano@universidad.edu.co",
      institucion: "Universidad Nacional",
      rol: "Investigador",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 6,
      nombre: "Omar Ugalde",
      email: "omar.ugalde@tec.mx",
      institucion: "Tecnológico de Monterrey",
      rol: "Coordinador",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 7,
      nombre: "Lázaro Bustio Martínez",
      email: "lazaro.bustio@universidad.cu",
      institucion: "Universidad de La Habana",
      rol: "Director",
      estado: "Pendiente",
      emailConfirmado: false,
      tieneAcceso: false,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 8,
      nombre: "Dora Luz Almanza Ojeda",
      email: "dora.almanza@universidad.mx",
      institucion: "Universidad de Guanajuato",
      rol: "Investigadora Senior",
      estado: "Activo",
      emailConfirmado: true,
      tieneAcceso: true,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face"
    }
  ];

  // Filtrar integrantes
  const filteredIntegrantes = integrantes.filter(integrante => {
    const matchesSearch = integrante.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integrante.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integrante.institucion.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTipo = filtroTipo === 'todos' || integrante.rol.toLowerCase().includes(filtroTipo.toLowerCase());
    const matchesInstitucion = filtroInstitucion === 'todas' || integrante.institucion === filtroInstitucion;
    const matchesEstado = filtroEstado === 'todos' || integrante.estado.toLowerCase() === filtroEstado.toLowerCase();
    
    return matchesSearch && matchesTipo && matchesInstitucion && matchesEstado;
  });

  // Funciones de navegación
  const handleViewIntegrante = (id) => {
    navigate(`/dashboard/integrantes/${id}`);
  };

  const handleEditIntegrante = (id) => {
    navigate(`/dashboard/integrantes/${id}/editar`);
  };

  const handleNewIntegrante = () => {
    navigate('/dashboard/integrantes/nuevo');
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

  const IntegranteCard = ({ integrante }) => (
    <div className="group bg-background-grisclaro rounded-xl shadow-xl p-8 border border-gray-600 hover:border-text-primary/50 hover:shadow-2xl transition-all duration-300 ease-out transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
      {/* Fondo degradado sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-text-primary/5 via-transparent to-text-alternative/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Estado badge - posicionado absolutamente */}
      <div className="absolute top-4 right-4 z-10">
        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${
          integrante.estado === 'Activo' 
            ? 'bg-background border border-background-secondary text-text-primary' 
            : 'bg-background border border-background-alternative text-text-alternative'
        }`}>
          {integrante.estado}
        </span>
      </div>

      {/* Avatar centrado */}
      <div className="flex flex-col items-center text-center mb-6 relative z-10">
        <div className="w-20 h-20 bg-background rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300 shadow-lg mb-4">
          <img 
            src={integrante.avatar} 
            alt={`Avatar de ${integrante.nombre}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
            }}
          />
        </div>

        {/* Nombre y email */}
        <h3 className="font-oswald text-xl font-bold text-white group-hover:text-text-primary transition-colors duration-300 leading-tight mb-1">
          {integrante.nombre}
        </h3>
        <p className="font-montserrat text-sm text-text-alternative group-hover:text-white transition-colors duration-300 mb-3">
          {integrante.email}
        </p>
      </div>

      {/* Información institucional */}
      <div className="space-y-3 mb-6 relative z-10">
        <div className="flex items-center justify-center space-x-2">
          <Building2 className="w-4 h-4 text-text-primary" />
          <span className="font-montserrat text-sm font-bold text-white group-hover:text-text-primary transition-colors duration-300">
            {integrante.institucion}
          </span>
        </div>
        
        {/* Rol como badge */}
        <div className="flex justify-center">
          <span className="inline-flex items-center px-4 py-2 text-sm font-medium bg-text-primary text-white rounded-full shadow-sm group-hover:bg-text-primary/80 transition-colors duration-300">
            <UserCheck className="w-4 h-4 mr-2" />
            {integrante.rol}
          </span>
        </div>

        {/* Estados de confirmación */}
        <div className="flex justify-center space-x-3 pt-3">
          <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${
            integrante.emailConfirmado 
              ? 'bg-background-secondary text-white' 
              : 'bg-background text-text-primary'
          }`}>
             {integrante.emailConfirmado ? 'Email confirmado' : 'Email no confirmado'}
          </span>
          
          <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${
            integrante.tieneAcceso 
              ? 'bg-background-secondary text-white' 
              : 'bg-background text-text-primary'
          }`}>
            {integrante.tieneAcceso ? 'Con acceso' : 'Sin acceso'}
          </span>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="flex space-x-3 relative z-10">
        <button 
          onClick={() => handleViewIntegrante(integrante.id)}
          className="flex items-center space-x-2 bg-transparent border border-text-primary text-text-primary px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-text-primary hover:text-white hover:shadow-lg transition-all duration-300 flex-1 justify-center group-hover:scale-105"
        >
          <Eye className="w-4 h-4" />
          <span>Ver perfil</span>
        </button>
        
        <button 
          onClick={() => handleEditIntegrante(integrante.id)}
          className="flex items-center space-x-2 bg-background border border-gray-500 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white hover:shadow-lg transition-all duration-300 flex-1 justify-center group-hover:scale-105"
        >
          <Edit className="w-4 h-4" />
          <span>Editar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-montserrat">
          <button 
            onClick={handleBreadcrumbHome}
            className="text-text-primary hover:text-text-alternative transition-colors duration-300"
          >
            Inicio
          </button>
          <span className="text-text">/</span>
          <span className="text-white">Integrantes</span>
        </nav>

        {/* Título y búsqueda */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-3xl font-bold text-white">Gestión de Integrantes</h1>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Buscador */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por nombre o correo"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-80 bg-background-grisclaro border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
              />
            </div>
            
            {/* Botón Nuevo Integrante */}
            <button 
              onClick={handleNewIntegrante}
              className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo integrante</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-gradient-to-r from-text-primary/20 via-text-primary/10 to-text-alternative/20 rounded-2xl p-8 border border-text-primary/30 hover:border-text-primary/50 transition-all duration-500 hover:shadow-large transform hover:scale-[1.02]">
        <div className="flex items-center space-x-3 mb-4">
          <Filter className="w-5 h-5 text-text" />
          <h2 className="font-oswald text-lg font-semibold text-white">Filtros</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Filtro por tipo */}
          <div className="space-y-2">
            <label className="block font-montserrat text-sm font-medium text-white">Todos los tipos</label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-red-400/80 focus:ring-1 focus:ring-red-400/50 transition-all duration-300 backdrop-blur-sm"
            >
              <option value="todos">-- Todos los tipos --</option>
              <option value="administrador">Administrador de institución</option>
              <option value="investigador">Investigador</option>
              <option value="coordinador">Coordinador</option>
              <option value="director">Director</option>
            </select>
          </div>

          {/* Filtro por institución */}
          <div className="space-y-2">
            <label className="block font-montserrat text-sm font-medium text-white">Todas las instituciones</label>
            <select
              value={filtroInstitucion}
              onChange={(e) => setFiltroInstitucion(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-red-400/80 focus:ring-1 focus:ring-red-400/50 transition-all duration-300 backdrop-blur-sm"
            >
              <option value="todas">-- Todas las instituciones --</option>
              <option value="UTT">UTT</option>
              <option value="UTEQ">UTEQ</option>
              <option value="UPY">UPY</option>
              <option value="UNAM">UNAM</option>
              <option value="Universidad Nacional">Universidad Nacional</option>
              <option value="Tecnológico de Monterrey">Tecnológico de Monterrey</option>
              <option value="Universidad de La Habana">Universidad de La Habana</option>
              <option value="Universidad de Guanajuato">Universidad de Guanajuato</option>
            </select>
          </div>

          {/* Filtro por estado */}
          <div className="space-y-2">
            <label className="block font-montserrat text-sm font-medium text-white">Todos los estados</label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full bg-background/30 border border-gray-600/50 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-red-400/80 focus:ring-1 focus:ring-red-400/50 transition-all duration-300 backdrop-blur-sm"
            >
              <option value="todos">-- Todos los estados --</option>
              <option value="activo">Activo</option>
              <option value="pendiente">Pendiente</option>
              <option value="inactivo">Inactivo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de integrantes */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {filteredIntegrantes.length > 0 ? (
          filteredIntegrantes.map((integrante) => (
            <IntegranteCard key={integrante.id} integrante={integrante} />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-16 space-y-4">
            <div className="w-20 h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-text opacity-50" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-oswald text-xl font-semibold text-white">
                No se encontraron integrantes
              </h3>
              <p className="font-montserrat text-text">
                {searchTerm 
                  ? `No hay resultados para "${searchTerm}"`
                  : "No hay integrantes registrados"}
              </p>
            </div>
            {!searchTerm && (
              <button 
                onClick={handleNewIntegrante}
                className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Agregar primer integrante</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer con información */}
      {filteredIntegrantes.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-background-grisclaro rounded-lg border border-gray-600">
          <p className="font-montserrat text-text text-sm">
            Mostrando {filteredIntegrantes.length} de {integrantes.length} integrantes
          </p>
          <div className="flex items-center space-x-4 text-sm font-montserrat">
            <span className="text-text">
              Activos: {integrantes.filter(i => i.estado === 'Activo').length}
            </span>
            <span className="text-text">
              Pendientes: {integrantes.filter(i => i.estado === 'Pendiente').length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Integrantes;