import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, Edit, Mail, Users, Star, Building2 } from 'lucide-react';

export const Instituciones = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Datos simulados - estos vendrán del backend
  const instituciones = [
    {
      id: 1,
      nombre: "Benemérita Universidad Autónoma de Puebla",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center",
      email: "richard.torrealba@correo.buap.mx",
      usuarios: 1,
      iniciativas: 0,
      estado: "Inactiva"
    },
    {
      id: 2,
      nombre: "Centro de Enseñanza Técnica y Superior",
      logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&h=100&fit=crop&crop=center",
      email: "veronica.rojas@cetys.mx",
      usuarios: 3,
      iniciativas: 2,
      estado: "Activa"
    },
    {
      id: 3,
      nombre: "Instituto Tecnológico de Chihuahua",
      logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
      email: "info@itchihuahua.edu.mx",
      usuarios: 5,
      iniciativas: 8,
      estado: "Activa"
    }
  ];

  // Filtrar instituciones basándose en el término de búsqueda
  const filteredInstituciones = instituciones.filter(institucion =>
    institucion.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institucion.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Funciones de navegación
  const handleViewInstitucion = (id) => {
    navigate(`/dashboard/instituciones/${id}`);
  };

  const handleEditInstitucion = (id) => {
    navigate(`/dashboard/instituciones/${id}/editar`);
  };

  const handleNewInstitucion = () => {
    navigate('/dashboard/instituciones/nueva');
  };

  const handleBreadcrumbHome = () => {
    navigate('/dashboard');
  };

  const InstitucionCard = ({ institucion }) => (
    <div className="group bg-background-grisclaro rounded-xl shadow-medium p-6 border border-gray-600 hover:border-text-primary/50 hover:shadow-large transition-all duration-300 ease-out transform hover:scale-[1.02] hover:-translate-y-1">
      {/* Header con logo y estado */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-background rounded-xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
            <img 
              src={institucion.logo} 
              alt={`Logo de ${institucion.nombre}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'%3E%3C/path%3E%3Cpolyline points='9,22 9,12 15,12 15,22'%3E%3C/polyline%3E%3C/svg%3E";
              }}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-oswald text-lg font-bold text-white group-hover:text-text-primary transition-colors duration-300 leading-tight">
              {institucion.nombre}
            </h3>
          </div>
        </div>
        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
          institucion.estado === 'Activa' 
            ? 'bg-background border border-background-secondary text-text-primary'
            : 'bg-background border border-background-alternative text-text-alternative'
        }`}>
          {institucion.estado}
        </span>
      </div>

      {/* Información de contacto */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-3 text-text group-hover:text-white transition-colors duration-300">
          <Mail className="w-4 h-4 text-text-primary" />
          <span className="font-montserrat text-sm">{institucion.email}</span>
        </div>
        
        <div className="flex items-center space-x-3 text-text group-hover:text-white transition-colors duration-300">
          <Users className="w-4 h-4 text-text-primary" />
          <span className="font-montserrat text-sm">{institucion.usuarios} usuario(s)</span>
        </div>
        
        <div className="flex items-center space-x-3 text-text group-hover:text-white transition-colors duration-300">
          <Star className="w-4 h-4 text-text-primary" />
          <span className="font-montserrat text-sm">{institucion.iniciativas} iniciativas</span>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="flex space-x-3">
        <button 
          onClick={() => handleViewInstitucion(institucion.id)}
          className="flex items-center space-x-2 bg-transparent border border-text-primary text-text-primary px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-text-primary hover:text-white transition-all duration-300 flex-1 justify-center group-hover:scale-105"
        >
          <Eye className="w-4 h-4" />
          <span>Ver detalles</span>
        </button>
        
        <button 
          onClick={() => handleEditInstitucion(institucion.id)}
          className="flex items-center space-x-2 bg-background border border-gray-500 text-text px-4 py-2 rounded-lg font-montserrat text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex-1 justify-center group-hover:scale-105"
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
          <span className="text-white">Instituciones</span>
        </nav>

        {/* Título y búsqueda */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h1 className="font-oswald text-3xl font-bold text-white">Instituciones</h1>
          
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
            
            {/* Botón Nueva Institución */}
            <button 
              onClick={handleNewInstitucion}
              className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span>Nueva institución</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid de instituciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {filteredInstituciones.length > 0 ? (
          filteredInstituciones.map((institucion) => (
            <InstitucionCard key={institucion.id} institucion={institucion} />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-16 space-y-4">
            <div className="w-20 h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
              <Building2 className="w-10 h-10 text-text opacity-50" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-oswald text-xl font-semibold text-white">
                No se encontraron instituciones
              </h3>
              <p className="font-montserrat text-text">
                {searchTerm 
                  ? `No hay resultados para "${searchTerm}"`
                  : "No hay instituciones registradas"}
              </p>
            </div>
            {!searchTerm && (
              <button 
                onClick={handleNewInstitucion}
                className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Agregar primera institución</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer con información */}
      {filteredInstituciones.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-background-grisclaro rounded-lg border border-gray-600">
          <p className="font-montserrat text-text text-sm">
            Mostrando {filteredInstituciones.length} de {instituciones.length} instituciones
          </p>
          <div className="flex items-center space-x-4 text-sm font-montserrat">
            <span className="text-text">
              Total de usuarios: {instituciones.reduce((sum, inst) => sum + inst.usuarios, 0)}
            </span>
            <span className="text-text">
              Total de iniciativas: {instituciones.reduce((sum, inst) => sum + inst.iniciativas, 0)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Instituciones;