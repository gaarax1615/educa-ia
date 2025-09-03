import { useState, useEffect } from "react";
import { Button, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@relume_io/relume-ui";
import { BiLogoDribbble, BiLogoLinkedinSquare } from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";
import clsx from "clsx";

export const Team1 = ({ heading = "LA RED", description = "Breve descripción.", teamMembers = Team1Defaults.teamMembers, ...props }) => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <h2 className="font-oswald rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl text-text-primary">
            {heading}
          </h2>
          <p className="font-montserrat md:text-md text-text">{description}</p>
        </div>

        {/* Grid para desktop (md y superiores) */}
        <div className="hidden md:grid grid-cols-2 items-start justify-center gap-x-8 gap-y-12 md:gap-y-16 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <TeamMember key={index} member={member} />
          ))}
        </div>

        {/* Carrusel para móvil (menor a md) */}
        <div className="md:hidden">
          <Carousel
            setApi={setApi}
            opts={{
              loop: true,
              align: "center",
            }}
          >
            <CarouselContent className="ml-0">
              {teamMembers.map((member, index) => (
                <CarouselItem
                  key={index}
                  className="basis-[85%] pl-0 pr-4"
                >
                  <TeamMember member={member} />
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Controles del carrusel */}
            <div className="mt-12 flex items-center justify-between">
              <div className="flex w-full items-center justify-center">
                {teamMembers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => api?.scrollTo(index)}
                    className={clsx("mx-[3px] inline-block size-2 rounded-full transition-all duration-200", {
                      "bg-text-primary": current === index + 1,
                      "bg-neutral-light hover:bg-text-primary/50": current !== index + 1,
                    })}
                  />
                ))}
              </div>
              <div className="flex items-center justify-end gap-2 ml-4">
                <CarouselPrevious className="static right-0 top-0 size-10 -translate-y-0 bg-background-grisclaro border-border-tertiary hover:border-text-primary hover:bg-text-primary/10 transition-all duration-200" />
                <CarouselNext className="static right-0 top-0 size-10 -translate-y-0 bg-background-grisclaro border-border-tertiary hover:border-text-primary hover:bg-text-primary/10 transition-all duration-200" />
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

const TeamMember = ({ member }) => {
  const handleMemberClick = () => {
    if (member.type === 'persona') {
      window.location.href = '/persona';
    } else if (member.type === 'organizacion') {
      window.location.href = '/organizacion';
    }
  };

  return (
    <div className="flex flex-col text-center cursor-pointer group" onClick={handleMemberClick}>
      <div className="rb-5 mb-5 flex w-full items-center justify-center md:mb-6">
        <img
          src={member.image.src}
          alt={member.image.alt}
          className="size-32 min-h-32 min-w-32 rounded-full object-cover md:size-36 lg:size-40 group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mb-3 md:mb-4">
        <h5 className="font-montserrat text-md font-semibold md:text-lg text-text-primary group-hover:text-text-primary/80 transition-colors">{member.name}</h5>
        <h6 className="font-montserrat md:text-md text-text">{member.jobTitle}</h6>
        <span className="inline-block mt-1 text-xs px-2 py-1 rounded-full bg-text-primary/10 text-text-primary font-medium">
          {member.type === 'persona' ? 'Persona' : 'Organización'}
        </span>
      </div>
      <p className="font-montserrat text-text">{member.description}</p>
      <div className="mt-6 grid grid-flow-col grid-cols-[max-content] gap-4 self-center">
        {member.socialLinks.map((link, index) => (
          <a 
            key={index} 
            href={link.href} 
            className="text-text hover:text-text-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export const Team1Defaults = {
  teamMembers: [
    {
      type: 'persona',
      image: {
        src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        alt: "Carlos Mendoza",
      },
      name: "Carlos Mendoza",
      jobTitle: "Desarrollador Full Stack",
      description:
        "Especialista en React y Node.js con más de 8 años de experiencia desarrollando aplicaciones web escalables.",
      socialLinks: [
        { href: "https://linkedin.com/in/carlosmendoza", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/carlosmendoza", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/carlosmendoza", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'organizacion',
      image: {
        src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop",
        alt: "TechHub Innovation",
      },
      name: "TechHub Innovation",
      jobTitle: "Aceleradora de Startups",
      description:
        "Organización líder en el apoyo y financiamiento de startups tecnológicas en América Latina.",
      socialLinks: [
        { href: "https://linkedin.com/company/techhub", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/techhub", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/techhub", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'persona',
      image: {
        src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
        alt: "Ana García",
      },
      name: "Ana García",
      jobTitle: "Diseñadora UX/UI",
      description:
        "Creativa apasionada por el diseño centrado en el usuario, con experiencia en productos digitales innovadores.",
      socialLinks: [
        { href: "https://linkedin.com/in/anagarcia", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/anagarcia", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/anagarcia", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'organizacion',
      image: {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop",
        alt: "Digital Solutions Corp",
      },
      name: "Digital Solutions Corp",
      jobTitle: "Consultoría Tecnológica",
      description:
        "Empresa especializada en transformación digital y desarrollo de soluciones empresariales personalizadas.",
      socialLinks: [
        { href: "https://linkedin.com/company/digitalsolutions", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/digitalsolutions", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/digitalsolutions", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'persona',
      image: {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        alt: "Miguel Rodríguez",
      },
      name: "Miguel Rodríguez",
      jobTitle: "Data Scientist",
      description:
        "Experto en machine learning e inteligencia artificial, ayudando a empresas a tomar decisiones basadas en datos.",
      socialLinks: [
        { href: "https://linkedin.com/in/miguelrodriguez", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/miguelrodriguez", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/miguelrodriguez", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'organizacion',
      image: {
        src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=400&fit=crop",
        alt: "AI Research Lab",
      },
      name: "AI Research Lab",
      jobTitle: "Centro de Investigación",
      description:
        "Laboratorio dedicado a la investigación y desarrollo de tecnologías de inteligencia artificial de vanguardia.",
      socialLinks: [
        { href: "https://linkedin.com/company/airesearchlab", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/airesearchlab", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/airesearchlab", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'persona',
      image: {
        src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
        alt: "Sofia López",
      },
      name: "Sofia López",
      jobTitle: "Product Manager",
      description:
        "Gestora de productos con visión estratégica, especializada en llevar ideas innovadoras desde el concepto hasta el mercado.",
      socialLinks: [
        { href: "https://linkedin.com/in/sofialopez", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/sofialopez", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/sofialopez", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
    {
      type: 'organizacion',
      image: {
        src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop",
        alt: "Green Tech Foundation",
      },
      name: "Green Tech Foundation",
      jobTitle: "Fundación Tecnológica",
      description:
        "Organización sin fines de lucro enfocada en desarrollar tecnologías sustentables para el cuidado del medio ambiente.",
      socialLinks: [
        { href: "https://linkedin.com/company/greentechfoundation", icon: <BiLogoLinkedinSquare className="size-8" /> },
        { href: "https://twitter.com/greentechfoundation", icon: <FaXTwitter className="size-8 p-1" /> },
        { href: "https://dribbble.com/greentechfoundation", icon: <BiLogoDribbble className="size-8" /> },
      ],
    },
  ],
};