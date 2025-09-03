import React, { useState, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, Menu, X, Home, Building2, Users, FileText, MessageCircle, Settings } from 'lucide-react';

import { NavbarLog } from '../components/NavbarLog'; // Importar el nuevo navbar

const Dashboard = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Determinar la sección activa basada en la URL
  const getCurrentSection = () => {
    const path = location.pathname;
    if (path === '/dashboard' || path === '/dashboard/') return 'inicio';
    const sections = path.split('/');
    return sections[2] || 'inicio'; // /dashboard/[seccion]
  };

  const currentSection = getCurrentSection();

  const menuItems = [
    {
      category: 'NAVEGACIÓN PRINCIPAL',
      items: [
        { id: 'inicio', name: 'Inicio', icon: <Home className="w-5 h-5 text-text-primary" /> },
        { id: 'instituciones', name: 'Instituciones', icon: <Building2 className="w-5 h-5  text-text-primary" /> },
        { id: 'integrantes', name: 'Integrantes', icon: <Users className="w-5 h-5 text-text-primary" /> }
      ]
    },
    {
      category: 'CONTENIDO',
      items: [
        { id: 'comunicacion', name: 'Comunicación', icon: <MessageCircle className="w-5 h-5 text-text-primary" /> },
        { id: 'materiales', name: 'Materiales', icon: <FileText className="w-5 h-5 text-text-primary" /> }
      ]
    },
    
    {
  category: 'CONFIGURACIÓN',
  items: [
    { id: 'Perfil', name: 'Editar Perfil', icon: <User className="w-5 h-5 text-text-primary" /> },
    { id: 'ConfGen', name: 'Configuracion General', icon: <Settings className="w-5 h-5 text-text-primary" /> }
  ]
}

  ];

  const filteredMenuItems = useMemo(() => {
    if (!searchTerm.trim()) {
      return menuItems;
    }

    const searchLower = searchTerm.toLowerCase().trim();
    
    return menuItems.map(category => {
      const categoryMatches = category.category.toLowerCase().includes(searchLower);
      const filteredItems = category.items.filter(item => 
        item.name.toLowerCase().includes(searchLower) ||
        item.id.toLowerCase().includes(searchLower)
      );

      if (categoryMatches || filteredItems.length > 0) {
        return {
          ...category,
          items: categoryMatches ? category.items : filteredItems
        };
      }
      
      return null;
    }).filter(Boolean);
  }, [searchTerm, menuItems]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    // Aquí puedes agregar lógica adicional como limpiar localStorage, cookies, etc.
    // localStorage.removeItem('authToken'); // Ejemplo
    navigate('/'); // Navegar a home usando React Router
  };

  const openLogoutModal = () => {
    setIsLogoutModalOpen(true);
  };

  const closeLogoutModal = () => {
    setIsLogoutModalOpen(false);
  };

  const handleProfileClick = () => {
    navigate('/persona'); 
  };

  const navigateToSection = (sectionId) => {
    navigate(`/dashboard/${sectionId}`);
  };

  return (
    <div className="min-h-screen bg-background text-white font-montserrat">
      {/* Navbar fijo en la parte superior */}
      <NavbarLog 
        username="Juan Pérez" 
        profileImage={null} // O pasa la URL de la imagen si existe
        menuItems={menuItems}
        currentSection={currentSection}
        onNavigateToSection={navigateToSection}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile/Tablet Layout */}
      <div className="lg:hidden">
        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

          {/* Mobile Sidebar Drawer - Fijo */}
          <div className={`
            fixed inset-y-0 left-0 w-80 bg-background z-50 transform transition-transform duration-300 ease-in-out flex flex-col
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            {/* Mobile Sidebar Header - Fijo */}
            <div className="p-4 border-b border-gray-700 flex items-center justify-between flex-shrink-0 mt-16">
              <h1 className="text-lg font-bold text-text-primary font-oswald">
                DASHBOARD
              </h1>
              <button 
                className="p-2 text-white hover:text-text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Search - Fijo */}
            <div className="p-4 border-b border-gray-700 flex-shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-primary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-background border border-gray-600 rounded-lg pl-10 pr-10 py-2 text-sm focus:outline-none focus:border-text-primary text-white"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchTerm && (
                <div className="mt-2 text-xs text-text">
                  {filteredMenuItems.reduce((total, category) => total + category.items.length, 0)} resultados encontrados
                </div>
              )}
            </div>

            {/* Mobile Menu Items - Con scroll */}
            <div className="flex-1 overflow-y-auto">
              <div className="pb-4">
                {filteredMenuItems.length === 0 ? (
                  <div className="px-4 py-8 text-center text-text">
                    <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No se encontraron resultados para "{searchTerm}"</p>
                  </div>
                ) : (
                  filteredMenuItems.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="mb-4">
                      <div className="px-4 py-2 text-xs font-semibold text-white bg-text-grisclaro mx-2 rounded font-oswald">
                        {category.category}
                      </div>
                      <div className="mt-2">
                        {category.items.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              navigateToSection(item.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center px-4 py-3 text-left hover:bg-background-grisclaro transition-colors text-white ${
                              currentSection === item.id ? 'bg-text-primary/20 border-r-2 border-text-primary' : ''
                            }`}
                          >
                            <span className="mr-3">{item.icon}</span>
                            <span className="flex-1">{item.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* 👈 ACTUALIZADO: Mobile Profile and Logout Buttons - Fijo en la parte inferior */}
            <div className="border-t border-gray-700 p-4 flex-shrink-0 space-y-3">
              <button 
                onClick={() => {
                  handleProfileClick();
                  setIsMobileMenuOpen(false); // Cerrar el menú móvil al navegar
                }}
                className="w-full flex items-center justify-center px-4 py-3 bg-background-grisclaro hover:bg-background hover:border hover:border-text-primary hover:text-text-primary transition-colors text-white rounded-lg font-oswald"
              >
                <User className="w-5 h-5 mr-2" />
                <span>Ver perfil</span>
              </button>
              
              <button 
                onClick={openLogoutModal}
                className="w-full flex items-center justify-center px-4 py-3 bg-red-600 hover:bg-red-700 transition-colors text-white rounded-lg font-oswald"
              >
                <span>Cerrar sesión</span>
              </button>
            </div>
          </div>

        {/* Mobile Top Header - Para abrir el sidebar móvil */}
        {/* Removido porque ahora el menú está en el navbar */}

        {/* Mobile Content Area - Con padding-top para compensar navbar */}
        <div className="pt-[73px] p-4 bg-background-grisclaro min-h-screen">
          <Outlet />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex min-h-screen">
        {/* Desktop Sidebar - Fijo */}
        <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-background transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-30`}>
          {/* Header - Fijo con espacio para el navbar */}
          <div className="p-4 border-b border-gray-700 h-[73px] flex items-center flex-shrink-0 mt-[73px]">
            <h1 className={`text-xl px-0 font-bold text-text-primary font-oswald ${isCollapsed ? 'text-center text-sm' : ''}`}>
              {isCollapsed ? '' : 'DASHBOARD'}
            </h1>
          </div>

          {/* Search - Fijo */}
          {!isCollapsed && (
            <div className="p-4 flex-shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-primary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-background-grisclaro border border-gray-600 rounded-lg pl-10 pr-10 py-2 text-sm focus:outline-none focus:border-text-primary text-white"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchTerm && (
                <div className="mt-2 text-xs text-text">
                  {filteredMenuItems.reduce((total, category) => total + category.items.length, 0)} resultados encontrados
                </div>
              )}
            </div>
          )}

          {/* Menu Items - Con scroll */}
          <div className="flex-1 overflow-y-auto">
            {filteredMenuItems.length === 0 && searchTerm ? (
              <div className="px-4 py-8 text-center text-text">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No se encontraron resultados</p>
                <p className="text-xs mt-1">para "{searchTerm}"</p>
              </div>
            ) : (
              filteredMenuItems.map((category, categoryIndex) => (
                <div key={categoryIndex} className="mb-6">
                  {!isCollapsed && (
                    <div className="px-4 py-2 text-xs font-semibold text-white bg-text-grisclaro mx-2 rounded font-oswald">
                      {category.category}
                    </div>
                  )}
                  <div className="mt-2">
                    {category.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => navigateToSection(item.id)}
                        className={`w-full flex items-center px-4 py-3 text-left hover:bg-background-grisclaro transition-colors text-white ${
                          currentSection === item.id ? 'bg-text-primary/20 border-r-2 border-text-primary' : ''
                        }`}
                      >
                        <span className="mr-3">{item.icon}</span>
                        {!isCollapsed && (
                          <span className="flex-1 ">{item.name}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Collapse Button - Fijo */}
          <div className="border-t border-gray-700 p-4 flex-shrink-0">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center px-4 py-2 text-text hover:text-text-primary transition-colors"
            >
              <span className="text-sm">{isCollapsed ? '→' : '←'}</span>
              {!isCollapsed && <span className="ml-2 text-sm">Contraer</span>}
            </button>
          </div>
        </div>

        {/* Desktop Content */}
        <div className={`flex-1 ${isCollapsed ? 'ml-16' : 'ml-64'} transition-all duration-300`}>
          {/* Desktop Content Area - Con padding-top para compensar navbar fijo */}
          <div className="flex-1 p-6 bg-background-grisclaro pt-[97px] min-h-screen">
            <Outlet />
          </div>
        </div>
      </div>

      {/* 👈 ACTUALIZADO: Modal de confirmación de logout */}
      {isLogoutModalOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-[9998]"
            onClick={closeLogoutModal}
          />
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="bg-background-primary border border-gray-700 rounded-lg p-6 max-w-md w-full shadow-2xl">
              <h3 className="font-oswald text-lg font-semibold text-text-primary mb-4">
                Confirmar cierre de sesión
              </h3>
              <p className="font-montserrat text-text mb-6">
                ¿Estás seguro de que quieres cerrar tu sesión?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={closeLogoutModal}
                  className="font-oswald px-4 py-2 border border-gray-600 text-text hover:bg-background-grisclaro rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleLogout}
                  className="font-oswald px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;