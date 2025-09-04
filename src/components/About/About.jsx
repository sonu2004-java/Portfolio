import React from "react";

export default function About() {
  return (
    <div className="py-1 text-bg-dark">
      <section id="about" className="py-5 text-bg-dark" style={{ margin: "10em 10em" }}>
        <div className="container text-light">
          <div className="row align-items-center">
            {/* Profile Image */}
            <div className="col-md-5 mb-4 mb-md-0 text-center">
              <img
                src="/12myimg.jpg"
                className="img-fluid rounded-circle shadow-lg"
              />
            </div>

            {/* About Text */}
            <div className="col-md-7">
              <h2 className="fw-bold fs-2 mb-3">About Me</h2>
              <p className="lead">
                Hi, I'm <span className="fw-semibold text-primary">SONU</span>, a passionate{" "}
                <span className="fw-semibold">Full Stack Developer</span> who loves building
                modern and responsive web applications.
              </p>
              <p>
                I have experience with <strong>HTML, CSS, Bootstrap, JavaScript,
                React.js, Node.js, Express, MySQL, and MongoDB</strong>. Currently, I’m
                pursuing my <strong>BCA (Final Semester)</strong> and constantly learning
                new technologies to enhance my skills.
              </p>
              <p>
                My goal is to create user-friendly, efficient, and scalable applications
                while keeping design and performance in mind.
              </p>
              <a href="#contact" className="btn btn-primary btn-lg mt-3">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
