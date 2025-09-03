"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input } from "@relume_io/relume-ui";
import { BiLogoFacebook, BiLogoGoogle, BiLogoApple } from "react-icons/bi";
import { FiEye, FiEyeOff } from "react-icons/fi"; // 👈 Importamos iconos

// Animación de éxito
const LoginSuccessAnimation = () => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-background rounded-2xl p-8 max-w-sm mx-4 text-center animate-in fade-in zoom-in duration-300">
      <div className="mb-4">
        <div className="w-16 h-16 bg-background-grisclaro rounded-full mx-auto flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-text-primary animate-in zoom-in duration-500 delay-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M5 13l4 4L19 7"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>
      <h2 className="font-oswald text-2xl font-bold text-text-primary mb-2">
        ¡Bienvenido de vuelta!
      </h2>
      <p className="font-montserrat text-text mb-4">
        Has iniciado sesión correctamente. Te estamos llevando al mapa...
      </p>
      <div className="w-full bg-background-grisclaro rounded-full h-2">
        <div
          className="bg-background-secondary h-2 rounded-full animate-pulse"
          style={{ animation: "progress 2s linear forwards" }}
        />
      </div>
    </div>
  </div>
);

export const Login8 = (props) => {
  const {
    logo,
    title,
    description,
    logInButton,
    inputPlaceholderEmail,
    inputPlaceholderPassword,
    socialLoginButtons,
    forgotPassword,
    signUpText,
    signUpLink,
    image,
    footerText,
  } = {
    ...Login8Defaults,
    ...props,
  };

  const navigate = useNavigate();

  // Estados
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👈 Nuevo estado

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) return;

    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));

      setShowSuccess(true);
      setTimeout(() => {
        navigate("/mapa");
      }, 2000);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  const handleSignUpClick = () => {
    navigate("/signup7");
  };

  return (
    <>
      <section id="relume">
        <div className="relative grid min-h-screen grid-cols-1 justify-center overflow-auto lg:grid-cols-2 bg-background">
          <div className="absolute left-0 right-0 top-0 z-10 flex h-16 items-center justify-center px-[5%] md:h-18 lg:justify-between">
            <a href={logo.url}>
              <img src={logo.src} alt={logo.alt} />
            </a>
          </div>

          <div className="relative mx-[5vw] flex items-center justify-center pb-16 pt-20 md:pb-20 md:pt-24 lg:py-20">
            <div className="mx-auto w-full max-w-sm">
              <div className="mb-8 text-center md:mb-10 lg:mb-12">
                <h1 className="font-oswald b-5 text-5xl text-text-primary font-bold leading-[1.2] md:mb-6 md:text-7xl lg:text-8xl">
                  {title}
                </h1>
                <p className="md:text-md font-montserrat font-medium text-text">
                  {description}
                </p>
              </div>

              <form className="grid gap-4" onSubmit={handleSubmit}>
                <Input
                  type="email"
                  id="email"
                  placeholder={inputPlaceholderEmail}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="bg-background-grisclaro rounded-lg border-background font-montserrat font-medium text-text placeholder-text/60 hover:text-text-primary disabled:opacity-50"
                />

                {/* Campo de contraseña con icono 👁 */}
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder={inputPlaceholderPassword}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    className="bg-background-grisclaro rounded-lg border-background font-montserrat font-medium text-text placeholder-text/60 hover:text-text-primary disabled:opacity-50 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-text/70 hover:text-text-primary"
                  >
                    {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                  </button>
                </div>

                <Button
                  type="submit"
                  variant={logInButton.variant}
                  size={logInButton.size}
                  iconLeft={logInButton.iconLeft}
                  iconRight={logInButton.iconRight}
                  disabled={isSubmitting}
                  className="bg-background-secondary rounded-lg font-oswald font-bold hover:bg-background-alternative text-text disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Iniciando sesión...
                    </>
                  ) : (
                    logInButton.title
                  )}
                </Button>

                <div className="my-3 h-px w-full bg-background-grisclaro md:my-4" />

                {socialLoginButtons.map((button, index) => (
                  <Button
                    key={index}
                    {...button}
                    disabled={isSubmitting}
                    className="bg-background-grisclaro rounded-lg border-background font-montserrat text-text hover:bg-neutral-dark gap-x-3 disabled:opacity-50"
                  >
                    {button.title}
                  </Button>
                ))}
              </form>

              <div className="mt-5 w-full text-center text-text-primary md:mt-6">
                <Link to={forgotPassword.url} className="underline font-montserrat">
                  {forgotPassword.text}
                </Link>
              </div>

              <div className="mt-3 flex w-full justify-center gap-x-1 text-text text-center md:mt-4">
                <p>{signUpText}</p>
                <button
                  onClick={handleSignUpClick}
                  className="text-text-primary underline bg-transparent border-0 cursor-pointer font-inherit"
                >
                  {signUpLink.text}
                </button>
              </div>
            </div>
          </div>

          <div className="hidden bg-background-secondary lg:block">
            <img src={image.src} alt={image.alt} className="size-full object-cover" />
          </div>

          <footer className="absolute bottom-0 left-0 right-0 flex h-16 items-center justify-center px-[5%] md:h-18 md:justify-start">
            <p className="text-sm text-text">{footerText}</p>
          </footer>
        </div>
      </section>

      {showSuccess && <LoginSuccessAnimation />}

      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </>
  );
};

export const Login8Defaults = {
  logo: { url: "#", src: "https://d22po4pjz3o32e.cloudfront.net/logo-image.svg", alt: "Logo text" },
  title: "INICIA SESIÓN",
  description: "Lorem ipsum dolor sit amet adipiscing elit.",
  logInButton: { title: "INICIAR SESIÓN" },
  inputPlaceholderEmail: "Email",
  inputPlaceholderPassword: "Password",
  socialLoginButtons: [
    { variant: "secondary", title: "Log in with Google", iconLeft: <BiLogoGoogle className="size-6" /> },
    { variant: "secondary", title: "Log in with Facebook", iconLeft: <BiLogoFacebook className="size-6" /> },
    { variant: "secondary", title: "Log in with Apple", iconLeft: <BiLogoApple className="size-6" /> },
  ],
  forgotPassword: { text: "¿Olvidaste tu contraseña?", url: "/forgot-password" },
  signUpText: "¿No tienes cuenta aún?",
  signUpLink: { text: "Regístrate aquí", url: "#" },
  image: { src: "/assets/login.png", alt: "Relume placeholder image" },
  footerText: "© 2024 Relume",
};
