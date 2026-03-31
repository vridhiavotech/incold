import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle } from 'lucide-react';
import Swal from 'sweetalert2';
import pageBgImage from '../assets/images/page-bg-1.png';

const Contact = () => {
  const [isVisible, setIsVisible] = useState({
    hero: false,
    contactCards: false,
    form: false,
  });

  const [formErrors, setFormErrors] = useState({});
  const [showValidation, setShowValidation] = useState(false);

  const heroRef = useRef(null);
  const contactCardsRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === heroRef.current) {
            setIsVisible((prev) => ({ ...prev, hero: true }));
          } else if (entry.target === contactCardsRef.current) {
            setIsVisible((prev) => ({ ...prev, contactCards: true }));
          } else if (entry.target === formRef.current) {
            setIsVisible((prev) => ({ ...prev, form: true }));
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (heroRef.current) observer.observe(heroRef.current);
    if (contactCardsRef.current) observer.observe(contactCardsRef.current);
    if (formRef.current) observer.observe(formRef.current);

    return () => observer.disconnect();
  }, []);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Validate form fields
  const validateForm = () => {
    const errors = {};
    
    if (!formData.first_name.trim()) {
      errors.first_name = "First name is required";
    }
    
    if (!formData.last_name.trim()) {
      errors.last_name = "Last name is required";
    }
    
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    
    if (!formData.subject.trim()) {
      errors.subject = "Subject is required";
    }
    
    if (!formData.message.trim()) {
      errors.message = "Message is required";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Custom SweetAlert with matching theme
  const showSweetAlert = (type, title, text) => {
    const config = {
      icon: type,
      title: title,
      text: text,
      confirmButtonColor: '#1e3a8a',
      confirmButtonText: 'OK',
      customClass: {
        popup: 'custom-swal-popup',
        title: 'custom-swal-title',
        confirmButton: 'custom-swal-button',
      },
    };

    if (type === 'success') {
      config.iconColor = '#10b981';
      config.confirmButtonColor = '#1e3a8a';
    } else if (type === 'error') {
      config.iconColor = '#ef4444';
      config.confirmButtonColor = '#dc2626';
    } else if (type === 'warning') {
      config.iconColor = '#f59e0b';
      config.confirmButtonColor = '#ea580c';
    }

    Swal.fire(config);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowValidation(true);

    // Validate form
    if (!validateForm()) {
      showSweetAlert(
        'warning',
        'Incomplete Form',
        'Please fill in all required fields correctly.'
      );
      return;
    }

    // Show loading state
    Swal.fire({
      title: 'Sending...',
      text: 'Please wait while we send your message',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      customClass: {
        popup: 'custom-swal-popup',
      },
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        showSweetAlert(
          'success',
          'Message Sent!',
          'Thank you for contacting us. We will get back to you soon.'
        );
        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          subject: "",
          message: "",
        });
        setShowValidation(false);
        setFormErrors({});
      } else {
        showSweetAlert(
          'error',
          'Oops...',
          data.message || 'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      console.error("Error:", error);
      showSweetAlert(
        'error',
        'Server Error',
        'Unable to send your message. Please check your connection and try again.'
      );
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field when user starts typing
    if (showValidation && formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: "" });
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section with Background Image */}
      <section
        ref={heroRef}
        className={`hero-section ${isVisible.hero ? 'visible' : ''}`}
        style={{
          backgroundImage: `url(${pageBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-overlay"></div>
        <h1 className="hero-title">Contact</h1>
      </section>

      {/* Contact Cards Section */}
      <section
        ref={contactCardsRef}
        className={`contact-cards-section ${isVisible.contactCards ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="contact-cards">
            <div className="contact-card" style={{ transitionDelay: '0s' }}>
              <div className="card-icon">
                <MapPin size={40} strokeWidth={1.5} />
              </div>
              <h3 className="card-title">Address</h3>
              <p className="card-content">
                CBIP Building, Plot No. 4, Institutional Area,
                <br />
                Malcha Marg, Chanakyapuri, New Delhi –<br />
                110021, India
              </p>
            </div>

            <div className="contact-card" style={{ transitionDelay: '0.1s' }}>
              <div className="card-icon">
                <Mail size={40} strokeWidth={1.5} />
              </div>
              <h3 className="card-title">Mail Us</h3>
              <p className="card-content">
                contact@incold.co.in
                <br />
                <br />
                Fax: 91-11-26116347
              </p>
            </div>

            <div className="contact-card" style={{ transitionDelay: '0.2s' }}>
              <div className="card-icon">
                <Phone size={40} strokeWidth={1.5} />
              </div>
              <h3 className="card-title">Call Us</h3>
              <p className="card-content">
                91-11-26116567 / 6111294 / 26115984
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form and Map Section */}
      <section 
        ref={formRef}
        className={`form-section ${isVisible.form ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="form-map-container">
            {/* Map */}
            <div className="map-container">
              <div className="map-wrapper">
                <iframe
                  title="INCOLD Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.502868843516!2d77.1691233150822!3d28.61468698242488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d02b0c0c0c0c1%3A0x10c0c0c0c0c0c0c0!2sCentral%20Board%20of%20Irrigation%20and%20Power!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      First Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleInputChange}
                      className={`form-input ${showValidation && formErrors.first_name ? 'error' : ''}`}
                      placeholder="First name here"
                    />
                    {showValidation && formErrors.first_name && (
                      <span className="error-message">
                        <AlertCircle size={14} /> {formErrors.first_name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Last Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleInputChange}
                      className={`form-input ${showValidation && formErrors.last_name ? 'error' : ''}`}
                      placeholder="Last name here"
                    />
                    {showValidation && formErrors.last_name && (
                      <span className="error-message">
                        <AlertCircle size={14} /> {formErrors.last_name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Email Address <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${showValidation && formErrors.email ? 'error' : ''}`}
                      placeholder="Add email"
                    />
                    {showValidation && formErrors.email && (
                      <span className="error-message">
                        <AlertCircle size={14} /> {formErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Subject <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`form-input ${showValidation && formErrors.subject ? 'error' : ''}`}
                      placeholder="How can we help you?"
                    />
                    {showValidation && formErrors.subject && (
                      <span className="error-message">
                        <AlertCircle size={14} /> {formErrors.subject}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Comments / Message <span className="required">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`form-input form-textarea ${showValidation && formErrors.message ? 'error' : ''}`}
                    rows="6"
                    placeholder="Comments"
                  ></textarea>
                  {showValidation && formErrors.message && (
                    <span className="error-message">
                      <AlertCircle size={14} /> {formErrors.message}
                    </span>
                  )}
                </div>

                {/* Validation Alert Above Submit Button */}
                {showValidation && Object.keys(formErrors).length > 0 && (
                  <div className="validation-alert">
                    <AlertCircle size={20} />
                    <div>
                      <strong>Please complete the following:</strong>
                      <ul>
                        {Object.values(formErrors).map((error, index) => (
                          error && <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <button type="submit" className="submit-btn">
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Global CSS */}
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          .contact-page {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
            background: #f8fafc;
            min-height: 100vh;
          }
          
          /* Hero Section */
          .hero-section {
            position: relative;
            height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          }
          
          .hero-section.visible {
            opacity: 1;
            transform: translateY(0);
          }
          
          .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5));
          }
          
          .hero-title {
            position: relative;
            z-index: 2;
            font-size: 5rem;
            font-weight: 700;
            color: white;
            text-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
            letter-spacing: -0.02em;
          }
          
          /* Contact Cards Section */
          .contact-cards-section {
            padding: 5rem 0;
            background: white;
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          }
          
          .contact-cards-section.visible {
            opacity: 1;
            transform: translateY(0);
          }
          
          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
          }
          
          .contact-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 3rem;
          }
          
          .contact-card {
            text-align: center;
            padding: 2.5rem 2rem;
            border-radius: 12px;
            background: #f8fafc;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateY(30px);
          }
          
          .contact-cards-section.visible .contact-card {
            opacity: 1;
            transform: translateY(0);
          }
          
          .contact-card:hover {
            background: white;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
            transform: translateY(-5px);
          }
          
          .card-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 80px;
            height: 80px;
            margin: 0 auto 1.5rem;
            border-radius: 50%;
            background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
            color: #ea580c;
          }
          
          .card-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1e293b;
            margin-bottom: 1rem;
          }
          
          .card-content {
            font-size: 1rem;
            color: #475569;
            line-height: 1.8;
          }
          
          /* Form Section */
          .form-section {
            padding: 5rem 0;
            background: #f8fafc;
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          }
          
          .form-section.visible {
            opacity: 1;
            transform: translateY(0);
          }
          
          .form-map-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: start;
          }
          
          .map-container {
            position: relative;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            height: 500px;
          }
          
          .map-wrapper {
            width: 100%;
            height: 100%;
            position: relative;
          }
          
          .contact-form-container {
            background: white;
            padding: 2.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          }
          
          .contact-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          
          .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
          }
          
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          
          .form-label {
            font-size: 0.875rem;
            font-weight: 600;
            color: #1e293b;
          }
          
          .required {
            color: #dc2626;
          }
          
          .form-input {
            padding: 0.75rem 1rem;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            font-size: 0.9375rem;
            color: #1e293b;
            transition: all 0.2s;
            font-family: inherit;
            width: 100%;
          }
          
          .form-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          }
          
          .form-input.error {
            border-color: #ef4444;
            background-color: #fef2f2;
          }
          
          .form-input.error:focus {
            border-color: #ef4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
          }
          
          .error-message {
            display: flex;
            align-items: center;
            gap: 0.375rem;
            font-size: 0.8125rem;
            color: #ef4444;
            margin-top: -0.25rem;
            animation: slideDown 0.2s ease-out;
          }
          
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .validation-alert {
            display: flex;
            gap: 1rem;
            padding: 1rem 1.25rem;
            background: #fef2f2;
            border: 1px solid #fecaca;
            border-left: 4px solid #ef4444;
            border-radius: 8px;
            color: #991b1b;
            animation: slideDown 0.3s ease-out;
          }
          
          .validation-alert svg {
            flex-shrink: 0;
            margin-top: 2px;
          }
          
          .validation-alert strong {
            display: block;
            margin-bottom: 0.5rem;
            color: #7f1d1d;
          }
          
          .validation-alert ul {
            margin: 0;
            padding-left: 1.25rem;
            font-size: 0.875rem;
          }
          
          .validation-alert li {
            margin-bottom: 0.25rem;
          }
          
          .form-textarea {
            resize: vertical;
            min-height: 120px;
          }
          
          .submit-btn {
            padding: 0.875rem 2rem;
            background: #1e3a8a;
            color: white;
            border: none;
            border-radius: 6px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            align-self: flex-start;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          
          .submit-btn:hover {
            background: #1e40af;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3);
          }
          
          /* SweetAlert Custom Styles */
          .custom-swal-popup {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif !important;
            border-radius: 12px !important;
          }
          
          .custom-swal-title {
            color: #1e293b !important;
            font-weight: 700 !important;
          }
          
          .custom-swal-button {
            border-radius: 6px !important;
            font-weight: 600 !important;
            padding: 0.75rem 2rem !important;
            transition: all 0.2s !important;
          }
          
          .custom-swal-button:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3) !important;
          }
          
          /* Tablet Responsive - 1024px and below */
          @media (max-width: 1024px) {
            .form-map-container {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
            
            .map-container {
              height: 400px;
              order: 2;
            }
            
            .contact-form-container {
              order: 1;
            }
            
            .hero-title {
              font-size: 4rem;
            }
          }
          
          /* Mobile Responsive - 768px and below */
          @media (max-width: 768px) {
            .hero-section {
              height: 300px;
            }
            
            .hero-title {
              font-size: 3.5rem;
            }
            
            .contact-cards-section {
              padding: 3rem 0;
            }
            
            .contact-cards {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
            
            .form-row {
              grid-template-columns: 1fr;
              gap: 1rem;
            }
            
            .contact-form-container {
              padding: 1.5rem;
            }
            
            .contact-card {
              padding: 2rem 1.5rem;
            }
            
            .map-container {
              height: 350px;
            }
            
            .container {
              padding: 0 1.5rem;
            }
            
            .form-section {
              padding: 3rem 0;
            }
            
            .validation-alert {
              flex-direction: column;
              gap: 0.75rem;
            }
          }
          
          /* Small Mobile - 480px and below */
          @media (max-width: 480px) {
            .hero-section {
              height: 250px;
            }
            
            .hero-title {
              font-size: 2.5rem;
            }
            
            .card-icon {
              width: 70px;
              height: 70px;
            }
            
            .card-title {
              font-size: 1.25rem;
            }
            
            .card-content {
              font-size: 0.9375rem;
            }
            
            .submit-btn {
              width: 100%;
              justify-content: center;
            }
            
            .container {
              padding: 0 1rem;
            }
            
            .contact-form-container {
              padding: 1.25rem;
            }
            
            .form-input {
              font-size: 16px;
            }
            
            .contact-cards-section {
              padding: 2.5rem 0;
            }
            
            .form-section {
              padding: 2.5rem 0;
            }
            
            .map-container {
              height: 300px;
            }
            
            .validation-alert {
              padding: 0.875rem 1rem;
            }
            
            .validation-alert ul {
              font-size: 0.8125rem;
            }
          }
          
          /* Extra Small Mobile - 360px and below */
          @media (max-width: 360px) {
            .hero-title {
              font-size: 2rem;
            }
            
            .card-icon {
              width: 60px;
              height: 60px;
            }
            
            .card-icon svg {
              width: 32px;
              height: 32px;
            }
            
            .contact-form-container {
              padding: 1rem;
            }
            
            .form-input {
              padding: 0.625rem 0.875rem;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Contact;