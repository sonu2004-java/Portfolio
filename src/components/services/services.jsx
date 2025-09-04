import React from "react";
import { motion } from "framer-motion";
import { Code, Server, Laptop, Layers } from "lucide-react"; 
import "./services.css"
import { div } from "framer-motion/client";

export default function Services() {
  // Service data
  const services = [
    {
      id: 1,
      icon: <Laptop size={40} />,
      title: "Web Design",
      desc: "Creative and responsive web designs tailored for user experience and performance."
    },
    {
      id: 2,
      icon: <Server size={40} />,
      title: "Backend Development",
      desc: "Building secure, scalable, and high-performance server-side applications."
    },
    {
      id: 3,
      icon: <Code size={40} />,
      title: "Frontend Development",
      desc: "Developing dynamic and modern user interfaces with React and JavaScript."
    },
    {
      id: 4,
      icon: <Layers size={40} />,
      title: "Full Stack Development",
      desc: "End-to-end application development covering both frontend and backend."
    },
  ];

  return (
    <div className="class bg-dark py-5">
    <section id="services" className="p-5 m-5 bg-dark">
      <div className="container text-center">
        <h2 className="fw-bold fs-2 mb-4 text-white">My Services</h2>
        <p className="text-muted mb-5 text-bg-light">
          I offer a wide range of web development services to help bring your ideas to life.
        </p>

        <div className="row g-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="col-md-6 col-lg-3"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="card h-100 shadow-sm border-0 rounded-4 p-4 service-card">
                <div className="text-primary mb-3">{service.icon}</div>
                <h5 className="fw-semibold">{service.title}</h5>
                <p className="text-muted">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
