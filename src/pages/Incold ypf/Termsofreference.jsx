import React, { useEffect, useRef } from 'react';
import pageBgImage from '../../assets/images/page-bg-1.png';

const TermsOfReference = () => {
  const contentRef = useRef(null);
  const itemsRef = useRef([]);
  const contactRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => {
      if (contentRef.current) observer.unobserve(contentRef.current);
      if (contactRef.current) observer.unobserve(contactRef.current);
      itemsRef.current.forEach((item) => {
        if (item) observer.unobserve(item);
      });
    };
  }, []);

  const termsData = [
    "INCOLD YPF was set up to stimulate the interest of young people in the dam sector, promote their active participation in INCOLD activities, reinforce the possibility of contacts for the exchange of information and experiences, contribute to generational renewal and the transfer of knowledge.",
    "INCOLD YPF will express comments and suggestions on INCOLD activities, and will contribute to the organization of INCOLD events, to develop experience and foster the interest and involvement of young people.",
    "INCOLD YPF will interact with ICOLD's YPF.",
    "INCOLD YPF will promote the membership of new members to the YPF.",
    "The Coordinators of the INCOLD Working Groups will promote the participation in their Working Groups of at least one junior member, belonging to the YPF.",
    "INCOLD will promote the active participation of YPF members in INCOLD initiatives additional to the Working Groups (website, interaction with similar Forums of other associations, relations with universities, etc.). INCOLD will favour the participation of the YPF in the events and initiatives of the ICOLD; INCOLD will encourage the writing of articles and memoirs by YPF young people, identifying the most useful means and stimuli for this purpose.; INCOLD will disseminate periodic information on YPF initiatives and activities.",
    "People under the age of 35 years can join the INCOLD YPF People belonging to organizations that are supporting and Collective Members of INCOLD can apply to join the YPF, without any charge. People not belonging to Supporting and Collective Members can join individually to the YPF by paying a symbolic membership fee of INR 500 for one year or INR 10,000 for Life membership.",
    "To join the YPF, the interested candidate will send a request to the YPF Coordinator, who will keep an updated list of members, with the support of the INCOLD secretariat.",
    "INCOLD YPF will be coordinated by the Chairman and the Board, appointed by the President- INCOLD. The coordinator will provide INCOLD with periodic information on the activities of the YPF. The coordinator will participate in the meetings of the Presidential Council."
  ];

  const styles = {
    pageWrapper: {
      margin: 0,
      padding: 0,
      width: '100%',
      overflowX: 'hidden',
      backgroundColor: '#ffffff',
    },
    heroSection: {
      position: 'relative',
      width: '100%',
      height: '400px',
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
    },
    heroTitle: {
      fontSize: 'clamp(32px, 5vw, 48px)',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7)',
      letterSpacing: '1px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    contentContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '60px 20px 80px',
    },
    sectionTitle: {
      fontSize: 'clamp(24px, 3vw, 32px)',
      fontWeight: 700,
      color: '#333333',
      marginBottom: '30px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    introText: {
      fontSize: 'clamp(15px, 1.8vw, 16px)',
      lineHeight: '1.8',
      color: '#333333',
      marginBottom: '40px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      opacity: 0,
      transform: 'translateY(20px)',
      transition: 'all 0.6s ease-out',
    },
    listContainer: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    listItem: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '25px',
      fontSize: 'clamp(14px, 1.6vw, 15px)',
      lineHeight: '1.7',
      color: '#333333',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      opacity: 0,
      transform: 'translateX(-30px)',
      transition: 'all 0.6s ease-out',
    },
    starIcon: {
      color: '#ff6b00',
      fontSize: '18px',
      marginRight: '12px',
      marginTop: '3px',
      flexShrink: 0,
      fontWeight: 'bold',
    },
    contactSection: {
      textAlign: 'center',
      marginTop: '60px',
      padding: 0,
      border: 'none',
      opacity: 0,
      transform: 'translateY(20px)',
      transition: 'all 0.8s ease-out',
    },
    contactText: {
      fontSize: 'clamp(16px, 2vw, 18px)',
      color: '#1a237e',
      marginBottom: '8px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      fontWeight: 400,
    },
    contactLink: {
      color: '#1a237e',
      textDecoration: 'none',
      fontWeight: 600,
      transition: 'color 0.3s ease',
    },
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Hero Section */}
      <div style={styles.heroSection}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Terms Of Reference</h1>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.contentContainer}>
        <h2 style={styles.sectionTitle}>Terms Of Reference</h2>
        
        <p 
          ref={contentRef}
          style={styles.introText}
          className="intro-text"
        >
          Group members or Interested candidates are invited to connect and share activities in active discussion groups on Facebook and LinkedIn, or on the Forum. INCOLD YPF leverages networking and knowledge exchange opportunities virtually and in-person. Young Indian Engineers can actively participate in INCOLD activities, working groups, and projects and help address the world's most pressing water challenges.
        </p>

        <ul style={styles.listContainer}>
          {termsData.map((term, index) => (
            <li
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              style={{
                ...styles.listItem,
                transitionDelay: `${index * 0.1}s`,
              }}
              className="list-item"
            >
              <span style={styles.starIcon}>☆</span>
              <span>{term}</span>
            </li>
          ))}
        </ul>

        <div ref={contactRef} style={styles.contactSection} className="contact-section">
          <p style={styles.contactText}>
            For any query, reach us at{' '}
            <a 
              href="mailto:contact@incold.co.in" 
              style={styles.contactLink}
              className="contact-link"
            >
              contact@incold.co.in
            </a>
          </p>
          <p style={styles.contactText}>Follow us on our LinkedIn page:</p>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        .intro-text.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        .list-item.animate-in {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .contact-section.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        .contact-link:hover {
          color: #0d47a1 !important;
          text-decoration: underline;
        }

        /* Tablet responsive */
        @media (max-width: 992px) {
          div[style*="heroSection"] {
            height: 350px !important;
          }
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          div[style*="heroSection"] {
            height: 300px !important;
          }

          div[style*="contentContainer"] {
            padding: 40px 15px 60px !important;
          }

          .list-item {
            margin-bottom: 20px !important;
          }
        }

        @media (max-width: 480px) {
          div[style*="heroSection"] {
            height: 250px !important;
          }

          div[style*="contentContainer"] {
            padding: 30px 15px 50px !important;
          }

          .list-item {
            margin-bottom: 18px !important;
            font-size: 14px !important;
          }
        }

        /* Reduced motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
          .intro-text,
          .list-item,
          .contact-section {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default TermsOfReference;