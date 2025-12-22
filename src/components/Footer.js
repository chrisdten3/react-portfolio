import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaCheck, FaCopy } from 'react-icons/fa';
import { contact } from '../content/data';

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email');
    }
  };

  return (
    <footer className="py-16 bg-page-light border-t border-card-border">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-h1 gradient-text mb-3">Let's Connect</h2>
          <p className="text-muted text-body-lg max-w-lg mx-auto">
            Open to opportunities in software engineering and ML engineering. 
            Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          <button
            onClick={copyEmail}
            className="btn-secondary flex items-center gap-2"
          >
            {copied ? (
              <>
                <FaCheck className="text-green-400" />
                Copied!
              </>
            ) : (
              <>
                <FaCopy />
                {contact.email}
              </>
            )}
          </button>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <FaLinkedin />
            LinkedIn
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <FaGithub />
            GitHub
          </a>
          <a
            href={contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            Resume
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="btn-primary flex items-center gap-2"
          >
            <FaEnvelope />
            Let's Talk
          </a>
        </motion.div>

        <div className="border-t border-card-border pt-8 text-center text-muted text-caption">
          <p>&copy; {new Date().getFullYear()} Christopher Tengey. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
