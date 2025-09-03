"use client";

import { Button, Input, Label } from "@relume_io/relume-ui";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";

const useForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSetEmail = (e) => {
    setEmail(e.target.value);
    setError(""); // Limpiar error al escribir
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Validar que el email esté lleno
    if (!email) {
      setError("Por favor ingresa tu email");
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Por favor ingresa un email válido");
      return;
    }

    setIsSubmitting(true);
    setError("");
    
    try {
      // Simular llamada a API (reemplaza con tu lógica real)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Email de recuperación enviado a:", email);
      
      // Mostrar animación de éxito
      setShowSuccess(true);
      
      // Opcional: Redirigir al login después de 3 segundos
      setTimeout(() => {
        navigate("/login8");
      }, 3000);
      
    } catch (error) {
      console.error("Error al enviar email de recuperación:", error);
      setError("Ocurrió un error. Por favor intenta nuevamente.");
      setIsSubmitting(false);
    }
  };

  const handleBackToLogin = () => {
    navigate("/login8");
  };

  return {
    email,
    handleSetEmail,
    handleSubmit,
    isSubmitting,
    showSuccess,
    error,
    handleBackToLogin,
  };
};

// Componente de animación de éxito para recuperación de contraseña
const ForgotPasswordSuccessAnimation = ({ email }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-background rounded-2xl p-8 max-w-md mx-4 text-center animate-in fade-in zoom-in duration-300">
      <div className="mb-4">
        {/* Icono de email enviado */}
        <div className="w-20 h-20 bg-background-grisclaro rounded-full mx-auto flex items-center justify-center mb-4">
          <svg 
            className="w-10 h-10 text-text-primary animate-in zoom-in duration-500 delay-200" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>
      <h2 className="font-oswald text-2xl font-bold text-text-primary mb-3">
        ¡Email Enviado!
      </h2>
      <p className="font-montserrat text-text mb-2">
        Hemos enviado las instrucciones de recuperación a:
      </p>
      <p className="font-montserrat font-semibold text-text-primary mb-4">
        {email}
      </p>
      <p className="font-montserrat text-sm text-text/80 mb-6">
        Por favor revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
      </p>
      {/* Barra de progreso */}
      <div className="w-full bg-background-grisclaro rounded-full h-2">
        <div className="bg-background-secondary h-2 rounded-full" style={{
          animation: 'progress 3s linear forwards'
        }}></div>
      </div>
      <p className="font-montserrat text-xs text-text/60 mt-3">
        Redirigiendo al login...
      </p>
    </div>
  </div>
);

export function ForgotPassword() {
  const formState = useForgotPasswordForm();

  return (
    <>
      <section id="relume" className="px-[5%] bg-background">
        <div className="relative flex min-h-svh flex-col justify-center overflow-auto py-24 lg:py-20">
          <div className="absolute top-0 right-0 left-0 flex h-16 w-full items-center justify-between md:h-18">
            <Link to="/">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/logo-image.svg"
                alt="Logo text"
              />
            </Link>
            <div className="inline-flex gap-x-1">
              <button
                onClick={formState.handleBackToLogin}
                className="font-montserrat text-text hover:text-text-primary transition-colors duration-200 flex items-center gap-2"
              >
                <BiArrowBack className="size-4" />
                <span className="hidden md:inline">Volver al login</span>
              </button>
            </div>
          </div>
          
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8 text-center md:mb-10 lg:mb-12">
              <h1 className="font-oswald text-text-primary mb-5 text-4xl font-bold leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl">
                RECUPERA TU CONTRASEÑA
              </h1>
              <p className="font-montserrat font-medium text-text md:text-md">
                No te preocupes, te ayudaremos a recuperar el acceso a tu cuenta 🔑
              </p>
            </div>

            <div className="bg-background-grisclaro/50 rounded-lg p-4 mb-6">
              <p className="font-montserrat text-sm text-text">
                Ingresa tu dirección de email y te enviaremos un enlace para restablecer tu contraseña.
              </p>
            </div>

            <form className="grid grid-cols-1 gap-4" onSubmit={formState.handleSubmit}>
              <div className="grid grid-cols-1">
                <Label htmlFor="email" className="font-montserrat text-text-primary mb-2">
                  Email registrado:
                </Label>
                <Input 
                  type="email" 
                  id="email" 
                  required={true}
                  value={formState.email}
                  onChange={formState.handleSetEmail}
                  disabled={formState.isSubmitting}
                  placeholder="tu-email@ejemplo.com" 
                  className="font-montserrat px-4 py-3 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 disabled:opacity-50"
                />
                {formState.error && (
                  <p className="mt-2 text-sm text-red-500 font-montserrat">
                    {formState.error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={formState.isSubmitting || !formState.email}
                variant={undefined}
                size={undefined}
                iconLeft={undefined}
                iconRight={undefined}
                className="bg-background-secondary rounded-lg font-oswald font-bold hover:bg-background-alternative text-text px-6 py-4 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {formState.isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Enviando instrucciones...
                  </>
                ) : (
                  "ENVIAR INSTRUCCIONES"
                )}
              </Button>

              <div className="my-4 h-px w-full bg-background-grisclaro" />

              <div className="text-center space-y-3">
                <p className="font-montserrat text-text">
                  ¿Recordaste tu contraseña?
                </p>
                <Link 
                  to="/login8" 
                  className="inline-block font-montserrat font-semibold text-text-primary hover:text-text-secondary underline transition-colors duration-200"
                >
                  Volver a iniciar sesión
                </Link>
              </div>

              <div className="mt-6 p-4 bg-background-grisclaro/30 rounded-lg">
                <p className="font-montserrat text-xs text-text/70 mb-2">
                  <strong>¿No recibes el email?</strong>
                </p>
                <ul className="font-montserrat text-xs text-text/60 space-y-1">
                  <li>• Revisa tu carpeta de spam</li>
                  <li>• Verifica que el email sea correcto</li>
                  <li>• Espera unos minutos y vuelve a intentar</li>
                </ul>
              </div>
            </form>

            
          </div>

          <footer className="absolute right-0 bottom-0 left-0 flex h-16 w-full items-center justify-center md:h-18">
            <p className="text-sm text-text font-montserrat">© 2024 Relume</p>
          </footer>
        </div>
      </section>

      {/* Modal de éxito */}
      {formState.showSuccess && <ForgotPasswordSuccessAnimation email={formState.email} />}

      {/* Estilos CSS para la animación de la barra de progreso */}
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </>
  );
}

export default ForgotPassword;