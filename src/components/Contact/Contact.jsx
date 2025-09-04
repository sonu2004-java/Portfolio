// import "./Contact.css"
import React from "react";
import { motion } from "framer-motion";
import { Send, Phone } from "lucide-react"; // install with: npm install lucide-react

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-dark" style={{ background: "linear-gradient(to bottom right, #1e3a8a, #1e40af, #1e3a8a)"}}>
      <div className="container text-light">
        <div className="text-center mb-5">
          <h2 className="fw-bold fs-2">Contact Me</h2>
          <p className="text-muted">Let’s get in touch </p>
        </div>

        <div className="row align-items-center g-5">
          
          <div className="col">
            <motion.form
              className="card shadow-sm border-0 p-4 rounded-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-3">
                <label className="form-label fw-semibold">Name</label>
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control" placeholder="Your Email" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Message</label>
                <textarea rows="4" className="form-control" placeholder="Your Message"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
