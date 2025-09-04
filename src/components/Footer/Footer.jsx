import "./Footer.css"
import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-5 ">
      <div className="container text-center">
        {/* Brand / Name */}
        <motion.h3
          className="fw-bold mb-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          MyPortfolio
        </motion.h3>

        {/* Social Icons */}
        <motion.div
          className="d-flex justify-content-center gap-4 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light fs-4 social-link">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-light fs-4 social-link">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-light fs-4 social-link">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-light fs-4 social-link">
            <i className="bi bi-github"></i>
          </a>
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="mb-0 text-muted small"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} MyPortfolio. All Rights Reserved.
        </motion.p>
      </div>
    </footer>
  );
}
