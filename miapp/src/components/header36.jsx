import { Button } from "@relume_io/relume-ui";

export const Header36 = (props) => {
  const { heading, description, buttons, image } = {
    ...Header36Defaults,
    ...props,
  };

  return (
    <section
      id="relume"
      className="grid grid-cols-1 items-center gap-y-16 pt-16 md:pt-24 lg:grid-cols-2 lg:pt-0 bg-background"
    >
      <div className="mx-[5%] sm:max-w-md md:justify-self-start lg:ml-[5vw] lg:mr-20 lg:justify-self-end">
        <h1 className="font-oswald text-text-primary mb-5 text-6xl font-bold md:mb-6 md:text-9xl lg:text-10xl">{heading}</h1>
        <p className="font-montserrat text-text md:text-md">{description}</p>
        <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
          {buttons.map((button, index) => (
            <button 
              key={index} 
              className={`px-6 py-3 font-bold text-sm uppercase tracking-wide transition-all duration-200 ${
                button.variant === "secondary" 
                  ? "border-2 border-red-600 text-text-primary bg-transparent hover:bg-bg-secondary hover:text-white rounded-lg hover:border-text" 
                  : "bg-background-secondary  text-white hover:bg-background-alternative rounded-lg"
              }`}
            >
              {button.title}
            </button>
          ))}
        </div>
      </div>
      <div>
        <img
          src={image.src}
          alt={image.alt}
          className="w-full object-cover lg:h-screen lg:max-h-[60rem]"
        />
      </div>
    </section>
  );
};

export const Header36Defaults = {
  heading: "Medium length hero heading goes here",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  buttons: [
    { title: "DESCARGAR", variant: "primary" }, 
    { title: "LEER AHORA", variant: "secondary" }
  ],
  image: {
    src: "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg",
    alt: "Relume placeholder image",
  },
};