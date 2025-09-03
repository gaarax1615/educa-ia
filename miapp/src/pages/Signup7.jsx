"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BiLogoGoogle } from "react-icons/bi";
import { FiEye, FiEyeOff } from "react-icons/fi"; // 👈 iconos ver/ocultar

// Overlay de éxito (animación)
const SignupSuccessAnimation = () => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-background rounded-2xl p-8 max-w-sm mx-4 text-center animate-in fade-in zoom-in duration-300">
      <div className="mb-4">
        <div className="w-16 h-16 bg-background-grisclaro rounded-full mx-auto flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-text-primary animate-in zoom-in duration-500 delay-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" className="animate-pulse"/>
          </svg>
        </div>
      </div>
      <h2 className="font-oswald text-2xl font-bold text-text-primary mb-2">
        ¡Cuenta creada exitosamente!
      </h2>
      <p className="font-montserrat text-text mb-4">
        Te estamos llevando al inicio de sesión…
      </p>
      <div className="w-full bg-background-grisclaro rounded-full h-2">
        <div
          className="bg-background-secondary h-2 rounded-full"
          style={{ animation: "progress 2s linear forwards" }}
        />
      </div>
    </div>
  </div>
);

export const Signup7 = (props) => {
  const {
    logo,
    image,
    footerText,
  } = {
    ...Signup7Defaults,
    ...props,
  };

  const navigate = useNavigate();

  // Estados del formulario
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 ver/ocultar
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name || !email || !password) return;

    try {
      setIsSubmitting(true);
      // 👉 Aquí va tu llamada real a la API de registro:
      await new Promise((r) => setTimeout(r, 1000)); // simulación

      // Mostrar animación y redirigir a /login8
      setShowSuccess(true);
      setTimeout(() => {
        navigate("/login8");
      }, 2000);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  const handleLoginClick = () => {
    navigate("/login8");
  };

  return (
    <>
      <section id="relume">
        <div className="bg-background relative grid min-h-screen grid-cols-1 justify-center overflow-auto lg:grid-cols-2">
          <div className="absolute left-0 right-0 top-0 z-10 flex h-16 w-full items-center justify-center px-[5%] md:h-18 lg:justify-between">
            <a href={logo.url}>
              <img src={logo.src} alt={logo.alt} />
            </a>
          </div>

          <div className="relative mx-[5vw] flex items-center justify-center pb-16 pt-20 md:pb-20 md:pt-24 lg:py-20">
            <div className="container max-w-sm">
              <div className="container mb-6 max-w-lg text-center md:mb-8">
                <h1 className="font-oswald mb-5 text-6xl font-bold text-text-primary md:mb-6 md:text-7xl lg:text-8xl">
                  REGISTRARSE
                </h1>
                <p className="font-montserrat font-medium text-text md:text-md">
                  TE QUEREMOS DAR LA BIENVENIDA, INGRESA TUS DATOS AQUI.
                </p>
              </div>

              <form className="grid grid-cols-1 gap-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1">
                  <label htmlFor="name" className="font-montserrat font-medium mb-2 text-text-primary">
                    Nombre:
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    className="font-montserrat px-4 py-3 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 disabled:opacity-50"
                    required
                  />
                </div>

                <div className="grid grid-cols-1">
                  <label htmlFor="email" className="font-montserrat font-medium mb-2 text-text-primary">
                    Correo electrónico:
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className="font-montserrat px-4 py-3 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 disabled:opacity-50"
                    required
                  />
                </div>

                {/* Contraseña con icono 👁 para ver/ocultar */}
                <div className="grid grid-cols-1">
                  <label htmlFor="password" className="font-montserrat font-medium mb-2 text-text-primary">
                    Contraseña:
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isSubmitting}
                      className="font-montserrat w-full px-4 py-3 bg-background-grisclaro border-0 text-text placeholder-text/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-text-primary transition-all duration-200 pr-11 disabled:opacity-50"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center text-text/70 hover:text-text-primary"
                      aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    >
                      {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="font-oswald font-bold text-lg bg-background-secondary hover:bg-background-alternative text-text hover:text-background-primary px-6 py-4 rounded-lg transition-all duration-200 border-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Registrando…
                      </>
                    ) : (
                      "REGISTRARSE"
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    className="font-montserrat font-medium bg-text-grisclaro hover:bg-neutral-dark text-text px-6 py-4 rounded-lg transition-all duration-200 border-0 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    <BiLogoGoogle className="size-6" />
                    REGISTRARSE CON GOOGLE
                  </button>
                </div>
              </form>

              <div className="mt-5 inline-flex w-full items-center justify-center gap-x-1 text-center md:mt-6">
                <p className="font-montserrat text-text">¿Ya tienes cuenta?</p>
                <button
                  onClick={handleLoginClick}
                  className="font-montserrat underline text-text-primary hover:text-background-alternative transition-colors duration-200 bg-transparent border-0 cursor-pointer"
                >
                  Inicia sesión aquí
                </button>
              </div>
            </div>
          </div>

          <div className="hidden bg-background lg:block">
            <img src={image.src} alt={image.alt} className="size-full object-cover" />
          </div>

          <footer className="absolute bottom-0 left-0 right-0 flex h-16 items-center justify-center pr-[5%] md:h-18 lg:justify-start lg:px-[5%]">
            <p className="font-montserrat text-sm text-text">{footerText}</p>
          </footer>
        </div>
      </section>

      {/* Overlay de éxito */}
      {showSuccess && <SignupSuccessAnimation />}

      {/* Keyframes para la barra de progreso */}
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </>
  );
};

export const Signup7Defaults = {
  logo: {
    url: "#",
    src: "https://d22po4pjz3o32e.cloudfront.net/logo-image.svg",
    alt: "Logo text",
  },
  image: {
    src: "/assets/signup.png",
    alt: "Relume placeholder image",
  },
  footerText: "© 2024 Relume",
};

export default Signup7;
