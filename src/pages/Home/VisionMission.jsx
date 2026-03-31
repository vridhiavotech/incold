import React, { useState, useEffect } from 'react';
import visionImage from '../../assets/images/vision.jpeg';
import missionImage from '../../assets/images/mision.png';
import pageBgImage from '../../assets/images/page-bg-1.png';

const VisionMission = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const styles = {
    pageWrapper: { 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      overflowX: 'hidden',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
    },
    heroSection: {
      position: 'relative',
      width: '100%',
      height: isMobile ? '200px' : isTablet ? '250px' : '300px',
      backgroundImage: `url(${pageBgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: isMobile ? 'scroll' : 'fixed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: isMobile ? '40px' : isTablet ? '60px' : '80px',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      padding: isMobile ? '0 15px' : '0 20px',
      width: '100%',
    },
    heroTitle: {
      fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
      padding: '0 10px',
    },
    mainContainer: {
      width: '100%',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: isMobile ? '0 15px 40px' : isTablet ? '0 30px 60px' : '0 40px 80px',
      boxSizing: 'border-box',
    },
    cardsContainer: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: isMobile ? '30px' : isTablet ? '40px' : '60px',
      width: '100%',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      position: 'relative',
      width: '100%',
      margin: isMobile ? '0 auto' : '0',
      maxWidth: isMobile ? '100%' : 'none',
    },
    cardImageContainer: {
      position: 'relative',
      height: isMobile ? '200px' : isTablet ? '240px' : '280px',
      overflow: 'hidden',
      borderRadius: isMobile ? '12px 12px 40px 12px' : '12px 12px 80px 12px',
    },
    cardImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      transition: 'transform 0.5s ease',
    },
    iconBadge: {
      position: 'absolute',
      bottom: isMobile ? '10px' : '15px',
      right: isMobile ? '10px' : '15px',
      width: isMobile ? '50px' : isTablet ? '60px' : '70px',
      height: isMobile ? '50px' : isTablet ? '60px' : '70px',
      backgroundColor: '#4CAF50',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 15px rgba(76, 175, 80, 0.4)',
      zIndex: 10,
    },
    cardContent: {
      padding: isMobile ? '25px 20px' : isTablet ? '30px 25px' : '35px 35px',
      position: 'relative',
      textAlign: 'center',
      boxSizing: 'border-box',
    },
    cardTitle: {
      fontSize: isMobile ? '22px' : isTablet ? '24px' : '26px',
      marginBottom: isMobile ? '15px' : '20px',
      fontWeight: 600,
      color: '#1a1a1a',
      lineHeight: 1.3,
    },
    cardDescription: {
      fontSize: isMobile ? '14px' : '15px',
      lineHeight: isMobile ? '1.6' : '1.8',
      color: '#666',
      textAlign: 'center',
      margin: 0,
    },
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Hero Section */}
      <div style={styles.heroSection}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Vision & Mission</h1>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContainer}>
        <div style={styles.cardsContainer}>
          {/* Vision Card */}
          <div style={styles.card} className="card-hover">
            <div style={styles.cardImageContainer}>
              <img
                src={visionImage}
                alt="Vision"
                style={styles.cardImage}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/600x400/1a237e/ffffff?text=VISION`;
                }}
              />
              <div style={styles.iconBadge}>
                <svg 
                  width={isMobile ? "25" : isTablet ? "30" : "35"} 
                  height={isMobile ? "25" : isTablet ? "30" : "35"} 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white" 
                  strokeWidth="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
            </div>
            <div style={styles.cardContent}>
              <h2 style={styles.cardTitle}>INCOLD Vision</h2>
              <p style={styles.cardDescription}>
                To be the nation's leading organization of professionals dedicated to advancing the role 
                of dams for the benefit of society.
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div style={styles.card} className="card-hover">
            <div style={styles.cardImageContainer}>
              <img
                src={missionImage}
                alt="Mission"
                style={styles.cardImage}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/600x400/1b5e20/ffffff?text=MISSION`;
                }}
              />
              <div style={styles.iconBadge}>
                <svg 
                  width={isMobile ? "25" : isTablet ? "30" : "35"} 
                  height={isMobile ? "25" : isTablet ? "30" : "35"} 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white" 
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
            </div>
            <div style={styles.cardContent}>
              <h2 style={styles.cardTitle}>INCOLD Mission</h2>
              <p style={styles.cardDescription}>
                Advancing the knowledge of dam engineering, construction, planning, operation, 
                rehabilitation, and safety. Fostering dam technology for sustainable water resources systems.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        /* Mobile First Responsive Styles */
        @media (max-width: 480px) {
          .card-hover:hover {
            transform: translateY(-4px);
            box-shadow: 0 6px 25px rgba(0,0,0,0.1);
          }
          
          .card-hover:active {
            transform: translateY(-2px);
          }
        }
        
        @media (min-width: 481px) {
          .card-hover:hover {
            transform: translateY(-8px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.12);
          }
        }
        
        @media (max-width: 767px) {
          /* Additional mobile-specific styles */
          .card-hover {
            max-width: 400px;
          }
        }
        
        @media (min-width: 768px) and (max-width: 1023px) {
          /* Tablet-specific optimizations */
          .card-hover:hover .card-image {
            transform: scale(1.05);
          }
        }
        
        @media (min-width: 1024px) and (max-width: 1199px) {
          /* Small desktop adjustments */
          .main-container {
            padding: 0 30px 60px !important;
          }
        }
        
        @media (min-width: 1200px) {
          /* Large desktop enhancements */
          .card-hover:hover .card-image {
            transform: scale(1.05);
          }
        }
        
        /* Improve touch experience on mobile */
        @media (hover: none) and (pointer: coarse) {
          .card-hover:active {
            transform: translateY(-4px);
            box-shadow: 0 6px 25px rgba(0,0,0,0.1);
          }
        }
        
        /* Print styles */
        @media print {
          .page-wrapper {
            background-color: white !important;
          }
          
          .card-hover {
            break-inside: avoid;
            box-shadow: none !important;
            border: 1px solid #ddd !important;
          }
          
          .hero-section {
            background-attachment: scroll !important;
            background-image: none !important;
            background-color: #f0f0f0 !important;
            height: auto !important;
            padding: 40px 0 !important;
          }
          
          .hero-overlay {
            display: none !important;
          }
        }
        
        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .card {
            border: 2px solid #000;
          }
          
          .icon-badge {
            border: 2px solid white;
          }
        }
        
        /* Reduced motion preferences */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
          
          .card-hover:hover {
            transform: none !important;
          }
          
          .card-image {
            transition: none !important;
          }
        }
        
        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
          .page-wrapper {
            background-color: #121212 !important;
            color: #ffffff !important;
          }
          
          .card {
            background-color: #1e1e1e !important;
            color: #ffffff !important;
          }
          
          .card-title {
            color: #ffffff !important;
          }
          
          .card-description {
            color: #b0b0b0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default VisionMission;