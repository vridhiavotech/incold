import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const dropdownTimerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && isMenuOpen) {
        const menuButton = event.target.closest('[data-mobile-menu-btn]');
        if (!menuButton) {
          setIsMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Handle scroll for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimerRef.current) {
        clearTimeout(dropdownTimerRef.current);
      }
    };
  }, []);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleMouseEnter = (dropdown) => {
    // Clear any existing timeout
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    // Add a small delay before closing to allow moving to dropdown
    dropdownTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleDropdownEnter = () => {
    // Cancel the close timer when entering dropdown
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
  };

  const handleDropdownLeave = () => {
    // Close dropdown when leaving it
    setActiveDropdown(null);
  };

  // Dropdown items configuration
  const dropdownConfig = {
    home: [
      { label: 'Aims & Objectives', path: '/aims-objectives' },
      { label: 'Vision & Mission', path: '/vision-mission' },
      { label: 'Governing Council', path: '/governing-council' },
      { label: 'INCOLD representative in ICOLD Committees', path: '/incold' }
    ],
    membership: [
      { label: 'Join INCOLD', path: '/join-incold' },
      { label: 'Benefits of Membership', path: '/benefits' },
      { label: 'Institutional Membership Form', path: '/institutional-membership' },
      { label: 'Individual Membership Form', path: '/individual-membership' }
    ],
    publications: [
      { label: 'INCOLD Publications', path: '/publications' },
      { label: 'Journals', path: '/journals' }
    ],
    committees: [
      { label: 'Technical Committees', path: '/technical-committees' },
  
    ],
    events: [
      { label: 'Forthcoming Events', path: '/forthcoming-events' },
      { label: 'Photo Gallery', path: '/photo-gallery' },
      { label: 'Past Events', path: '/past-events' }
    ],
    ypf: [
      { label: 'Reports', path: '/ypf-reports' },
      { label: 'Background', path: '/ypf-background' },
      { label: 'Governing Body', path: '/ypf-governing-body' },
      { label: 'Themes, Events & Activities', path: '/ypf-activities' },
      { label: 'Terms Of Reference', path: '/ypf-terms' },
      { label: 'INCOLD YPF IN ICOLD', path: '/ypf-in-icold' }
    ]
  };

  return (
    <>
      <header className={`modern-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="header-content">
            {/* Logo Section */}
            <div className="logo-section" onClick={() => handleNavigation('/')}>
              <img src={logo} alt="INCOLD Logo" className="logo-image" />
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav" ref={dropdownRef}>
              <ul className="nav-list">
                {/* Home Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('home')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    Home <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'home' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.home.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* Membership Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('membership')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    Membership <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'membership' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.membership.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* Publications Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('publications')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    Publications <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'publications' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.publications.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* ICOLD Committees Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('committees')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    ICOLD Committees <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'committees' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.committees.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* Events Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('events')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    Events <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'events' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.events.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* ICOLD HQ */}
                <li className="nav-item">
                  <a 
                    href="https://www.icold-cigb.org/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="nav-link"
                  >
                    ICOLD HQ
                  </a>
                </li>

                {/* INCOLD YPF Dropdown */}
                <li 
                  className="nav-item"
                  onMouseEnter={() => handleMouseEnter('ypf')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="nav-link">
                    INCOLD YPF <ChevronDown size={16} className="chevron" />
                  </div>
                  {activeDropdown === 'ypf' && (
                    <div 
                      className="dropdown-menu"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {dropdownConfig.ypf.map((item, index) => (
                        <Link 
                          key={index} 
                          to={item.path} 
                          className="dropdown-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              </ul>
            </nav>

            {/* Contact Button */}
            <button 
              className="contact-button desktop-contact"
              onClick={() => handleNavigation('/contact-us')}
            >
              Contact 
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-mobile-menu-btn="true"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && <div className="overlay" onClick={() => setIsMenuOpen(false)} />}

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`} ref={mobileMenuRef}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-title">INCOLD Menu</div>
          <button className="mobile-close-btn" onClick={() => setIsMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <ul className="mobile-nav-list">
          {/* Mobile Home */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-home')}
            >
              Home <ChevronDown size={18} className={activeDropdown === 'mobile-home' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-home' ? 'active' : ''}`}>
              {dropdownConfig.home.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile Membership */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-membership')}
            >
              Membership <ChevronDown size={18} className={activeDropdown === 'mobile-membership' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-membership' ? 'active' : ''}`}>
              {dropdownConfig.membership.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile Publications */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-publications')}
            >
              Publications <ChevronDown size={18} className={activeDropdown === 'mobile-publications' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-publications' ? 'active' : ''}`}>
              {dropdownConfig.publications.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile INCOLD Committees */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-committees')}
            >
              INCOLD Committees <ChevronDown size={18} className={activeDropdown === 'mobile-committees' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-committees' ? 'active' : ''}`}>
              {dropdownConfig.committees.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile Events */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-events')}
            >
              Events <ChevronDown size={18} className={activeDropdown === 'mobile-events' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-events' ? 'active' : ''}`}>
              {dropdownConfig.events.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile ICOLD HQ */}
          <li className="mobile-nav-item">
            <a 
              href="https://www.icold-cigb.org/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mobile-nav-link"
            >
              ICOLD HQ
            </a>
          </li>

          {/* Mobile INCOLD YPF */}
          <li className="mobile-nav-item">
            <div 
              className="mobile-nav-link"
              onClick={() => toggleDropdown('mobile-ypf')}
            >
              INCOLD YPF <ChevronDown size={18} className={activeDropdown === 'mobile-ypf' ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown ${activeDropdown === 'mobile-ypf' ? 'active' : ''}`}>
              {dropdownConfig.ypf.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="mobile-dropdown-item"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>
        </ul>

        <button 
          className="mobile-contact-button"
          onClick={() => handleNavigation('/contact-us')}
        >
          Contact Us
        </button>
      </div>

      {/* Styles */}
      <style>{`
        /* Reset any body/html margins */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        /* Modern Header Styles */
        .modern-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          background: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          z-index: 1000;
          transition: box-shadow 0.3s ease;
        }

        .modern-header.scrolled {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }

        .header-container {
          max-width: 100%;
          width: 100%;
          margin: 0;
          padding: 0 2rem;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Logo Section */
        .logo-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          flex-shrink: 0;
        }

        .logo-image {
          height: 70px;
          width: auto;
          object-fit: contain;
        }

        /* Desktop Navigation */
        .desktop-nav {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .nav-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 0.25rem;
          align-items: center;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          color: #1f2937;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          padding: 0.75rem 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          transition: all 0.2s ease;
          border-radius: 6px;
          white-space: nowrap;
        }

      
        .chevron {
          transition: transform 0.2s ease;
        }

        /* Modern Dropdown Menu */
        .dropdown-menu {
          position: absolute;
          top: calc(100% + 0.25rem);
          left: 0;
          background: white;
          min-width: 280px;
          border-radius: 12px;
          padding: 0.5rem;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border: 1px solid #e5e7eb;
          animation: dropdownSlide 0.2s ease;
          z-index: 1001;
        }

        @keyframes dropdownSlide {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-item {
          display: block;
          padding: 0.875rem 1rem;
          color: #374151;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          border-radius: 8px;
          transition: all 0.2s ease;
          line-height: 1.4;
        }

        .dropdown-item:hover {
          background: #f3f4f6;
          color: #1e40af;
          padding-left: 1.25rem;
        }

        /* Contact Button */
        .contact-button {
          background: #d4ff00;
         
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(212, 255, 0, 0.3);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

      
        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: #1f2937;
        }

        /* Mobile Menu Overlay */
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 320px;
          max-width: 85vw;
          height: 100vh;
          background: white;
          box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15);
          z-index: 1000;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .mobile-menu.active {
          right: 0;
        }

        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          background: #1e40af;
          flex-shrink: 0;
        }

        .mobile-menu-title {
          color: white;
          font-weight: 700;
          font-size: 1.125rem;
        }

        .mobile-close-btn {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-nav-list {
          list-style: none;
          margin: 0;
          padding: 1rem 0;
          flex: 1;
        }

        .mobile-nav-item {
          border-bottom: 1px solid #f3f4f6;
        }

        .mobile-nav-link {
          color: #1f2937;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .mobile-nav-link:hover {
          background: #f9fafb;
          color: #1e40af;
        }

        .mobile-nav-link .rotate {
          transform: rotate(180deg);
        }

        .mobile-dropdown {
          max-height: 0;
          overflow: hidden;
          background: #f9fafb;
          transition: max-height 0.3s ease;
        }

        .mobile-dropdown.active {
          max-height: 600px;
        }

        .mobile-dropdown-item {
          display: block;
          padding: 0.875rem 2.5rem;
          color: #6b7280;
          text-decoration: none;
          font-size: 0.9rem;
          border-top: 1px solid #e5e7eb;
          transition: all 0.2s ease;
        }

        .mobile-dropdown-item:hover {
          background: white;
          color: #1e40af;
        }

        .mobile-contact-button {
          background: #d4ff00;
     
          border: none;
          padding: 1rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          margin: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(212, 255, 0, 0.3);
        }

        /* Add body padding */
        body {
          padding-top: 90px;
        }

        /* Responsive Styles */
        @media (max-width: 992px) {
          .desktop-nav,
          .desktop-contact {
            display: none !important;
          }
          
          .mobile-menu-btn {
            display: flex !important;
          }
          
          body {
            padding-top: 80px;
          }
        }

        @media (max-width: 768px) {
          .header-container {
            padding: 0 1.5rem;
          }

          .logo-image {
            height: 50px;
          }

          body {
            padding-top: 75px;
          }
        }

        @media (max-width: 480px) {
          .header-container {
            padding: 0 1rem;
          }

          .logo-image {
            height: 45px;
          }

          body {
            padding-top: 70px;
          }
        }
      `}</style>
    </>
  );
};

export default Header;