import React from 'react';
import { Star } from 'lucide-react';
import aims1Image from '../../assets/images/aims-1.jpg';
import aims2Image from '../../assets/images/aims-2.jpg';
import pageBgImage from '../../assets/images/page-bg-1.png';

const AimsObjectives = () => {
  const styles = {
    pageWrapper: { margin: 0, padding: 0, width: '100%', overflowX: 'hidden' },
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
      '@media (max-width: 768px)': {
        fontSize: '32px',
      },
    },
    mainContainer: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '60px 20px',
    },
    cardsWrapper: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '40px',
      width: '100%',
      '@media (max-width: 768px)': {
        gridTemplateColumns: '1fr',
        gap: '30px',
      },
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
      },
    },
    imageContainer: { 
      width: '100%', 
      height: '250px', 
      overflow: 'hidden',
      '@media (max-width: 768px)': {
        height: '200px',
      },
    },
    cardImage: { 
      width: '100%', 
      height: '100%', 
      objectFit: 'cover', 
      transition: 'transform 0.3s ease' 
    },
    cardContent: { 
      padding: '30px',
      '@media (max-width: 768px)': {
        padding: '20px',
      },
    },
    objectivesList: { 
      listStyle: 'none', 
      padding: 0, 
      margin: 0 
    },
    objectiveItem: { 
      display: 'flex', 
      alignItems: 'flex-start', 
      marginBottom: '15px', 
      lineHeight: '1.6' 
    },
    starIcon: { 
      color: '#1a237e', 
      flexShrink: 0, 
      marginTop: '4px', 
      marginRight: '12px' 
    },
    objectiveText: { 
      fontSize: '15px', 
      color: '#333333', 
      flex: 1, 
      lineHeight: '1.6' 
    },
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Section with Curve */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Aims & Objectives</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          <div style={styles.cardsWrapper}>
            {/* Left Card */}
            <div style={styles.card}>
              <div style={styles.imageContainer}>
                <img src={aims1Image} alt="Primary Aims" style={styles.cardImage} />
              </div>
              <div style={styles.cardContent}>
                <ul style={styles.objectivesList}>
                  {primaryObjectives.map((item, idx) => (
                    <li key={idx} style={styles.objectiveItem}>
                      <Star size={16} style={styles.starIcon} />
                      <span style={styles.objectiveText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          
            <div style={styles.card}>
              <div style={styles.imageContainer}>
                <img src={aims2Image} alt="Implementation Objectives" style={styles.cardImage} />
              </div>
              <div style={styles.cardContent}>
                <ul style={styles.objectivesList}>
                  {implementationObjectives.map((item, idx) => (
                    <li key={idx} style={styles.objectiveItem}>
                      <Star size={16} style={styles.starIcon} />
                      <span style={styles.objectiveText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
      `}</style>
    </div>
  );
};

// Primary objectives
const primaryObjectives = [
  "The advancement of dams planning, development, management, science & technology, research and education at International level.",
  "The establishment of an National forum for planners, administrators, managers, scientists, engineers, educators & others who are associated with dam engineering.",
  "Encouragement & collaboration with and support of International programmes in the fields of dam engineering including cooperation with other organizations, in the activities of common interest.",
  "To encourage membership in the Committee.",
  "To host the ICOLD Meetings.",
  "To provide an information service to all concerned with Dam Engineering about the development of techniques, new trends and experience gained by others to enable updating of knowledge.",
  "To allow specialists in the various disciplines to discuss their experiences, research work and of techniques at various fora.",
  "To act as a coordination body in India for International Commission on Large Dams."
];

// Implementation objectives
const implementationObjectives = [
  "By constituting of INCOLD Committees on the various topics in line with ICOLD technical committees.",
  "By circulating the draft reports/bulletins received from the Technical Committees of ICOLD among the experts in India to elicit their comments/suggestions. Discussions on these are included in the agenda of the Annual Meetings of ICOLD, held in various countries.",
  "To publish Newsletter Half yearly.",
  "To organize/conduct workshop and symposia at a regular interval to address the various issues in dam engineering.",
  "To publish technical literature and to contribute information on different aspects of water resources development and management related to dam.",
  "To provide forum for the decision makers, planners etc. to exchange information on the various issues such as dam safety evaluation, rehabilitation and resettlement, RCC dams, instrumentation of existing dams etc.",
  "To arrange contribution of more numbers of papers in the ICOLD Congress/Symposia/Workshops etc. projecting the national expertise in the field of dam engineering.",
  "Establishing cooperative arrangements and partnerships with key government agencies, professional organizations and major dam owners to increase INCOLD's effectiveness in the industry."
];

export default AimsObjectives;