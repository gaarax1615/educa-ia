"use client";

import { Button, useMediaQuery } from "@relume_io/relume-ui";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { RxChevronDown } from "react-icons/rx";
import { User, LogOut } from "lucide-react";
import clsx from "clsx";

const useNavbarLog = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");
  const location = useLocation();
  
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  const openOnMobileUserDropdown = () => {
    setIsUserDropdownOpen((prev) => !prev);
  };
  
  const openOnDesktopUserDropdown = () => {
    !isMobile && setIsUserDropdownOpen(true);
  };
  
  const closeOnDesktopUserDropdown = () => {
    !isMobile && setIsUserDropdownOpen(false);
  };

  const openLogoutModal = () => {
    setIsLogoutModalOpen(true);
    setIsUserDropdownOpen(false);
  };

  const closeLogoutModal = () => {
    setIsLogoutModalOpen(false);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getMobileOverlayClassNames = clsx(
    "fixed inset-0 z-40 bg-black lg:hidden",
    {
      block: isMobileMenuOpen,
      hidden: !isMobileMenuOpen,
    },
  );
  
  const NavbarWrapper = isMobile ? motion.div : "div";
  const animateMobileMenu = isMobileMenuOpen ? "open" : "close";
  const animateUserDropdownMenu = isUserDropdownOpen ? "open" : "close";
  const animateUserDropdownMenuIcon = isUserDropdownOpen ? "rotated" : "initial";
  
  return {
    toggleMobileMenu,
    openOnDesktopUserDropdown,
    closeOnDesktopUserDropdown,
    openOnMobileUserDropdown,
    openLogoutModal,
    closeLogoutModal,
    closeMobileMenu,
    getMobileOverlayClassNames,
    animateMobileMenu,
    animateUserDropdownMenu,
    animateUserDropdownMenuIcon,
    NavbarWrapper,
    location,
    isLogoutModalOpen,
    isMobileMenuOpen
  };
};

export function NavbarLog({ 
  username = "Usuario", 
  profileImage = null,
  menuItems = [],
  currentSection = '',
  onNavigateToSection = () => {},
  onToggleMobileMenu = () => {},
  isMobileMenuOpen = false,
  onCloseMobileMenu = () => {}
}) {
  const useActive = useNavbarLog();

  const handleLogout = () => {
    useActive.closeLogoutModal();
    window.location.href = '/';
  };

  const handleProfileClick = () => {
    window.location.href = '/persona';
  };

  return (
    <>
      <section
        id="navbar-log"
        className="fixed top-0 left-0 w-full z-[999] bg-background-primary px-[5%] md:min-h-18"
      >
        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden flex items-center justify-between min-h-16">
          {/* Hamburger menu button - Left */}
          <button
            className="flex size-12 flex-col justify-center"
            onClick={onToggleMobileMenu}
          >
            <span className="my-[3px] h-0.5 w-6 bg-text-primary" />
            <span className="my-[3px] h-0.5 w-6 bg-text-primary" />
            <span className="my-[3px] h-0.5 w-6 bg-text-primary" />
          </button>

          {/* Logo - Center */}
          <Link to="/" className="flex flex-shrink-0 items-center no-underline">
            <img
              src="/assets/logo.png"
              alt="Logo"
              className="h-8 w-auto"
            />
          </Link>

          {/* Profile Picture - Right */}
          <button
            className="flex items-center p-2 rounded-lg hover:bg-background-grisclaro transition-colors"
            onClick={useActive.openLogoutModal}
          >
            <div className="w-8 h-8 bg-text-primary rounded-full flex items-center justify-center">
              {profileImage ? (
                <img src={profileImage} alt="Perfil" className="w-full h-full rounded-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-white" />
              )}
            </div>
          </button>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between min-h-16">
          {/* Logo - Left */}
          <Link to="/" className="flex flex-shrink-0 items-center no-underline">
            <img
              src="/assets/logo.png"
              alt="Logo"
              className="h-8 w-auto"
            />
          </Link>

          {/* User Menu - Right */}
          <div className="flex items-center justify-end">
            <div
              onMouseEnter={useActive.openOnDesktopUserDropdown}
              onMouseLeave={useActive.closeOnDesktopUserDropdown}
              className="relative"
            >
              <button
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-background-grisclaro transition-colors"
                onClick={useActive.openOnMobileUserDropdown}
              >
                <div className="w-8 h-8 bg-text-primary rounded-full flex items-center justify-center">
                  {profileImage ? (
                    <img src={profileImage} alt="Perfil" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                <span className="font-montserrat text-text font-medium">{username}</span>
                <motion.span
                  variants={{ rotated: { rotate: 180 }, initial: { rotate: 0 } }}
                  animate={useActive.animateUserDropdownMenuIcon}
                  transition={{ duration: 0.3 }}
                >
                  <RxChevronDown className="text-text" />
                </motion.span>
              </button>
              
              <AnimatePresence>
                <motion.div
                  variants={{
                    open: {
                      visibility: "visible",
                      opacity: 1,
                      display: "block",
                      y: 0,
                    },
                    close: {
                      visibility: "hidden",
                      opacity: 0,
                      display: "none",
                      y: "25%",
                    },
                  }}
                  animate={useActive.animateUserDropdownMenu}
                  initial="close"
                  exit="close"
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 z-50 bg-background-primary border border-border-primary rounded-lg p-2 min-w-48 shadow-lg"
                >
                  <button
                    onClick={handleProfileClick}
                    className="font-oswald w-full text-left px-4 py-3 text-text hover:text-text-primary hover:bg-background-grisclaro transition-colors rounded-lg flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    Ver perfil
                  </button>
                  
                  <hr className="border-border-primary my-1" />
                  
                  <button
                   onClick={useActive.openLogoutModal}
                    className="font-oswald w-full text-left px-4 py-3 text-red-500 hover:text-red-400 hover:bg-background-grisclaro transition-colors rounded-lg flex items-center gap-2"
                  >
                  <LogOut className="w-4 h-4" />
                  Cerrar sesión
                 </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer para evitar que el contenido se oculte debajo del navbar fijo */}
      <div className="h-16 md:h-18"></div>

      {/* Mobile Menu Overlay and Sidebar - REMOVIDO */}
      {/* El menú móvil ahora es manejado por el Dashboard */}

      {/* Modal de confirmación de logout */}
      <AnimatePresence>
        {useActive.isLogoutModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[9998]"
              onClick={useActive.closeLogoutModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            >
              <div className="bg-background-primary border border-border-primary rounded-lg p-6 max-w-md w-full shadow-2xl">
                <h3 className="font-oswald text-lg font-semibold text-text-primary mb-4">
                  Confirmar cierre de sesión
                </h3>
                <p className="font-montserrat text-text mb-6">
                  ¿Estás seguro de que quieres cerrar tu sesión?
                </p>
                <div className="flex gap-3 justify-end">
                  <Button
                    onClick={useActive.closeLogoutModal}
                    variant="outline"
                    className="font-oswald border-text text-text hover:bg-background-grisclaro"
                  >
                    Cancelar
                  </Button>
                  <button
                                      onClick={useActive.openLogoutModal}
                                      className="font-oswald w-full text-left px-4 py-3 text-red-500 hover:text-red-400 hover:bg-background-grisclaro transition-colors rounded-lg flex items-center gap-2"
                                    >
                                      <LogOut className="w-4 h-4" />
                                      Cerrar sesión
                                    </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
export default NavbarLog;