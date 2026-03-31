
import React, { useEffect, useRef, useState } from 'react';
import pageBgImage from '../../assets/images/page-bg-1.png';
import incoldypfImage from '../../assets/images/incoldypf.jpg';
import incoldypf1Image from '../../assets/images/incoldypf1.jpg';
import incoldypf2Image from '../../assets/images/incoldypf2.jpg';

const IncoldYpf = () => {
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef(null);

  useEffect(() => {
    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.dataset.animateId]: true,
            }));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    // Observe all animated elements
    const elements = document.querySelectorAll('[data-animate-id]');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const styles = {
    pageWrapper: { 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      overflowX: 'hidden',
      backgroundColor: '#ffffff',
    },
    container: {
      fontFamily: "'Playfair Display', 'Georgia', serif",
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      width: '100%',
    },
    heroSection: {
      position: 'relative',
      width: '100%',
      height: '500px',
      backgroundImage: `url(${pageBgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      padding: '0 20px',
      animation: 'fadeInUp 1s ease-out',
    },
    heroTitle: {
      fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      textShadow: '3px 3px 12px rgba(0,0,0,0.5)',
      letterSpacing: '3px',
      fontFamily: "'Montserrat', sans-serif",
    },
    heroSubtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.4rem)',
      color: 'rgba(255,255,255,0.9)',
      marginTop: '15px',
      fontWeight: 300,
      letterSpacing: '1px',
    },
    mainContainer: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '80px 30px',
    },
    contentText: {
      fontSize: 'clamp(1rem, 1.8vw, 1.125rem)',
      lineHeight: '1.9',
      color: '#2c3e50',
      marginBottom: '60px',
      textAlign: 'justify',
      fontFamily: "'Lora', 'Georgia', serif",
      transition: 'all 0.6s ease-out',
      opacity: 0,
      transform: 'translateY(30px)',
    },
    contentTextVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    membersSection: {
      marginTop: '80px',
      marginBottom: '80px',
      padding: '50px 30px',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
      transition: 'all 0.6s ease-out',
      opacity: 0,
      transform: 'translateY(40px)',
    },
    membersSectionVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    membersTitle: {
      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
      fontWeight: 600,
      color: '#1a1a1a',
      textAlign: 'center',
      marginBottom: '50px',
      fontFamily: "'Montserrat', sans-serif",
      position: 'relative',
      paddingBottom: '15px',
    },
    membersImageWrapper: {
      width: '100%',
      maxWidth: '900px',
      margin: '0 auto 40px',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
      transition: 'all 0.5s ease',
      opacity: 0,
      transform: 'translateY(30px)',
    },
    membersImageWrapperVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    membersImage: {
      width: '100%',
      height: 'auto',
      display: 'block',
    },
    labelsRow: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 'clamp(60px, 15vw, 200px)',
      marginTop: '30px',
      paddingTop: '30px',
      borderTop: '3px solid #34495e',
      position: 'relative',
      flexWrap: 'wrap',
    },
    labelItem: {
      textAlign: 'center',
      flex: '0 1 auto',
    },
    labelText: {
      fontSize: 'clamp(1rem, 2vw, 1.3rem)',
      fontWeight: 700,
      color: '#2c3e50',
      fontFamily: "'Montserrat', sans-serif",
      letterSpacing: '1px',
      textTransform: 'uppercase',
    },
    labelSubtext: {
      fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
      color: '#6c757d',
      marginTop: '5px',
      fontWeight: 400,
    },
    sectionTitle: {
      fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
      fontWeight: 600,
      color: '#1a1a1a',
      textAlign: 'center',
      marginTop: '100px',
      marginBottom: '50px',
      fontFamily: "'Montserrat', sans-serif",
      lineHeight: '1.4',
      maxWidth: '900px',
      margin: '100px auto 50px',
      transition: 'all 0.6s ease-out',
      opacity: 0,
      transform: 'translateY(30px)',
    },
    sectionTitleVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    imagesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '40px',
      marginTop: '50px',
    },
    imageWrapper: {
      width: '100%',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: 0,
      transform: 'translateY(40px)',
      position: 'relative',
    },
    imageWrapperVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    conferenceImage: {
      width: '100%',
      height: 'auto',
      display: 'block',
      transition: 'transform 0.5s ease',
    },
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Section */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>INCOLD YPF IN ICOLD</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          {/* Content Text */}
          <p 
            data-animate-id="content-text"
            style={{
              ...styles.contentText,
              ...(isVisible['content-text'] ? styles.contentTextVisible : {})
            }}
          >
            ICOLD held its Triennial Dam Congress; 90th Annual Meeting and International Symposium on Sharing Water: 
            Multi-Purpose of Reservoirs and Innovations between 27th May – 3rd June 2022 at Marseille, France. During 
            the above event more than 1400 dam professionals from all over the world, more than 72 countries met and 
            deliberated on various aspects of dam engineering including environmental aspects through the concerned 
            ICOLD Committees and workshops. Mr. Amit Gautam, from WAPCOS, who is the chair of Indian committee on 
            large dams- young professional forum (INCOLD YPF) contested for one position in the prestigious ICOLD 
            YPF's board member, among nominations from other countries like Sweden, China, Canada, Angola, Albania, 
            South Africa, Uganda etc. and have secured a position as board member. It is a moment of great achievement 
            for our Country that India has found a place in the esteemed ICOLD YEF's board members among different 
            countries. A part from India, the board currently have members from Italy, France, Slovenia, Sweden, 
            Russia, and Uganda.
          </p>

          {/* Members Section */}
          <div 
            data-animate-id="members-section"
            style={{
              ...styles.membersSection,
              ...(isVisible['members-section'] ? styles.membersSectionVisible : {})
            }}
          >
            <h2 style={styles.membersTitle}>
              ICOLD YPF Board Members
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #3498db, #2ecc71)',
                borderRadius: '2px',
              }}></div>
            </h2>

            {/* Members Group Image */}
            <div 
              data-animate-id="members-image"
              style={{
                ...styles.membersImageWrapper,
                ...(isVisible['members-image'] ? styles.membersImageWrapperVisible : {}),
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.15)';
              }}
            >
              <img 
                src={incoldypf2Image} 
                alt="ICOLD YPF Board Members" 
                style={styles.membersImage}
              />
            </div>

          
            
          </div>

     
          <h2 
            data-animate-id="section-title"
            style={{
              ...styles.sectionTitle,
              ...(isVisible['section-title'] ? styles.sectionTitleVisible : {})
            }}
          >
            Young Professional Representatives from different countries participating in ICOLD Marseille Conference, France
          </h2>

    
          <div style={styles.imagesGrid}>
            <div 
              data-animate-id="image-1"
              style={{
                ...styles.imageWrapper,
                ...(isVisible['image-1'] ? styles.imageWrapperVisible : {}),
                transitionDelay: '0.1s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.15)';
              }}
            >
              <img 
                src={incoldypf1Image} 
                alt="ICOLD Marseille Conference Stage" 
                style={styles.conferenceImage}
              />
            </div>
            <div 
              data-animate-id="image-2"
              style={{
                ...styles.imageWrapper,
                ...(isVisible['image-2'] ? styles.imageWrapperVisible : {}),
                transitionDelay: '0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.15)';
              }}
            >
              <img 
                src={incoldypfImage} 
                alt="ICOLD Marseille Conference Group" 
                style={styles.conferenceImage}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Import Google Fonts */
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&family=Lora:ital,wght@0,400;0,600;1,400&family=Playfair+Display:wght@400;600;700&display=swap');

        /* Keyframe Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Responsive styles */
        @media (max-width: 992px) {
          div[style*="height: 500px"] {
            height: 400px !important;
          }
        }

        @media (max-width: 768px) {
          div[style*="height: 500px"] {
            height: 350px !important;
          }

          .membersSection {
            padding: 40px 20px !important;
          }

          .labelsRow {
            gap: 40px !important;
          }

          .imagesGrid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }

        @media (max-width: 600px) {
          div[style*="height: 500px"] {
            height: 300px !important;
          }

          .mainContainer {
            padding: 60px 20px !important;
          }

          .membersSection {
            padding: 30px 15px !important;
            margin-top: 60px !important;
            margin-bottom: 60px !important;
          }

          .labelsRow {
            gap: 30px !important;
            padding-top: 20px !important;
          }
        }

        @media (max-width: 400px) {
          div[style*="height: 500px"] {
            height: 250px !important;
          }

          .labelsRow {
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default IncoldYpf;