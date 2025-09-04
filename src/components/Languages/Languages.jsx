import React from "react";
import { motion } from "framer-motion";
import "./Languages.css"

export default function Languages() {
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React.js", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "Express.js", level: 70 },
    { name: "MySQL", level: 80 },
    { name: "MongoDB", level: 75 },
  ];

  return (
    <section id="languages" className="py-5 my-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold fs-2">Languages & Skills</h2>
          <p className="text-muted">
            These are the technologies I’ve worked with and continue to improve on.
          </p>
        </div>

        <div className="row g-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="col-md-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card border-0 shadow-sm rounded-4 p-3">
                <div className="d-flex justify-content-between">
                  <h6 className="fw-semibold">{skill.name}</h6>
                  <span className="text-primary fw-bold">{skill.level}%</span>
                </div>
                <div className="progress" style={{ height: "8px" }}>
                  <motion.div
                    className="progress-bar bg-primary"
                    role="progressbar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
