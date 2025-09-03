"use client";

import { Button, Input, Label } from "@relume_io/relume-ui";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShow, BiHide, BiCheck, BiX } from "react-icons/bi";

const useResetPasswordForm = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Validación de requisitos de contraseña
  const passwordRequirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const isPasswordValid = Object.values(passwordRequirements).every(req => req);
  const passwordsMatch = password === confirmPassword && password !== "";

  const handleSetPassword = (e) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: "" }));
    }
  };

  const handleSetConfirmPassword = (e) => {
    setConfirmPassword(e.target.value);
    if (errors.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: "" }));
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = "La contraseña es requerida";
    } else if (!isPasswordValid) {
      newErrors.password = "La contraseña no cumple con los requisitos";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Por favor confirma tu contraseña";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simular llamada a API para restablecer contraseña
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Contraseña restablecida:", { password });
      
      // Mostrar animación de éxito
      setShowSuccess(true);
      
      // Redirigir al login después de 3 segundos
      setTimeout(() => {
        navigate("/login8");
      }, 3000);
      
    } catch (error) {
      console.error("Error al restablecer contraseña:", error);
      setErrors({ general: "Ocurrió un error. Por favor intenta nuevamente." });
      setIsSubmitting(false);
    }
  };

  return {
    password,
    handleSetPassword,
    confirmPassword,
    handleSetConfirmPassword,
    showPassword,
    togglePasswordVisibility,
    showConfirmPassword,
    toggleConfirmPasswordVisibility,
    handleSubmit,
    isSubmitting,
    showSuccess,
    errors,
    passwordRequirements,
    isPasswordValid,
    passwordsMatch,
  };
};

