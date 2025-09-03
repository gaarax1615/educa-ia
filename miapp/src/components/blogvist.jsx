import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { BiLinkAlt, BiLogoLinkedinSquare, BiLogoFacebookCircle } from "react-icons/bi";

export const BlogVist = (props) => {
  const { 
    // Header props
    headerHeading, 
    headerDescription,
    // BlogPostHeader props
    category, 
    postHeading, 
    headerImage, 
    author,
    // Content props
    children, 
    socialMediaLinks, 
    tags, 
    shareTitle,
    contentAuthor 
  } = {
    ...BlogVistDefaults,
    ...props,
  };

  return (
    <div>
      {/* Header Image Section */}
      <section id="relume-header" className="relative h-96 md:h-[500px] lg:h-[600px]">
        <div className="absolute inset-0 z-0">
          <img src={headerImage.src} className="size-full object-cover" alt={headerImage.alt} />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      </section>

      {/* Header Text Section */}
      <section id="relume-header-text" className="font-oswald font-bold text-text-primary px-[5%] py-16 md:py-24 lg:py-32 bg-background">
        <div className="container max-w-lg text-center">
          <h1 className="mb-0 text-6xl font-bold md:text-9xl lg:text-12xl">{headerHeading}</h1>
        </div>
      </section>

      {/* Content Section */}
      <section id="relume-content" className="px-[5%] py-0 md:py-0 lg:py-0 bg-background">
        <div className="container">
          <div className="mx-auto max-w-lg">
            <div className="font-montserrat prose mb-12 md:prose-md lg:prose-lg md:mb-20 text-text">{children}</div>
            
            {/* Share Section - Dark background with horizontal layout */}
            <div className="bg-text-grisclaro rounded-lg p-6 ">
              <div className="flex items-center justify-between">
                {/* Author info on the left */}
                <div className="flex items-center gap-4">
                  <img
                    src={contentAuthor.logo.src}
                    alt={contentAuthor.logo.alt}
                    className="size-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white text-lg">{contentAuthor.name}</p>
                    <p className="text-gray-300 text-sm">{author.date}</p>
                  </div>
                </div>
                
                {/* Social media icons on the right */}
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
          </div>
        </div>
      </section>
    </div>
  );
};

export const BlogVistDefaults = {
  // Header defaults
  headerHeading: "Short heading here",
  headerDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.",
  
  // BlogPostHeader defaults
  category: "Category",
  postHeading: "Blog title heading will go here",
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
    date: "15 JUNIO 2025",
    readTime: "5 min read",
  },
  
  // Content defaults
  shareTitle: "Share this post",
  socialMediaLinks: [
    { url: "#", icon: <BiLogoFacebookCircle className="size-6" /> },
    { url: "#", icon: <BiLogoLinkedinSquare className="size-6" /> },
    { url: "#", icon: <FaXTwitter className="size-6 p-0.5" /> },
    { url: "#", icon: <BiLinkAlt className="size-6" /> },
  ],
  tags: [
    {
      label: "Tag one",
      url: "#",
    },
    {
      label: "Tag two",
      url: "#",
    },
    {
      label: "Tag three",
      url: "#",
    },
    {
      label: "Tag four",
      url: "#",
    },
  ],
  contentAuthor: {
    name: "Full Name",
    titleAndCompany: "Job title, Company name",
    logo: {
      src: "https://cdn.prod.website-files.com/624380709031623bfe4aee60/6243807090316203124aee66_placeholder-image.svg",
      alt: "Logo",
    },
  },
  children: (
    <React.Fragment>
      <p>
        Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend
        faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna,
        etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien
        varius id.
      </p>
      <p>
        Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus
        velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at.
        Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet
        sodales id est ac volutpat.
      </p>
      <figure>
        <img
          src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
          alt="Relume placeholder image"
        />
        <figcaption>Image caption goes here</figcaption>
      </figure>
      <h6>
        Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In
        aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam
        in vitae malesuada fringilla.
      </h6>
      <p>
        Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet commodo consectetur
        convallis risus. Sed condimentum enim dignissim adipiscing faucibus consequat, urna. Viverra
        purus et erat auctor aliquam. Risus, volutpat vulputate posuere purus sit congue convallis
        aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque ultricies eu
        vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc lectus in tellus, pharetra,
        porttitor.
      </p>
      <p>
        Tristique odio senectus nam posuere ornare leo metus, ultricies. Blandit duis ultricies
        vulputate morbi feugiat cras placerat elit. Aliquam tellus lorem sed ac. Montes, sed mattis
        pellentesque suscipit accumsan. Cursus viverra aenean magna risus elementum faucibus
        molestie pellentesque. Arcu ultricies sed mauris vestibulum.
      </p>
      <h4 className="text-text">Conclusion</h4>
      <p>
        Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus id scelerisque est
        ultricies ultricies. Duis est sit sed leo nisl, blandit elit sagittis. Quisque tristique
        consequat quam sed. Nisl at scelerisque amet nulla purus habitasse.
      </p>
      <p>
        Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas condimentum mi massa. In
        tincidunt pharetra consectetur sed duis facilisis metus. Etiam egestas in nec sed et. Quis
        lobortis at sit dictum eget nibh tortor commodo cursus.
      </p>
      <p>
        Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet. Nam elementum urna
        nisi aliquet erat dolor enim. Ornare id morbi eget ipsum. Aliquam senectus neque ut id eget
        consectetur dictum. Donec posuere pharetra odio consequat scelerisque et, nunc tortor.Nulla
        adipiscing erat a erat. Condimentum lorem posuere gravida enim posuere cursus diam.
      </p>
    </React.Fragment>
  ),
};