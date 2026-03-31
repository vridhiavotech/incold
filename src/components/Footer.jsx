import React, { useState, useEffect } from 'react';
import './Footer.css';
import { Phone, Mail, Facebook, Twitter, Linkedin, Instagram, MapPin, ArrowRight } from 'lucide-react';
import damImg from '../assets/images/vision.jpeg';
import { Link, useNavigate } from "react-router-dom";


const Footer = () => {
    const [showJoinCard, setShowJoinCard] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            const footerElement = document.querySelector('.footer-main');
            if (footerElement) {
                const footerPosition = footerElement.getBoundingClientRect().top;
                const screenHeight = window.innerHeight;
                
              
                if (footerPosition < screenHeight - 200) {
                    setShowJoinCard(true);
                } else if (window.scrollY < 100) {
                    setShowJoinCard(false);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleGetInTouchClick = () => {
        navigate('/contact-us');
    };

    return (
        <div className="footer-wrapper">
            
            <footer className="footer-main">
              
                {showJoinCard && (
                    <div className="join-card-footer">
                        <div className="join-card">
                            <div className="join-left">
                                <h2>Join INCOLD</h2>
                                <ul>
                                    <li>Updating professional skills.</li>
                                    <li>Professional interaction with peers.</li>
                                    <li>Exposure to new technology and practice.</li>
                                    <li>Opportunities to publish.</li>
                                    <li>Business contacts.</li>
                                </ul>
                                <div className="join-actions">
                                    <button 
                                        className="get-in-touch-btn"
                                        onClick={handleGetInTouchClick}
                                    >
                                        Get In Touch <ArrowRight size={18} />
                                    </button>
                                    <div className="phone-box">
                                        <Phone size={16} fill="black" /> <span>+91-11-26116567</span>
                                    </div>
                                </div>
                            </div>
                            <div className="join-right">
                                <img src={damImg} alt="Dam View" />
                            </div>
                        </div>
                    </div>
                )}

                <div className="footer-content">
             
                    <div className="footer-col">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/governing-council">Governing Council</Link></li>
                            <li><Link to="/about-us">About Us</Link></li>
                            <li><Link to="/publications">Publications</Link></li>
                            <li><Link to="/aims-objectives">Aims Objectives</Link></li>
                        </ul>

                        <div className="social-icons">
                            <span className="social-icon"><Facebook size={16} /></span>
                            <span className="social-icon"><Twitter size={16} /></span>
                            <span className="social-icon"><Linkedin size={16} /></span>
                            <span className="social-icon"><Instagram size={16} /></span>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-col">
                        <h3>Contact Info</h3>
                        <div className="contact-row">
                            <Phone size={18} className="contact-icon" />
                            <span>+91-11-26116567</span>
                        </div>
                        <div className="contact-row">
                            <MapPin size={24} className="contact-icon" />
                            <span>CBIP Building, Plot No. 4, Institutional Area, Malcha Marg, Chanakyapuri, New Delhi – 110021, India</span>
                        </div>
                        <div className="contact-row">
                            <Mail size={18} className="contact-icon" />
                            <span>contact@incold.co.in</span>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="footer-col">
                        <h3>Location</h3>
                        <div className="map-container">
                            <iframe
                                title="INCOLD Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.502868843516!2d77.1691233150822!3d28.61468698242488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d02b0c0c0c0c1%3A0x10c0c0c0c0c0c0c0!2sCentral%20Board%20of%20Irrigation%20and%20Power!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
                                width="100%"
                                height="150"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy">
                            </iframe>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>©2025. INCOLD. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;