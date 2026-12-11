
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  Send,
  CheckCircle2
} from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend demonstration only.
    // Connect a backend before accepting real enquiries.
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* LEFT SIDE */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <p className="contact-tag">
            LET'S CONNECT
          </p>

          <h2>
            HAVE A PROJECT
            <br />
            <span>IN MIND?</span>
          </h2>

          <p className="contact-description">
            Interested in our electric mobility solutions,
            defence applications or technology platforms?
            Connect with Camo Mobility to explore possibilities
            for collaboration and innovation.
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={22} />
              </div>

              <div>
                <h4>Our Location</h4>
                <p>35, Industrial Estate, Perungudi, Chennai, Tamil Nadu 600096</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={22} />
              </div>

              <div>
                <h4>Email Enquiries</h4>
                <p>
                 design@camomobility.in
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Phone size={22} />
              </div>

              <div>
                <h4>Business Enquiries</h4>
                <p>
                  Our team can assist with product and
                  partnership enquiries.
                </p>
              </div>
            </div>

          </div>

          <div className="contact-message">
            <span>CAMO MOBILITY</span>
            <h3>ENGINEERED FOR THE EXTREME.</h3>
            <p>Powered by clean energy.</p>
          </div>

        </motion.div>

        {/* RIGHT SIDE FORM */}

        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="contact-form-heading">
            <p>GET IN TOUCH</p>
            <h3>Send an Enquiry</h3>
            <span>
              Fill in your details and tell us how we can help.
            </span>
          </div>

          {submitted ? (

            <div className="contact-success">
              <CheckCircle2 size={48} />

              <h3>Thank You!</h3>

              <p>
                Your enquiry form has been completed.
                This is a frontend demonstration;
                your message has not been sent yet.
              </p>

              <button
                type="button"
                onClick={() => {
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                  });
                  setSubmitted(false);
                }}
              >
                Submit Another Enquiry
              </button>
            </div>

          ) : (

            <form onSubmit={handleSubmit}>

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Full Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="contact-phone">
                    Phone Number
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">
                    Enquiry Type *
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an enquiry</option>
                    <option value="Product Enquiry">
                      Product Enquiry
                    </option>
                    <option value="Defence Applications">
                      Defence Applications
                    </option>
                    <option value="Business Partnership">
                      Business Partnership
                    </option>
                    <option value="Technology Collaboration">
                      Technology Collaboration
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
              >
                Send Enquiry
                <Send size={17} />
              </button>

              <p className="contact-privacy-note">
                Please provide accurate contact details
                so the team can respond to your enquiry.
              </p>

            </form>

          )}

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;
