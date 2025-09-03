"use client";

import { Button, useMediaQuery } from "@relume_io/relume-ui";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { RxChevronDown } from "react-icons/rx";
import { RxExit } from "react-icons/rx";
import { Link, useLocation, useNavigate } from "react-router-dom";

const useRelume = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");
  const location = useLocation();
  
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const openOnMobileDropdownMenu = () => {
    setIsDropdownOpen((prev) => !prev);
  };
  const openOnDesktopDropdownMenu = () => {
    !isMobile && setIsDropdownOpen(true);
  };
  const closeOnDesktopDropdownMenu = () => {
    !isMobile && setIsDropdownOpen(false);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const animateMobileMenu = isMobileMenuOpen ? "open" : "close";
  const animateMobileMenuButtonSpan = isMobileMenuOpen
    ? ["open", "rotatePhase"]
    : "closed";
  const animateDropdownMenu = isDropdownOpen ? "open" : "close";
  const animateDropdownMenuIcon = isDropdownOpen ? "rotated" : "initial";
  
  return {
    toggleMobileMenu,
    openOnDesktopDropdownMenu,
    closeOnDesktopDropdownMenu,
    openOnMobileDropdownMenu,
    closeMobileMenu,
    animateMobileMenu,
    animateMobileMenuButtonSpan,
    animateDropdownMenu,
    animateDropdownMenuIcon,
    location
  };
};

