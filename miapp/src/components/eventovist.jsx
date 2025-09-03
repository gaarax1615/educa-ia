import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { BiLinkAlt, BiLogoLinkedinSquare, BiLogoFacebookCircle } from "react-icons/bi";
import { RxPlus } from "react-icons/rx";
import {
  Button,
  Accordion,
  AccordionTrigger,
  AccordionContent,
  AccordionItem,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@relume_io/relume-ui";

export const EventoVist = (props) => {
  const {
    // Header props
    breadcrumbs,
    heading,
    headerImage,
    author,
    socialMediaLinks,
    
    // Content props
    children,
    
    // FAQ props
    faqHeading,
    faqDescription,
    questions,
    footerHeading,
    footerDescription,
    button,
    
    // Share section props
    shareTitle,
    contentAuthor
  } = {
    ...EventoVistDefaults,
    ...props,
  };

  return (
    <div>
      {/* Hero Section - Event Style */}
      <section id="event-hero" className="relative min-h-screen bg-background">
        {/* Content */}
        <div className="relative z-10 flex min-h-screen items-center px-[5%] py-16">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Left Content */}
              <div className="flex flex-col justify-center">

                {/* Title */}
                <h1 className="font-oswald mb-8 text-4xl font-bold text-text-primary md:text-6xl lg:text-7xl uppercase tracking-wide">
                  {heading}
                </h1>

                {/* Description */}
                <div className="font-montserrat mb-8 text-text text-lg leading-relaxed max-w-2xl">
                  {children}
                </div>

                {/* Author and Social */}
                <div className="flex items-center justify-between">
                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={contentAuthor.logo.src}
                      alt={contentAuthor.logo.alt}
                      className="size-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-montserrat font-semibold text-text text-lg">{contentAuthor.name}</p>
                      <p className="font-montserrat font-light text-text text-sm">{author.date}</p>
                    </div>
                  </div>

                  {/* Social Media Icons */}
                  <div className="flex items-center gap-3">
                    {socialMediaLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        className="size-10 rounded-full  hover:bg-red-700 transition-colors duration-200 flex items-center justify-center text-text-primary"
                      >
                        {React.cloneElement(link.icon, { className: "size-5" })}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Content - Image/Visual */}
              <div className="flex items-center justify-center lg:justify-end">
                <div className="relative">
                  <img 
                    src={headerImage.src} 
                    className="max-w-full h-auto rounded-lg shadow-2xl" 
                    alt={headerImage.alt} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-[5%] py-16 md:py-24 lg:py-28 bg-background">
        <div className="container max-w-lg">
          <div className="mb-12 text-center md:mb-18 lg:mb-20">
            <h2 className="font-oswald text-text-primary mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              {faqHeading}
            </h2>
            <p className="font-montserrat text-text md:text-md">{faqDescription}</p>
          </div>
          <Accordion type="multiple" className="grid items-start justify-stretch gap-4 text-text">
            {questions.map((question, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-text-primary px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
                  }
                  className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
                >
                  {question.title}
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">{question.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        
        </div>
      </section>
    </div>
  );
};

export const EventoVistDefaults = {
  // Header defaults
  breadcrumbs: [
    { url: "#", title: "Blog" },
    { url: "#", title: "Category" },
  ],
  heading: "TITULO DEL EVENTO",
  headerImage: {
    src: "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg",
    alt: "Relume placeholder image",
  },
  author: {
    avatar: {
      src: "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg",
      alt: "Relume placeholder avatar",
    },
    fullName: "Full name",
    date: "15 ENERO 2025",
    readTime: "5 min read",
  },
  socialMediaLinks: [
    { url: "#", icon: <BiLinkAlt className="size-6" /> },
    { url: "#", icon: <BiLogoLinkedinSquare className="size-6" /> },
    { url: "#", icon: <FaXTwitter className="size-6 p-0.5" /> },
    { url: "#", icon: <BiLogoFacebookCircle className="size-6" /> },
  ],
  
  // Content author for share section
  shareTitle: "Share this post",
  contentAuthor: {
    name: "Full Name",
    titleAndCompany: "Job title, Company name",
    logo: {
      src: "https://cdn.prod.website-files.com/624380709031623bfe4aee60/6243807090316203124aee66_placeholder-image.svg",
      alt: "Logo",
    },
  },
  
  // FAQ defaults
  faqHeading: "FAQs",
  faqDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.",
  questions: [
    {
      title: "Question text goes here",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    },
    {
      title: "Question text goes here",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    },
    {
      title: "Question text goes here",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    },
    {
      title: "Question text goes here",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    },
    {
      title: "Question text goes here",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    },
  ],
  footerHeading: "Still have questions?",
  footerDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  button: {
    title: "Contact",
    variant: "secondary",
  },
  
  // Default content
  children: (
    <p>
      ntroductionMi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi 
      eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, 
      etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien 
      varius id.
    </p>
  ),
};