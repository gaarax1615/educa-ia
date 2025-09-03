"use client";

import React from "react";
import { Link } from "react-router-dom";
import {
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiLogoLinkedinSquare,
  BiLogoYoutube,
} from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";

export function Footer4() {
  return (
    <footer id="relume" className="px-[5%] py-12 md:py-18 lg:py-20 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 items-center justify-center justify-items-center gap-x-[4vw] gap-y-12 pb-12 md:pb-18 lg:grid-cols-[0.25fr_1fr_0.25fr] lg:justify-between lg:gap-y-4 lg:pb-20">
          {/* Privacy Policy */}
          <Link to="/privacy-policy" className="font-montserrat font-semibold text-text-primary hover:opacity-80 transition-opacity">
            PRIVACY POLICY
          </Link>
          
          {/* Navegación principal */}
          <ul className="text-text font-montserrat font-bold grid grid-flow-row grid-cols-1 items-start justify-center justify-items-center gap-6 md:grid-flow-col md:grid-cols-[max-content] md:justify-center md:justify-items-start">
            <li className="font-semibold">
              <Link to="/acerca" className="hover:text-text-primary transition-colors">
                ACERCA DE NOSOTROS
              </Link>
            </li>
            <li className="font-semibold">
              <Link to="/red" className="hover:text-text-primary transition-colors">
                LA RED
              </Link>
            </li>
            <li className="font-semibold">
              <Link to="/mapa" className="hover:text-text-primary transition-colors">
                MAPA
              </Link>
            </li>
            <li className="font-semibold">
              <Link to="/comunicacion" className="hover:text-text-primary transition-colors">
                COMUNICACIÓN
              </Link>
            </li>
            <li className="font-semibold">
              <Link to="/material" className="hover:text-text-primary transition-colors">
                MATERIALES
              </Link>
            </li>
          </ul>
          
          {/* Redes sociales - mantienen enlaces externos */}
          <div className="flex items-start justify-start justify-items-center gap-x-3 lg:justify-self-end text-text-primary"> 
            <a href="#" className="hover:opacity-80 transition-opacity">
              <BiLogoFacebookCircle className="size-10 md:size-10 lg:size-8 p-0.5" />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <BiLogoInstagram className="size-10 md:size-10 lg:size-8 p-0.5" />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <FaXTwitter className=" size-10 md:size-10 lg:size-8 p-0.5" />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <BiLogoLinkedinSquare className="size-10 md:size-10 lg:size-8 p-0.5" />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <BiLogoYoutube className="size-10 md:size-10 lg:size-8 " />
            </a>
          </div>
        </div>
        <div className="h-px w-full bg-bg-white " />
        <div className="text-text-primary font-montserrat font-light flex flex-col-reverse items-center justify-center justify-items-center pt-6 pb-4 text-sm md:flex-row md:gap-x-6 md:pt-8 md:pb-0">
          <ul className=" text-text grid grid-flow-row grid-cols-[max-content] items-center justify-center justify-items-center gap-y-4 text-sm md:grid-flow-col md:gap-x-6 md:gap-y-0">
            <p className="mt-8 md:mt-0">© 2024 Relume. All rights reserved.</p>
          </ul>
        </div>
      </div>
    </footer>
  );
}