export function NavbarHome() {
  const useActive = useRelume();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  // 👈 Datos del usuario (puedes obtenerlos de tu estado global/context)
  const user = {
    name: "Juan Pérez",
    avatar: "/assets/default-avatar.png" // Puedes usar una imagen por defecto o la del usuario
  };
  
  const isActiveLink = (path) => {
    return useActive.location.pathname === path;
  };

  const handleLogoutClick = (e) => {
    e.preventDefault();
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    useActive.closeMobileMenu();
    // Aquí puedes agregar la lógica de limpieza de sesión si es necesario
    // Por ejemplo: localStorage.removeItem('token'), clearUserData(), etc.
    navigate('/');
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <>
      <section
        id="relume"
        className="z-[999] flex w-full items-center bg-background-primary lg:min-h-18 lg:px-[5%]"
      >
        <div className="size-full lg:flex lg:items-center lg:justify-between">
          <div className="flex min-h-16 items-center justify-between px-[5%] md:min-h-18 lg:min-h-full lg:px-0">
            <Link to="/" onClick={useActive.closeMobileMenu} className="cursor-pointer">
              <img
                src="/assets/logo.png"
                alt="Logo"
                className="h-8 w-auto hover:opacity-80 transition-opacity"
              />
            </Link>
            <button
              className="-mr-2 flex size-12 flex-col items-center justify-center lg:hidden"
              onClick={useActive.toggleMobileMenu}
            >
              <motion.span
                className="my-[3px] h-0.5 w-6 bg-white"
                animate={useActive.animateMobileMenuButtonSpan}
                variants={{
                  open: { translateY: 8, transition: { delay: 0.1 } },
                  rotatePhase: { rotate: -45, transition: { delay: 0.2 } },
                  closed: {
                    translateY: 0,
                    rotate: 0,
                    transition: { duration: 0.2 },
                  },
                }}
              />
              <motion.span
                className="my-[3px] h-0.5 w-6 bg-white"
                animate={useActive.animateMobileMenu}
                variants={{
                  open: { width: 0, transition: { duration: 0.1 } },
                  closed: {
                    width: "1.5rem",
                    transition: { delay: 0.3, duration: 0.2 },
                  },
                }}
              />
              <motion.span
                className="my-[3px] h-0.5 w-6 bg-white"
                animate={useActive.animateMobileMenuButtonSpan}
                variants={{
                  open: { translateY: -8, transition: { delay: 0.1 } },
                  rotatePhase: { rotate: 45, transition: { delay: 0.2 } },
                  closed: {
                    translateY: 0,
                    rotate: 0,
                    transition: { duration: 0.2 },
                  },
                }}
              />
            </button>
          </div>
          <motion.div
            variants={{
              open: { height: "var(--height-open, 100dvh)" },
              close: { height: "var(--height-closed, 0)" },
            }}
            initial="close"
            exit="close"
            animate={useActive.animateMobileMenu}
            transition={{ duration: 0.4 }}
            className="overflow-hidden px-[5%] lg:flex lg:items-center lg:px-0 lg:[--height-closed:auto] lg:[--height-open:auto]"
          >
            <Link
              to="/acerca"
              onClick={useActive.closeMobileMenu}
              className={`font-oswald font-regular block py-3 text-md first:pt-7 lg:px-4 lg:py-2 lg:text-base first:lg:pt-2 rounded-lg ${
                isActiveLink('/acerca') 
                  ? 'bg-background-grisclaro text-text-alternative' 
                  : 'text-text-primary hover:bg-background-grisclaro hover:text-text-alternative'
              }`}
            >
              ACERCA
            </Link>
            
            <Link
              to="/red"
              onClick={useActive.closeMobileMenu}
              className={`font-oswald font-regular block py-3 text-md lg:px-4 lg:py-2 lg:text-base rounded-lg ${
                isActiveLink('/red') 
                  ? 'bg-background-grisclaro text-text-alternative' 
                  : 'text-text-primary hover:bg-background-grisclaro hover:text-text-alternative'
              }`}
            >
              LA RED
            </Link>
            
            <Link
              to="/mapa"
              onClick={useActive.closeMobileMenu}
              className={`font-oswald font-regular block py-3 text-md lg:px-4 lg:py-2 lg:text-base rounded-lg ${
                isActiveLink('/mapa') 
                  ? 'bg-background-grisclaro text-text-alternative' 
                  : 'text-text-primary hover:bg-background-grisclaro hover:text-text-alternative'
              }`}
            >
              MAPA
            </Link>
            
            <div
              onMouseEnter={useActive.openOnDesktopDropdownMenu}
              onMouseLeave={useActive.closeOnDesktopDropdownMenu}
            >
              <button
                className="font-oswald font-regular flex w-full items-center justify-between gap-2 py-3 text-left text-md lg:flex-none lg:justify-start lg:px-4 lg:py-2 lg:text-base text-text-primary hover:bg-background-grisclaro hover:text-text-alternative rounded-lg"
                onClick={useActive.openOnMobileDropdownMenu}
              >
                <span>CONTENIDO</span>
                <motion.span
                  variants={{ rotated: { rotate: 180 }, initial: { rotate: 0 } }}
                  animate={useActive.animateDropdownMenuIcon}
                  transition={{ duration: 0.3 }}
                >
                  <RxChevronDown />
                </motion.span>
              </button>
              <AnimatePresence>
                <motion.nav
                  variants={{
                    open: {
                      visibility: "visible",
                      opacity: "var(--opacity-open, 100%)",
                      display: "block",
                      y: 0,
                    },
                    close: {
                      visibility: "hidden",
                      opacity: "var(--opacity-close, 0)",
                      display: "none",
                      y: "var(--y-close, 0%)",
                    },
                  }}
                  animate={useActive.animateDropdownMenu}
                  initial="close"
                  exit="close"
                  transition={{ duration: 0.2 }}
                  className="font-oswald font-regular bg-background-primary lg:absolute lg:z-50 lg:border lg:border-border-primary lg:p-2 lg:[--y-close:25%]"
                >
                  <Link
                    to="/comunicacion"
                    onClick={useActive.closeMobileMenu}
                    className={`font-oswald font-regular block py-3 pl-[5%] text-md lg:px-4 lg:py-2 lg:text-base rounded-lg ${
                      isActiveLink('/comunicacion') 
                        ? 'bg-background-grisclaro text-text-alternative' 
                        : 'text-text-primary hover:bg-background-grisclaro hover:text-text-alternative'
                    }`}
                  >
                    Blog/Eventos
                  </Link>
                  <Link
                    to="/material"
                    onClick={useActive.closeMobileMenu}
                    className={`font-oswald font-regular block py-3 pl-[5%] text-md lg:px-4 lg:py-2 lg:text-base rounded-lg ${
                      isActiveLink('/material') 
                        ? 'bg-background-grisclaro text-text-alternative' 
                        : 'text-text-primary hover:bg-background-grisclaro hover:text-text-alternative'
                    }`}
                  >
                    Materiales
                  </Link>
                </motion.nav>
              </AnimatePresence>
            </div>
            
            {/* 👈 NUEVO: Perfil de usuario y cerrar sesión */}
            <div className="mt-6 flex flex-col items-center gap-4 lg:mt-0 lg:ml-4 lg:flex-row">
              {/* Botón de perfil con foto y nombre */}
              <Link
                to="/persona"
                onClick={useActive.closeMobileMenu}
                className="font-oswald font-regular flex w-full items-center gap-3 py-3 px-4 text-md lg:text-base text-text-primary hover:bg-background-grisclaro hover:text-text-alternative rounded-lg transition-all duration-200"
              >
                <img
                  src={user.avatar}
                  alt="Avatar"
                  className="w-8 h-8 rounded-full object-cover border-2 border-background-secondary"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiNkZGQiLz4KPHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxMyIgcj0iNSIgZmlsbD0iIzk5OSIvPgo8cGF0aCBkPSJNNiAyNmMwLTUuNTIzIDQuNDc3LTEwIDEwLTEwczEwIDQuNDc3IDEwIDEwdjFINnoiIGZpbGw9IiM5OTkiLz4KPC9zdmc+Cg==';
                  }}
                />
                <span>{user.name}</span>
              </Link>
              
              {/* Botón para cerrar sesión */}
              <button
                onClick={handleLogoutClick}
                className="font-oswald font-regular flex items-center gap-2 py-3 px-4 text-md lg:text-base text-text-primary hover:bg-background-grisclaro hover:text-text-alternative rounded-lg transition-all duration-200"
              >
                {/* En desktop solo muestra el icono, en mobile muestra el texto */}
                <span className="lg:hidden">CERRAR SESIÓN</span>
                <RxExit className="hidden lg:block w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal de confirmación */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-background-primary border border-border-primary rounded-lg p-6 max-w-sm mx-4">
            <h3 className="font-oswald font-semibold text-lg text-text-primary mb-4">
              Confirmar cierre de sesión
            </h3>
            <p className="text-text-primary mb-6">
              ¿Estás seguro de que quieres cerrar sesión?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={cancelLogout}
                className="px-4 py-2 text-text-primary hover:bg-background-grisclaro rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmLogout}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}