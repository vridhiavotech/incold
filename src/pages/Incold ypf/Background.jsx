
import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import pageBgImage from '../../assets/images/page-bg-1.png';

const Background = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    
    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections((prev) => ({
                  ...prev,
                  [index]: true,
                }));
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: '50px',
          }
        );
        
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const styles = {
    pageWrapper: { 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      overflowX: 'hidden' 
    },
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f5f5f5',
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
    introSection: {
      padding: '40px 20px',
      marginBottom: '40px',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.6s ease-out',
    },
    introSectionVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    introText: {
      fontSize: '16px',
      lineHeight: '1.8',
      color: '#1a1a1a',
      margin: 0,
      textAlign: 'justify',
      fontWeight: '400',
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '40px',
      marginTop: '40px',
    },
    card: {
      padding: '40px 20px',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.6s ease-out',
    },
    cardVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    cardTitle: {
      fontSize: '26px',
      fontWeight: 700,
      color: '#1a237e',
      marginBottom: '25px',
      paddingBottom: '15px',
      borderBottom: '3px solid #c4ff00',
      display: 'inline-block',
    },
    objectivesList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    objectiveItem: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '18px',
      lineHeight: '1.6',
      opacity: 0,
      transform: 'translateX(-20px)',
      transition: 'all 0.4s ease-out',
    },
    objectiveItemVisible: {
      opacity: 1,
      transform: 'translateX(0)',
    },
    starIcon: {
      color: '#1a237e',
      flexShrink: 0,
      marginTop: '4px',
      marginRight: '12px',
    },
    objectiveText: {
      fontSize: '15px',
      color: '#1a1a1a',
      flex: 1,
      lineHeight: '1.7',
      fontWeight: '400',
    },
  };

  const mainObjectives = [
    "Encourage the attendance and involvement of younger Indian engineers at INCOLD or ICOLD events.",
    "Provide an opportunity for knowledge transfer to the next generation and ensuring the long-term future of INCOLD and ICOLD.",
    "Provide an opportunity for younger Indian engineers to connect with each other to enable sharing of experiences.",
    "Inspire younger Indian engineers to become active in their National Committees to support the above three objectives nationally and internationally.",
    "Provide a forum where country strategies around the attraction, encouragement, development and support of the younger engineers in the dam engineering industry can be shared.",
    "Provide a format where strategies can be developed to support the above four objectives and put forward to the INCOLD and ICOLD Board for acceptance and action."
  ];

  const implementationPoints = [
    "By constituting of INCOLD Committees on the various topics in line with ICOLD technical committees.",
    "By circulating the draft reports/bulletins received from the Technical Committees of ICOLD among the experts in India to elicit their comments/suggestions. Discussions on these are included in the agenda of the Annual Meetings of ICOLD, held in various countries.",
    "To publish Newsletter Half yearly.",
    "To organize/conduct workshop and symposia at a regular interval to address the various issues in dam engineering.",
    "To publish technical literature and to contribute information on different aspects of water resources development and management related to dam.",
    "To provide forum for the decision makers, planners etc. to exchange information on the various issues such as dam safety evaluation, rehabilitation and resettlement, RCC dams, instrumentation of existing dams etc.",
    "To arrange contribution of more numbers of papers in the ICOLD Congress/Symposia/Workshops etc. projecting the national expertise in the field of dam engineering.",
    "Establishing cooperative arrangements and partnerships with key government agencies, professional organizations and major dam owners to increase INCOLD's effectiveness in the industry."
  ];

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        <div style={styles.heroSection} className="heroSection">
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Background</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer} className="mainContainer">
          {/* Introduction Section */}
          <div
            ref={addToRefs}
            className="introSection"
            style={{
              ...styles.introSection,
              ...(visibleSections[0] ? styles.introSectionVisible : {}),
            }}
          >
            <p style={styles.introText}>
              The International Commission of Large Dams (ICOLD) is a non-government international organisation which provides a forum for the exchange of knowledge and experience in Dam Engineering. The National body representing India is known as Indian Commission on Large Dams (INCOLD). The INCOLD has decided to establish its own Young Engineers Forum (YPF), starting from the principles on which the ICOLD Young Engineers Forum, was founded on July 02, 2021. The INCOLD YPF forum encourage young community in India through various activities of knowledge transfer and their experience in dam engineering. The board members of INCOLD have representation from young professionals from Central water commission, Indian PSUs- NHPC, THDC & WAPCOS, IITs & other academia's, state governments and Indian corporates.
            </p>
          </div>

          {/* Content Grid */}
          <div style={styles.contentGrid} className="contentGrid">
            {/* Main Objectives Card */}
            <div
              ref={addToRefs}
              className="card"
              style={{
                ...styles.card,
                ...(visibleSections[1] ? styles.cardVisible : {}),
                transitionDelay: '0.1s',
              }}
            >
              <h2 style={styles.cardTitle}>Main objectives of the INCOLD YPF</h2>
              <ul style={styles.objectivesList}>
                {mainObjectives.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      ...styles.objectiveItem,
                      ...(visibleSections[1] ? styles.objectiveItemVisible : {}),
                      transitionDelay: `${0.2 + idx * 0.1}s`,
                    }}
                  >
                    <Star size={16} style={styles.starIcon} />
                    <span style={styles.objectiveText}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Implementation Points Card */}
            <div
              ref={addToRefs}
              className="card"
              style={{
                ...styles.card,
                ...(visibleSections[2] ? styles.cardVisible : {}),
                transitionDelay: '0.2s',
              }}
            >
              <h2 style={styles.cardTitle}>The above Mission is being achieved by:</h2>
              <ul style={styles.objectivesList}>
                {implementationPoints.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      ...styles.objectiveItem,
                      ...(visibleSections[2] ? styles.objectiveItemVisible : {}),
                      transitionDelay: `${0.2 + idx * 0.1}s`,
                    }}
                  >
                    <Star size={16} style={styles.starIcon} />
                    <span style={styles.objectiveText}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 1024px) {
          .contentGrid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
        
        @media (max-width: 768px) {
          h1 {
            font-size: 32px !important;
          }
          .heroSection {
            height: 300px !important;
            border-radius: 0 0 50% 50% / 0 0 2% 2% !important;
          }
          .mainContainer {
            padding: 40px 20px !important;
          }
          .contentGrid {
            gap: 25px !important;
            margin-top: 30px !important;
          }
          h2 {
            font-size: 22px !important;
          }
          .introSection, .card {
            padding: 30px 15px !important;
          }
        }
        
        @media (max-width: 480px) {
          h1 {
            font-size: 26px !important;
          }
          .heroSection {
            height: 250px !important;
          }
          .mainContainer {
            padding: 30px 15px !important;
          }
          .introSection, .card {
            padding: 25px 10px !important;
          }
          h2 {
            font-size: 20px !important;
          }
          p, span {
            font-size: 14px !important;
          }
          .contentGrid {
            gap: 20px !important;
          }
        }
        
        @media (max-width: 360px) {
          h1 {
            font-size: 24px !important;
          }
          .heroSection {
            height: 220px !important;
          }
          .mainContainer {
            padding: 25px 10px !important;
          }
          h2 {
            font-size: 18px !important;
          }
          p, span {
            font-size: 13px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Background;