// Componente de requisitos de contraseña
const PasswordRequirements = ({ requirements }) => (
  <div className="mt-3 p-3 bg-background-grisclaro/50 rounded-lg">
    <p className="font-montserrat text-xs text-text font-semibold mb-2">
      Requisitos de la contraseña:
    </p>
    <ul className="space-y-1">
      {[
        { key: 'minLength', text: 'Mínimo 8 caracteres' },
        { key: 'hasUpperCase', text: 'Al menos una mayúscula' },
        { key: 'hasLowerCase', text: 'Al menos una minúscula' },
        { key: 'hasNumber', text: 'Al menos un número' },
        { key: 'hasSpecial', text: 'Al menos un carácter especial' },
      ].map(({ key, text }) => (
        <li key={key} className="flex items-center gap-2 font-montserrat text-xs">
          {requirements[key] ? (
            <BiCheck className="size-4 text-text-alternative" />
          ) : (
            <BiX className="size-4 text-text/40" />
          )}
          <span className={requirements[key] ? 'text-text-alternative' : 'text-text/60'}>
            {text}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

// Componente de animación de éxito
const ResetPasswordSuccessAnimation = () => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-background rounded-2xl p-8 max-w-md mx-4 text-center animate-in fade-in zoom-in duration-300">
      <div className="mb-4">
        {/* Icono de candado desbloqueado */}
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
              d="M8 11V7a4 4 0 118 0m-4 8v2m-2 4h4"
              className="animate-pulse"
            />
            <rect 
              x="5" 
              y="11" 
              width="14" 
              height="10" 
              rx="2" 
              strokeWidth="2"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>
      <h2 className="font-oswald text-2xl font-bold text-text-primary mb-3">
        ¡Contraseña Restablecida!
      </h2>
      <p className="font-montserrat text-text mb-6">
        Tu contraseña ha sido actualizada exitosamente. Ahora puedes iniciar sesión con tu nueva contraseña.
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

export function ResetPassword() {
  const formState = useResetPasswordForm();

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
              <Link to="/login8" className="font-montserrat text-text hover:text-text-primary transition-colors duration-200">
                Ir al login
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8 text-center md:mb-10 lg:mb-12">
              <h1 className="font-oswald text-text-primary mb-5 text-4xl font-bold leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl">
                NUEVA CONTRASEÑA
              </h1>
              <p className="font-montserrat font-medium text-text md:text-md">
                Crea una contraseña segura para tu cuenta 🔐
              </p>
            </div>

            <form className="grid grid-cols-1 gap-4" onSubmit={formState.handleSubmit}>
              <div className="grid grid-cols-1">
                <Label htmlFor="password" className="font-montserrat text-text-primary mb-2">
                  Nueva contraseña:
                </Label>
                <div className="relative">
                  <Input 
                    type={formState.showPassword ? "text" : "password"}
                    id="password" 
                    required={true}
                    value={formState.password}
                    onChange={formState.handleSetPassword}
                    disabled={formState.isSubmitting}
                    placeholder="Ingresa tu nueva contraseña" 
                    className="font-montserrat px-4 py-3 pr-12 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 disabled:opacity-50 w-full"
                  />
                  <button
                    type="button"
                    onClick={formState.togglePasswordVisibility}
                    disabled={formState.isSubmitting}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text/60 hover:text-text-primary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formState.showPassword ? (
                      <BiHide className="size-5" />
                    ) : (
                      <BiShow className="size-5" />
                    )}
                  </button>
                </div>
                {formState.errors.password && (
                  <p className="mt-2 text-sm text-red-500 font-montserrat">
                    {formState.errors.password}
                  </p>
                )}
                {formState.password && (
                  <PasswordRequirements requirements={formState.passwordRequirements} />
                )}
              </div>

              <div className="grid grid-cols-1">
                <Label htmlFor="confirmPassword" className="font-montserrat text-text-primary mb-2">
                  Confirmar contraseña:
                </Label>
                <div className="relative">
                  <Input 
                    type={formState.showConfirmPassword ? "text" : "password"}
                    id="confirmPassword" 
                    required={true}
                    value={formState.confirmPassword}
                    onChange={formState.handleSetConfirmPassword}
                    disabled={formState.isSubmitting}
                    placeholder="Confirma tu nueva contraseña" 
                    className="font-montserrat px-4 py-3 pr-12 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 disabled:opacity-50 w-full"
                  />
                  <button
                    type="button"
                    onClick={formState.toggleConfirmPasswordVisibility}
                    disabled={formState.isSubmitting}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text/60 hover:text-text-primary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formState.showConfirmPassword ? (
                      <BiHide className="size-5" />
                    ) : (
                      <BiShow className="size-5" />
                    )}
                  </button>
                </div>
                {formState.errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-500 font-montserrat">
                    {formState.errors.confirmPassword}
                  </p>
                )}
                {formState.confirmPassword && formState.password && (
                  <div className="mt-2 flex items-center gap-2">
                    {formState.passwordsMatch ? (
                      <>
                        <BiCheck className="size-4 text-text-alternative" />
                        <span className="font-montserrat text-xs text-text-alternative">
                          Las contraseñas coinciden
                        </span>
                      </>
                    ) : (
                      <>
                        <BiX className="size-4 text-red-500" />
                        <span className="font-montserrat text-xs text-red-500">
                          Las contraseñas no coinciden
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {formState.errors.general && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  <p className="font-montserrat text-sm">{formState.errors.general}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={formState.isSubmitting || !formState.isPasswordValid || !formState.passwordsMatch}
                variant={undefined}
                size={undefined}
                iconLeft={undefined}
                iconRight={undefined}
                className="bg-background-secondary rounded-lg font-oswald font-bold hover:bg-background-alternative text-text px-6 py-4 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
              >
                {formState.isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Restableciendo contraseña...
                  </>
                ) : (
                  "RESTABLECER CONTRASEÑA"
                )}
              </Button>

              <div className="mt-6 p-4 bg-background-grisclaro/30 rounded-lg">
                <p className="font-montserrat text-xs text-text/70 mb-2">
                  <strong>Consejos de seguridad:</strong>
                </p>
                <ul className="font-montserrat text-xs text-text/60 space-y-1">
                  <li>• No uses información personal en tu contraseña</li>
                  <li>• Evita contraseñas que hayas usado antes</li>
                  <li>• Considera usar un gestor de contraseñas</li>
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
      {formState.showSuccess && <ResetPasswordSuccessAnimation />}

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

export default ResetPassword;