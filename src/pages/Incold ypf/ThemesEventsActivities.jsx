
import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import pageBgImage from '../../assets/images/page-bg-1.png';

const ThemesEventsActivities = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = itemRefs.current.indexOf(entry.target);
          if (index !== -1 && !visibleItems.includes(index)) {
            setVisibleItems(prev => [...prev, index]);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    itemRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const styles = {
    pageWrapper: { 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      overflowX: 'hidden' 
    },
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      width: '100%',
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
      borderRadius: '0 0 50% 50% / 0 0 1.5% 1.5%',
      overflow: 'hidden',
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
      padding: '0 20px',
    },
    heroTitle: {
      fontSize: '48px',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
    },
    mainContainer: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '60px 20px',
    },
    mainTitle: {
      fontSize: '28px',
      fontWeight: 700,
      color: '#000000',
      marginBottom: '40px',
      textAlign: 'left',
    },
    section: {
      marginBottom: '50px',
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: 600,
      color: '#000000',
      marginBottom: '25px',
      paddingBottom: '0',
      border: 'none',
      display: 'block',
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    listItem: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '15px',
      padding: '0',
      backgroundColor: 'transparent',
      borderRadius: '0',
      boxShadow: 'none',
      transition: 'all 0.3s ease',
      opacity: 0,
      transform: 'translateX(-30px)',
    },
    listItemVisible: {
      opacity: 1,
      transform: 'translateX(0)',
    },
    starIcon: {
      color: '#d2691e',
      flexShrink: 0,
      marginTop: '2px',
      marginRight: '12px',
    },
    itemText: {
      fontSize: '15px',
      color: '#333333',
      flex: 1,
      lineHeight: '1.6',
    },
  };

  const technicalThemes = [
    "Dam Safety.",
    "Environmental, Social and Governance (ESG) impact in Dam Engineering.",
    "Hydrology and flood evaluation.",
    "Dam design, foundation and seismic studies.",
    "Water conductor systems.",
    "Harnessing rivers and dams.",
    "Guidelines and Technical Manuals.",
    "Dam Engineering information for the public at large."
  ];

  const events = [
    "Webinars and Live Sessions",
    "Workshops and Conferences in association with INCOLD/ ICOLD",
    "E-Magazine",
    "Trainings and Capacity Building in association with INCOLD/ ICOLD"
  ];

  const allItems = [
    ...technicalThemes.map(item => ({ text: item, section: 'technical' })),
    ...events.map(item => ({ text: item, section: 'events' }))
  ];

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Section with Curve */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Themes, Events & Activities</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          <h2 style={styles.mainTitle}>INCOLD YPF Focus on:</h2>

          {/* Technical Themes Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Technical Themes</h3>
            <ul style={styles.list}>
              {technicalThemes.map((item, idx) => (
                <li
                  key={idx}
                  ref={el => itemRefs.current[idx] = el}
                  style={{
                    ...styles.listItem,
                    ...(visibleItems.includes(idx) ? styles.listItemVisible : {}),
                    transitionDelay: `${(idx % 8) * 0.1}s`
                  }}
                >
                  <Star size={16} style={styles.starIcon} />
                  <span style={styles.itemText}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Events Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Events</h3>
            <ul style={styles.list}>
              {events.map((item, idx) => {
                const globalIdx = technicalThemes.length + idx;
                return (
                  <li
                    key={idx}
                    ref={el => itemRefs.current[globalIdx] = el}
                    style={{
                      ...styles.listItem,
                      ...(visibleItems.includes(globalIdx) ? styles.listItemVisible : {}),
                      transitionDelay: `${idx * 0.1}s`
                    }}
                  >
                    <Star size={16} style={styles.starIcon} />
                    <span style={styles.itemText}>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .heroSection {
            height: 300px !important;
            border-radius: 0 0 50% 50% / 0 0 2% 2% !important;
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 32px !important;
          }
          
          h2 {
            font-size: 24px !important;
            margin-bottom: 30px !important;
          }
          
          h3 {
            font-size: 20px !important;
            margin-bottom: 20px !important;
          }
        }

        @media (max-width: 600px) {
          h1 {
            font-size: 28px !important;
          }
          
          h2 {
            font-size: 22px !important;
          }
          
          h3 {
            font-size: 18px !important;
          }
          
          li {
            padding: 12px 15px !important;
            margin-bottom: 15px !important;
          }
          
          li span {
            font-size: 14px !important;
          }
        }

        /* Smooth animation for list items */
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Print styles */
        @media print {
          .heroSection {
            height: 200px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ThemesEventsActivities;