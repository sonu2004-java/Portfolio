import "./Home.css"
import React from "react";
import { motion } from "framer-motion";



export default function Portfolio() {
  return (
    <div id="sonu">
      <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 font-sans text-white">
        {/* Header Section */}
        <header className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="absolute inset-0">
            <div className="animate-floating absolute top-10 left-10 w-20 h-20 rounded-full bg-primary-500 opacity-20"></div>
            <div className="animate-floating-delay absolute top-40 right-20 w-32 h-32 rounded-full bg-primary-300 opacity-10"></div>
            <div className="animate-floating-reverse absolute bottom-10 left-1/4 w-16 h-16 rounded-full bg-primary-400 opacity-15"></div>
            <div className="animate-pulse absolute top-1/3 right-1/3 w-24 h-24 rounded-full bg-primary-600 opacity-20"></div>
          </div>

          {/* Navbar */}
         

          {/* Hero Text */}
          <div className="text-center z-10 px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
              <span className="block">Hi, I'm</span>
              <span className="text-primary-300 typewriter inline-block overflow-hidden whitespace-nowrap border-r-4 border-primary-300 pr-1">
                Sonu Developer
              </span>
            </h1>
            <p
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-slide-up opacity-0"
              style={{ animationDelay: "1s", animationFillMode: "forwards" }}
            >
              Full Stack Developer crafting beautiful, functional, and scalable web applications
            </p>
            <div
              className="flex flex-col md:flex-row justify-center gap-4 animate-slide-up opacity-0"
              style={{ animationDelay: "1.5s", animationFillMode: "forwards" }}
            >
              <a
                href="#contact"
                className="bg-primary-500 hover:bg-primary-600 px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 hover:shadow-lg"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="border-2 border-white hover:border-primary-300 hover:text-primary-300 px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105"
              >
                View My Work
              </a>
            </div>
          </div>

          {/* Scroll Down */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <a href="#about" className="flex flex-col items-center">
              <span className="text-sm mb-1">Scroll Down</span>
              <span className="material-symbols-outlined">expand_more</span>
            </a>
          </div>
        </header>
      </div>
    </div>
  );
}
