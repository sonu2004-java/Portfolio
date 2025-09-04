import React from "react";
import "./Navbar.css"

const App = () =>{
  return(

  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top animate__animated animate__fadeInDown">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">SONU</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
        <ul class="navbar-nav me-3">
          <li class="nav-item"><a class="nav-link fw-semibold" href="#home">HOME</a></li>
          <li class="nav-item"><a class="nav-link fw-semibold" href="#about">ABOUT ME</a></li>
          <li class="nav-item"><a class="nav-link fw-semibold" href="#languages">LANGUAGES</a></li>
          <li class="nav-item"><a class="nav-link fw-semibold" href="#services">SERVICES</a></li>
          <li class="nav-item"><a class="nav-link fw-semibold" href="#contact">CONTACT</a></li>
        </ul>
        </div>
        <a href="#contact" class="btn btn-primary btn-contact">Contact Me</a>
    </div>
  </nav>

  )
}
export default App;