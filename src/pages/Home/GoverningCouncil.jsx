import React, { useState, useEffect, useRef } from 'react';
import { User } from 'lucide-react';
import dkSharmaImage from '../../assets/images/council-1.jpg';
import pageBgImage from '../../assets/images/page-bg-1.png';

const GoverningCouncil = () => {
  const [clickedCards, setClickedCards] = useState(new Set());
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.dataset.section]));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sectionRefs.current).forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleCardClick = (sectionKey, index) => {
    const cardId = `${sectionKey}-${index}`;
    setClickedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const styles = {
    pageWrapper: { 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      overflowX: 'hidden',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    container: {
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
      padding: '40px 20px',
    },
    section: {
      marginBottom: '50px',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    },
    sectionVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    sectionHeader: {
      textAlign: 'center',
      marginBottom: '30px',
    },
    sectionTitle: {
      fontSize: '28px',
      fontWeight: 600,
      color: '#1a237e',
      margin: '0 0 10px',
    },
    underline: {
      height: '3px',
      width: '80px',
      backgroundColor: '#1a237e',
      margin: '0 auto',
    },
    presidentSection: {
      textAlign: 'center',
      marginBottom: '50px',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    },
    presidentSectionVisible: {
      opacity: 1,
      transform: 'translateY(0)',
    },
    presidentTitle: {
      fontSize: '28px',
      fontWeight: 600,
      color: '#1a237e',
      margin: '0 0 30px',
    },
    presidentCard: {
      maxWidth: '500px',
      margin: '0 auto',
    },
    presidentImageContainer: {
      width: '200px',
      height: '200px',
      margin: '0 auto 20px',
      borderRadius: '50%',
      overflow: 'hidden',
      border: '5px solid #f0f0f0',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    },
    presidentImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    presidentName: {
      fontSize: '24px',
      fontWeight: 600,
      color: '#1a237e',
      margin: '0 0 10px',
    },
    presidentPosition: {
      fontSize: '18px',
      color: '#666666',
      margin: 0,
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '30px',
      marginTop: '30px',
    },
    memberCard: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      textAlign: 'center',
      padding: '25px 20px',
      cursor: 'pointer',
      opacity: 0,
      transform: 'translateY(20px)',
      animation: 'fadeInUp 0.5s ease-out forwards',
    },
    memberIcon: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 15px',
      transition: 'all 0.3s ease',
    },
    memberName: {
      fontSize: '18px',
      fontWeight: 600,
      color: '#1a237e',
      margin: '0 0 8px',
      lineHeight: '1.4',
    },
    memberPosition: {
      fontSize: '14px',
      color: '#666666',
      margin: 0,
      lineHeight: '1.5',
    },
  };

  const councilData = {
    president: {
      name: "Shri D.K Sharma",
      position: "Member INCOLD & President ICOLD",
      image: dkSharmaImage
    },
    vicePresidents: [
      { name: "Shri Atul Jain", position: "Chairman CWC" },
      { name: "Shri R. K. Agarwal", position: "CMD WAPCOS" }
    ],
    members: [
      { name: "Shri A.B. Pandya", position: "Former Chairman, CWC" },
      { name: "Shri M. Gopalakrishnan", position: "Hon. Secretary General, ICID" },
      { name: "Dr. D.V. Thareja", position: "Former Member – D&R, CWC" },
      { name: "Shri S.P. Sen", position: "Former Director – Tech., NHPC" },
      { name: "Shri S.K. Sibal", position: "CE – Designs, CWC" },
      { name: "Shri J.S. Bawa", position: "Chief Engineer – Hydro, CEA" },
      { name: "Shri Rajendra Singh Garhwal", position: "Director General, GSI" }
    ],
    powerCorporations: [
      { name: "Shri Vinay Kumar, RED", position: "Hydro, NTPC Ltd." },
      { name: "Shri V.K. Singh", position: "Chairman and Managing Director-Tech., NEEPCO Ltd." },
      { name: "Shri Sanjeev Gupta", position: "GM – Designs, SJNL Ltd." },
      { name: "Shri Narendra Kumar", position: "Director (Tech.), KPCL" },
      { name: "Shri Vivek Kapadia", position: "Director (Civil), SSINL" },
      { name: "Shri A.B. Pandya", position: "Former Chairman, CWC" },
      { name: "Shri N.Laxmanrao Peshve", position: "KES, Managing Director, UJNL" },
      { name: "Shri B.S Shivakumar", position: "KES, Managing Director, Krishna Bhaga Jala Nigam Limited" },
      { name: "Shri Mallikarjuna B.Gunge", position: "Managing Director, KNNL" },
    ],
    stateIrrigation: [
      { name: "Shri B.S Swami", position: "Secretary (Project Coordination), WRD, Maharashtra" },
      { name: "Shri Rakesh Singh", position: "Addl. Chief Secretary (Major & Medium Irrigation), WRD, Karnataka" },
      { name: "Shri Biju D.", position: "Chief Engineer (Irr. & Adm.), WRD, Kerala" },
      { name: "Shri Rajendra Kumar Pareek", position: "Chief Engineer & Director General, WRD, Govt. of Rajasthan" },
      { name: "Shri Rajeev Sukikar", position: "Member – Engg., NVDA, WRD, Madhya Pradesh" },
      { name: "Shri M S Dawer", position: "Engineer-in-Chief, WRD, Madhya Pradesh" },
      { name: "Shri Ashmi Kumar Mohapatra", position: "Engineer-in-Chief, P&D, Bhubaneswar" },
      { name: "Shri Er.K.Ramamoorthy", position: "Engineer-in-Chief, WRD, Chief Engineer (General) PWD" },
    ],
    consultants: [
      { name: "MS. Neeta Arora", position: "Director, SMEC" },
      { name: "Shri Amitabh Tripathi", position: "Senior Executive Director, WAPCOS Limited" },
      { name: "Shri Hari Saxena", position: "Vice President at AF Consult" },
    ],
    researchInstitutions: [
      { name: "Shri S.K Agarwal", position: "Director, CWPRS" },
      { name: "Shri Dr.R.Chitra", position: "Director, CSMRS" },
      { name: "Shri R.V. Panse", position: "Director General, MERI" },
      { name: "Shri K.A.Keshvani", position: "Chief Engineer & Director, GERI" },
    ],
    damConstructionAgencies: [
      { name: "Shri D.P.Goyal", position: "Jaiprakash Associates Ltd" },
      { name: "Shri R.K. Khali", position: "Project Director, Hydro, HCC Ltd." },
      { name: "Shri S.V.Desai", position: "Wholetime Director & Sr. Executive Vice President (Civil Infrastructure)" },
      { name: "Shri Sunil D Sapre", position: "Director, Patel Engg. Limited" },
    ],
  };

  const renderMemberCard = (member, index, sectionKey) => {
    const cardId = `${sectionKey}-${index}`;
    const isClicked = clickedCards.has(cardId);
    
    return (
      <div 
        key={index} 
        style={{
          ...styles.memberCard,
          backgroundColor: isClicked ? '#ffffff' : '#ffffff',
          borderTop: isClicked ? '4px solid #ffffff' : '4px solid #1a237e',
          boxShadow: isClicked ? '0 8px 25px rgba(0,0,0,0.15)' : '0 3px 10px rgba(0,0,0,0.08)',
          animationDelay: `${index * 0.1}s`
        }}
        onClick={() => handleCardClick(sectionKey, index)}
      >
        <div style={{
          ...styles.memberIcon,
          backgroundColor: isClicked ? '#ffffff' : '#1a237e',
          border: isClicked ? '3px solid #1a237e' : 'none',
        }}>
          <User size={35} color={isClicked ? "#1a237e" : "#ffffff"} />
        </div>
        <h3 style={styles.memberName}>{member.name}</h3>
        <p style={styles.memberPosition}>{member.position}</p>
      </div>
    );
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Banner */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>INCOLD GOVERNING COUNCIL (2022-2024)</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          
          {/* President Section */}
          <div 
            ref={el => sectionRefs.current['president'] = el}
            data-section="president"
            style={{
              ...styles.presidentSection,
              ...(visibleSections.has('president') ? styles.presidentSectionVisible : {})
            }}
          >
            <h2 style={styles.presidentTitle}>Member INCOLD & President ICOLD</h2>
            <div style={styles.presidentCard}>
              <div style={styles.presidentImageContainer}>
                <img 
                  src={councilData.president.image} 
                  alt={councilData.president.name}
                  style={styles.presidentImage}
                />
              </div>
              <h3 style={styles.presidentName}>{councilData.president.name}</h3>
              <p style={styles.presidentPosition}>{councilData.president.position}</p>
            </div>
          </div>

          {/* Vice Presidents */}
          <div 
            ref={el => sectionRefs.current['vicePresidents'] = el}
            data-section="vicePresidents"
            style={{
              ...styles.section,
              ...(visibleSections.has('vicePresidents') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Vice President</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '30px',
              marginTop: '30px',
              justifyContent: 'center',
            }}>
              {councilData.vicePresidents.map((vp, index) => {
                const cardId = `vicePresidents-${index}`;
                const isClicked = clickedCards.has(cardId);
                return (
                  <div 
                    key={index} 
                    style={{
                      ...styles.memberCard,
                      width: '300px',
                      flex: '0 0 300px',
                      backgroundColor: '#ffffff',
                      borderTop: isClicked ? '4px solid #ffffff' : '4px solid #1a237e',
                      boxShadow: isClicked ? '0 8px 25px rgba(0,0,0,0.15)' : '0 3px 10px rgba(0,0,0,0.08)',
                      animationDelay: `${index * 0.1}s`
                    }}
                    onClick={() => handleCardClick('vicePresidents', index)}
                  >
                    <div style={{
                      ...styles.memberIcon,
                      backgroundColor: isClicked ? '#ffffff' : '#1a237e',
                      border: isClicked ? '3px solid #1a237e' : 'none',
                    }}>
                      <User size={40} color={isClicked ? "#1a237e" : "#ffffff"} />
                    </div>
                    <h3 style={styles.memberName}>{vp.name}</h3>
                    <p style={styles.memberPosition}>{vp.position}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Members */}
          <div 
            ref={el => sectionRefs.current['members'] = el}
            data-section="members"
            style={{
              ...styles.section,
              ...(visibleSections.has('members') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Members</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.members.map((member, index) => renderMemberCard(member, index, 'members'))}
            </div>
          </div>

          {/* Power Corporations */}
          <div 
            ref={el => sectionRefs.current['powerCorporations'] = el}
            data-section="powerCorporations"
            style={{
              ...styles.section,
              ...(visibleSections.has('powerCorporations') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Power Corporations</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.powerCorporations.map((member, index) => renderMemberCard(member, index, 'powerCorporations'))}
            </div>
          </div>

          {/* State Irrigation Department */}
          <div 
            ref={el => sectionRefs.current['stateIrrigation'] = el}
            data-section="stateIrrigation"
            style={{
              ...styles.section,
              ...(visibleSections.has('stateIrrigation') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>State Irrigation Department</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.stateIrrigation.map((member, index) => renderMemberCard(member, index, 'stateIrrigation'))}
            </div>
          </div>

          {/* Consultants */}
          <div 
            ref={el => sectionRefs.current['consultants'] = el}
            data-section="consultants"
            style={{
              ...styles.section,
              ...(visibleSections.has('consultants') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Consultants</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.consultants.map((member, index) => renderMemberCard(member, index, 'consultants'))}
            </div>
          </div>

          {/* Research Institutions */}
          <div 
            ref={el => sectionRefs.current['researchInstitutions'] = el}
            data-section="researchInstitutions"
            style={{
              ...styles.section,
              ...(visibleSections.has('researchInstitutions') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Research Institutions</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.researchInstitutions.map((member, index) => renderMemberCard(member, index, 'researchInstitutions'))}
            </div>
          </div>

          {/* Dam Construction Agencies */}
          <div 
            ref={el => sectionRefs.current['damConstructionAgencies'] = el}
            data-section="damConstructionAgencies"
            style={{
              ...styles.section,
              ...(visibleSections.has('damConstructionAgencies') ? styles.sectionVisible : {})
            }}
          >
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Dam Construction Agencies</h2>
              <div style={styles.underline}></div>
            </div>
            <div style={styles.gridContainer}>
              {councilData.damConstructionAgencies.map((member, index) => renderMemberCard(member, index, 'damConstructionAgencies'))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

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

export default GoverningCouncil;