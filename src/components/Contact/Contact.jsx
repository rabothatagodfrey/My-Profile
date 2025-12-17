import React, { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaPaperPlane,
} from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <div className="section-tag">
          <span className="tag-number">04.</span>
          <span className="tag-text">~/contact</span>
          <span className="tag-line"></span>
        </div>
        <h2 className="section-title">
          <span className="title-bracket">{"{"}</span>
          GET IN TOUCH
          <span className="title-bracket">{"}"}</span>
        </h2>
        <p className="section-subtitle">
          /* Ready to start a new quest together? Send me a message! */
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-box">
            <h3>📧 EMAIL</h3>
            <a href="mailto:your.email@example.com">
              rabothatagodfrey@gmail.com
            </a>
          </div>

          <div className="info-box">
            <h3>📍 LOCATION</h3>
            <p>Cape Town, South Africa</p>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/rabothatagodfrey"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/godfrey-rabothata-6b3876196/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://wa.me/0711872695"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn whatsapp"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>

          <div className="ascii-box">
            <pre>
              {`╔═══════════════════════╗
║  LET'S BUILD         ║
║  SOMETHING AWESOME!  ║
║                      ║
║  > Ready: YES        ║
║  > Coffee: LOADED    ║
╚═══════════════════════╝`}
            </pre>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <span>NEW_MESSAGE.exe</span>
            <div className="form-status">
              <span className="dot"></span>
              ONLINE
            </div>
          </div>

          <div className="form-body">
            <div className="form-group">
              <label>{">"} NAME:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name..."
                required
              />
            </div>

            <div className="form-group">
              <label>{">"} EMAIL:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email..."
                required
              />
            </div>

            <div className="form-group">
              <label>{">"} MESSAGE:</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message..."
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                "SENDING..."
              ) : (
                <>
                  SEND MESSAGE <FaPaperPlane />
                </>
              )}
            </button>

            {status === "success" && (
              <div className="success-message">
                ✓ MESSAGE SENT SUCCESSFULLY!
              </div>
            )}
          </div>
        </form>
      </div>

      <footer className="footer">
        <p>Designed & Built with ❤️ by Godfrey</p>
        <p>© {new Date().getFullYear()} | All Rights Reserved</p>
        <p className="footer-tech">React.js • CSS • ☕ Lots of Coffee</p>
      </footer>
    </section>
  );
};

export default Contact;
