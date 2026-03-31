import React, { useEffect, useRef } from 'react';
import { Link } from "react-router-dom";


import sponsor1 from '../../assets/images/s-1.jpg';
import sponsor2 from '../../assets/images/s-2.jpg';
import sponsor3 from '../../assets/images/s-3.jpg';
import sponsor4 from '../../assets/images/s-4.jpg';
import sponsor5 from '../../assets/images/s-5.jpg';
import sponsor6 from '../../assets/images/s-6.jpg';
import sponsor7 from '../../assets/images/s-7.jpg';
import sponsor8 from '../../assets/images/s-8.jpg';
import sponsor9 from '../../assets/images/s-9.jpg';
import sponsor10 from '../../assets/images/s-10.jpg';
import sponsor11 from '../../assets/images/s-11.jpg';
import sponsor12 from '../../assets/images/s-12.jpg';
import sponsor13 from '../../assets/images/s-13.jpg';


import eventBrochure from '../../assets/images/Untitled.jpg';
import subTheme from '../../assets/images/Sub-Theme.jpg';
import sponsorship from '../../assets/images/Sponsership.jpg';
import exhibition from '../../assets/images/Exibition-Oppuchunity.jpg';
import mediaPartner from '../../assets/images/NBMCW-Logo-Infra.jpg';


import brochurePDF from '../../assets/pdf/Brochure.pdf';
import guidelinesPDF from '../../assets/pdf/Guidelines.pdf';
import technicalProgramPDF from '../../assets/pdf/Technical program.pdf';
import proceedingPDF from '../../assets/pdf/Proceeding.pdf';


import pageBgImage from '../../assets/images/page-bg-1.png';


import chandrashekhar from '../../assets/images/Chandrashekhar.jpg';
import akGosain from '../../assets/images/ak-gosain.jpg';
import manabendraSaharia from '../../assets/images/Manabenra-saharia1.jpg';
import sanjayRana from '../../assets/images/Dr.Sanjay-Rana1.jpg';
import sandeepBatra from '../../assets/images/Sandeep-Batra.jpg';
import asiyaBegum from '../../assets/images/AsiyaBegum.jpg';
import sabinTP from '../../assets/images/Dr. Sabin T P.jpg';
import biswajeetDas from '../../assets/images/Biswajit-Das.jpg';
import ramjiSingh from '../../assets/images/Ramji-sing.jpg';
import surendraManjrekar from '../../assets/images/Dr. Surendra Manjrekar.jpg';
import sibatoshDebnath from '../../assets/images/Dr. Sibatosh Debnath.jpg';
import skManik from '../../assets/images/S-K-Manik.jpg';
import milindGokhale from '../../assets/images/Miling-gokhle.jpg';
import pierrePitteloud from '../../assets/images/Mr. Pierre-Yves Pitteloud.jpg';
import vijayKumar from '../../assets/images/Vijay-Kumar.jpg';
import adamPascale from '../../assets/images/Adam-Pascale.jpg';
import rajendra from '../../assets/images/rajendra.jpg';
import tanya from '../../assets/images/Dr. Tanya Sharma.jpg';
import minimolKorulla from '../../assets/images/Ms.-Minimol-Korulla.jpg';

const Forthcoming = () => {
  const speakerSlideRef = useRef(null);

  const speakers = [
    { name: 'Dr. J. Chandrashekhar Iyer', role: 'Former Chairman of CWC', image: chandrashekhar },
    { name: 'Dr. A. K. Gosain', role: 'Emeritus Professor', image: akGosain },
    { name: 'Dr. Manabendra Saharia', role: 'Associate Professor', image: manabendraSaharia },
    { name: 'Dr. Sanjay Rana', role: 'Managing Director', image: sanjayRana },
    { name: 'Mr. Sandeep Batra', role: 'Executive Director (Plg & Env.)', image: sandeepBatra },
    { name: 'Asiya Begum', role: 'Scientist engineer NRSC ISRO', image: asiyaBegum },
    { name: 'Dr. Sabin T P', role: 'Scientist - F, Indian Institute of Tropical Meteorology', image: sabinTP },
    { name: 'Mr. Biswajeet Das', role: 'Executive Director, Soma Enterprise Ltd', image: biswajeetDas },
    { name: 'Dr. Ramji Singh', role: 'Member – Dam Safety Review Panel (Govt. of Gujarat)', image: ramjiSingh },
    { name: 'Dr. Surendra Manjrekar', role: 'CMD - M/s Sunanda Speciality Coatings Pvt. Ltd.', image: surendraManjrekar },
    { name: 'Dr. Sibatosh Debnath', role: 'Sr. VP (Design & Engineering), Patel Engineering Limited', image: sibatoshDebnath },
    { name: 'S K MANIK', role: 'Hydromet Division, IMD', image: skManik },
    { name: 'Shri Milind Ganesh Gokhale', role: 'Member (Hydro) and Ex-officio Additional Secretary to the Government of India, CEA', image: milindGokhale },
    { name: 'Mr. Pierre-Yves Pitteloud', role: 'Senior Regional Advisor on DRR, CCA & RR in South Asia, Embassy of Switzerland', image: pierrePitteloud },
    { name: 'Mr. Vijay Kumar', role: 'Founder and Director – Jomiso Consulting Pvt Ltd', image: vijayKumar },
    { name: 'Mr. Adam Pascale', role: 'Chief Scientist – Seismology Research Centre (SRC), Melbourne, Australia', image: adamPascale },
    { name: 'Mr. Rajendra Singh', role: 'Member & HOD, NDSA', image: rajendra },
    { name: 'Dr. Tanya Sharma', role: 'Senior Manager, Carbon Project Development, IORA Ecological Solutions Pvt. Ltd.', image: tanya },
    { name: 'Ms. Minimol Korulla', role: 'Vice President-Technical, Maccaferri Environmental Solutions Pvt. Ltd.', image: minimolKorulla },
    // Placeholder speakers with no images
    { name: 'Shri Anil Jain, Chairman', role: 'National Dam Safety Authority (NDSA)', image: null },
    { name: 'Shri Rakesh Kashyap', role: 'Chief Engineer, Central Water Commission', image: null },
    { name: 'Dr. Ajay Pradhan', role: 'President & CEO, Cuttack Consulting Solution Services (C2S2)', image: null },
    { name: 'Shri Ranendra Sarma', role: 'Former Director (Technical), NEEPCO Ltd', image: null },
    { name: 'Shri A.K. Singh', role: 'President, INHA and Former CMD, NHPC', image: null },
    { name: 'Shri Vivek Gupta', role: 'Dy. General Manager, Field Engineering Services, Tapovan Vishnugad Hydro Power Project', image: null },
    { name: 'Shri B. Nagendra Reddy', role: 'Vice President, Aarvee Engineering Consultants Limited.', image: null },
    { name: 'Shri Harsh Dubey', role: 'Head of India, Rainmaker Technology Corporation', image: null },
    { name: 'Shri Madhuban Lal Maskay', role: 'Nepal', image: null },
    { name: 'Dr. Gagandeep Singh', role: 'Assistant Professor, NIDM', image: null },
    { name: 'Er Tana Tage, Director', role: 'Centre for Earth Sciences & Himalayan Studies', image: null },
    { name: 'Shri. Vasanthakumar V', role: 'Director, Flood Forecast Monitoring Dte, CWC', image: null },
    { name: 'D.P. Kanungo', role: 'Chief Scientist & Professor (AcSIR), CSIR', image: null },
    { name: 'Ms. Sanjeeta Kumari', role: 'Dy. General Manager, Hydro Engineering, NTPC', image: null },
    { name: 'Er. Revati Raman', role: 'Dy. General Manager (Civil), SJVN Limited', image: null },
    { name: 'Dr. Krishnendu Mondal', role: 'Scientist-D, MOEF&CC', image: null },
    { name: 'Shri Vishal Kaushik', role: 'Dy. General Manager, NTPC Ltd.', image: null },
    { name: 'Shri Vijay Dubey', role: 'Director, Jomiso Consulting Pvt. Ltd.', image: null },
    { name: 'Dr. Chetan Hazaree', role: 'Associate Vice President, MYK Arment Pvt. Ltd.', image: null },
    { name: 'Shri Amol Anand Patil', role: 'Business Development Manager, Sika India Pvt Limited', image: null },
    { name: 'Shri Kannappa Palaniappan', role: 'Co-Founders, IROV Technologies Private Limited', image: null },
    { name: 'Dr. Gopal Krishan', role: 'Scientist E, Hydrological Investigations Division, NIH', image: null },
    { name: 'Shri Varun Pruthi', role: 'Head Business Development & Sales, Jindal Stainless Limited', image: null },
    { name: 'Shri Suneet Manjavkar', role: 'Industry Head Water-Business Development, ESRI India Technologies Ltd.', image: null },
    { name: 'Dr. Ritesh Kumar', role: 'Assistant Professor, Department of Earthquake Engineering, Joint Faculty at CFSE, IIT Roorkee', image: null },
    { name: 'Mr. Mohammad Asim', role: 'Technical Sales Engineer Carpi India', image: null },
    { name: 'Dr. Rahul Saxena', role: 'Sc-G, IMD, India Meteorological Department', image: null },
    { name: 'Shri Piyush Dogra', role: 'Senior Environmental Specialist, World Bank', image: null },
    { name: 'Dr. Krishnendu Mondal, Scientist-D', role: 'Ministry of Environment Forest and Climate Change', image: null },
    { name: 'Shri Venkateswar Reddy B', role: 'Director, Aarvee Engineering Consultants', image: null },
    { name: 'Shri Nikhilesh Kumar', role: 'Co-founder & CEO - Climate Tech, Vassar Lab Climate Technology Company', image: null },
    { name: 'Mr. Suneet Manjavkar', role: 'Industry Head Water-Business Development, Esri India Technologies Ltd.', image: null },
    { name: 'Dr. Gagandeep Singh', role: 'Assistant Professor, NIDM', image: null },
    { name: 'Dr. Damodhar A.T', role: 'IFS, Director, Dehang-Debang Biosphere Reserve, Arunachal Pradesh', image: null }
  ];

  const sponsors = [
    { name: 'JSL', image: sponsor1 },
    { name: 'Jomiso', image: sponsor2 },
    { name: 'Sika', image: sponsor3 },
    { name: 'MYK', image: sponsor4 },
    { name: 'Megaplast', image: sponsor5 },
    { name: 'Geofabrics', image: sponsor6 },
    { name: 'Patel', image: sponsor7 },
    { name: 'Rainmaker', image: sponsor8 },
    { name: 'Carpi', image: sponsor9 },
    { name: 'Suma', image: sponsor10 },
    { name: 'GeoGeo', image: sponsor11 },
    { name: 'Parsan', image: sponsor12 },
    { name: 'Jomiso Logo', image: sponsor13 }
  ];

  useEffect(() => {
    if (speakerSlideRef.current) {
      const slideContent = speakerSlideRef.current.innerHTML;
      speakerSlideRef.current.innerHTML = slideContent + slideContent;
    }
  }, []);

  const styles = {
    pageWrapper: {
      margin: 0,
      padding: 0,
      width: '100%',
      overflowX: 'hidden'
    },
    container: {
      width: '100%',
      maxWidth: '100%',
      overflow: 'hidden',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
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
      marginBottom: '60px'
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)'
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      padding: '0 20px'
    },
    heroTitle: {
      fontSize: '48px',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      textShadow: '2px 2px 8px rgba(0,0,0,0.7)'
    },
    mainSection: {
      display: 'flex',
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      gap: '40px',
      alignItems: 'flex-start',
      padding: '0 20px 40px',
      boxSizing: 'border-box',
      flexWrap: 'wrap'
    },
    leftColumn: {
      flex: '1',
      display: 'flex',
      justifyContent: 'center',
      minWidth: '300px'
    },
    imageContainer: {
      width: '100%',
      maxWidth: '400px',
      overflow: 'hidden',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      backgroundColor: '#ffffff'
    },
    eventImage: {
      width: '100%',
      height: 'auto',
      display: 'block'
    },
    rightColumn: {
      flex: '1',
      minWidth: '300px'
    },
    title: {
      fontSize: '34px',
      fontWeight: '800',
      margin: '0 0 15px 0',
      color: '#1a5f7a',
      lineHeight: '1.2'
    },
    subtitle: {
      fontSize: '22px',
      color: '#2d7a9c',
      margin: '0 0 30px 0',
      fontWeight: '500',
      lineHeight: '1.3'
    },
    dateSection: {
      margin: '35px 0',
      paddingLeft: '15px',
      borderLeft: '4px solid #1a5f7a'
    },
    date: {
      fontSize: '22px',
      fontWeight: '700',
      margin: '0',
      color: '#1a5f7a'
    },
    venue: {
      fontSize: '18px',
      margin: '8px 0 0 0',
      color: '#444'
    },
    buttonContainer: {
      display: 'flex',
      gap: '20px',
      marginTop: '40px',
      flexWrap: 'wrap'
    },
    buttonOutline: {
      padding: '14px 32px',
      backgroundColor: '#1a5f7a',
      color: 'white',
      border: '2px solid #1a5f7a',
      borderRadius: '6px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s',
      textDecoration: 'none',
      display: 'inline-block'
    },
    speakersSection: {
      marginTop: '80px',
      width: '100%',
      maxWidth: '1200px',
      margin: '80px auto 0',
      padding: '0 20px',
      boxSizing: 'border-box'
    },
    sectionTitle: {
      fontSize: '36px',
      fontWeight: '800',
      textAlign: 'center',
      margin: '0 0 50px 0',
      color: '#1a5f7a',
      position: 'relative',
      paddingBottom: '15px'
    },
    titleUnderline: {
      position: 'absolute',
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '80px',
      height: '4px',
      backgroundColor: '#1a5f7a',
      borderRadius: '2px'
    },
    speakerContainer: {
      position: 'relative',
      overflow: 'hidden',
      width: '100%',
      padding: '10px 0'
    },
    speakerSlide: {
      display: 'flex',
      gap: '15px',
      width: 'max-content',
      animation: 'slide 120s linear infinite',
      willChange: 'transform'
    },
    speakerCard: {
      width: '220px',
      textAlign: 'center',
      padding: '20px',
      borderRadius: '12px',
      backgroundColor: '#ffffff',
      transition: 'transform 0.3s, box-shadow 0.3s',
      flexShrink: '0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    },
    speakerImageContainer: {
      width: '160px',
      height: '160px',
      borderRadius: '50%',
      margin: '0 auto 20px',
      overflow: 'hidden',
      border: '4px solid white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f0f8ff'
    },
    speakerImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    placeholderIcon: {
      width: '80px',
      height: '80px',
      color: '#1a5f7a'
    },
    speakerName: {
      fontSize: '20px',
      fontWeight: '700',
      margin: '0 0 10px 0',
      color: '#1a5f7a'
    },
    speakerRole: {
      fontSize: '15px',
      color: '#444',
      lineHeight: '1.5',
      margin: '0 0 5px 0',
      fontWeight: '600'
    },
    gradientLeft: {
      position: 'absolute',
      top: '0',
      left: '0',
      width: '100px',
      height: '100%',
      background: 'linear-gradient(to right, #f5f5f5, transparent)',
      pointerEvents: 'none',
      zIndex: '2'
    },
    gradientRight: {
      position: 'absolute',
      top: '0',
      right: '0',
      width: '100px',
      height: '100%',
      background: 'linear-gradient(to left, #f5f5f5, transparent)',
      pointerEvents: 'none',
      zIndex: '2'
    },
    sponsorsSection: {
      marginTop: '80px',
      width: '100%',
      maxWidth: '1200px',
      margin: '80px auto 0',
      padding: '0 20px',
      boxSizing: 'border-box'
    },
    sponsorGrid: {
      display: 'flex',
      justifyContent: 'center',
      gap: '40px',
      flexWrap: 'wrap',
      alignItems: 'center'
    },
    sponsorCard: {
      width: '180px',
      height: '100px',
      backgroundColor: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    sponsorImage: {
      width: '90%',
      height: 'auto',
      maxHeight: '80px',
      objectFit: 'contain'
    },
    mediaPartnerSection: {
      marginTop: '80px',
      width: '100%',
      maxWidth: '1200px',
      margin: '80px auto 0',
      padding: '0 20px',
      boxSizing: 'border-box'
    },
    infoSection: {
      marginTop: '80px',
      width: '100%',
      maxWidth: '1200px',
      margin: '80px auto 0',
      padding: '0 20px 60px',
      boxSizing: 'border-box'
    },
    infoImageContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '40px'
    },
    infoImageWrapper: {
      width: '100%',
      maxWidth: '900px',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
      backgroundColor: '#ffffff'
    },
    infoImage: {
      width: '100%',
      height: 'auto',
      display: 'block'
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        <style>
          {`
            @keyframes slide {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            
            .speaker-container {
              position: relative;
              overflow: hidden;
              width: 100%;
              padding: 10px 0;
              mask-image: linear-gradient(to right, transparent, black 100px, black calc(100% - 100px), transparent);
              -webkit-mask-image: linear-gradient(to right, transparent, black 100px, black calc(100% - 100px), transparent);
            }
            
            .speaker-container:hover .speaker-slide {
              animation-play-state: paused !important;
            }
            
            .speaker-card:hover {
              transform: translateY(-10px);
              box-shadow: 0 10px 25px rgba(26, 95, 122, 0.15);
            }
            
            .sponsor-card:hover {
              transform: translateY(-5px);
              box-shadow: 0 6px 16px rgba(0,0,0,0.12);
            }
            
            .button-outline:hover {
              background-color: #f0f8ff;
              color: #1a5f7a;
            }
            
            @media (max-width: 768px) {
              .hero-section {
                height: 300px !important;
                border-radius: 0 0 50% 50% / 0 0 2% 2% !important;
              }
              
              .hero-title {
                font-size: 32px !important;
              }
              
              .main-section {
                flex-direction: column;
              }
              
              .title {
                font-size: 28px !important;
              }
              
              .subtitle {
                font-size: 18px !important;
              }
              
              .section-title {
                font-size: 28px !important;
              }
              
              .speaker-card {
                width: 180px !important;
              }
              
              .speaker-image-container {
                width: 120px !important;
                height: 120px !important;
              }
              
              .speaker-slide {
                animation: slide 100s linear infinite !important;
              }
            }
          `}
        </style>

        <div style={styles.heroSection} className="hero-section">
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle} className="hero-title">Forthcoming</h1>
          </div>
        </div>

        <div style={styles.mainSection} className="main-section">
          <div style={styles.leftColumn}>
            <div style={styles.imageContainer}>
              <img src={eventBrochure} alt="Event Brochure" style={styles.eventImage} />
            </div>
          </div>

          <div style={styles.rightColumn}>
            <h1 style={styles.title} className="title">
              CLIMATE-RESILIENT DAMS AND HYDROPOWER INFRASTRUCTURE
            </h1>
            <p style={styles.subtitle} className="subtitle">
              INTEGRATING ENVIRONMENTAL SUSTAINABILITY IN PLANNING AND DEVELOPMENT
            </p>

            <div style={styles.dateSection}>
              <p style={styles.date}>29-30 January 2026</p>
              <p style={styles.venue}>Scope Convention Center, Lodhi Road, New Delhi</p>
            </div>

            <div style={styles.buttonContainer}>
              <a href={proceedingPDF} target="_blank" rel="noopener noreferrer" style={styles.buttonOutline} className="button-outline">
                Proceeding 2026
              </a>
               <a 
  href="/downloads/climate-resilient-dams/Program-Power.html"
  target="_blank"
  rel="noopener noreferrer"
  style={styles.buttonOutline}
  className="button-outline"
>
  Presentation
</a>


            <a 
            href="/downloads/photos.zip"
            download
            style={styles.buttonOutline}
            className="button-outline"
           >
             Download Photographs
           </a>

              <a href={brochurePDF} target="_blank" rel="noopener noreferrer" style={styles.buttonOutline} className="button-outline">
                Brochure
              </a>
              <a href={guidelinesPDF} target="_blank" rel="noopener noreferrer" style={styles.buttonOutline} className="button-outline">
                Guidelines
              </a>
              <a href={technicalProgramPDF} target="_blank" rel="noopener noreferrer" style={styles.buttonOutline} className="button-outline">
                Technical Program
              </a>
            </div>
          </div>
        </div>

        <div style={styles.speakersSection}>
          <h2 style={styles.sectionTitle} className="section-title">
            Speakers
            <div style={styles.titleUnderline}></div>
          </h2>

          <div style={styles.speakerContainer} className="speaker-container">
            <div style={styles.speakerSlide} className="speaker-slide" ref={speakerSlideRef}>
              {speakers.map((speaker, index) => (
                <div key={index} style={styles.speakerCard} className="speaker-card">
                  <div style={styles.speakerImageContainer} className="speaker-image-container">
                    {speaker.image ? (
                      <img src={speaker.image} alt={speaker.name} style={styles.speakerImage} />
                    ) : (
                      <svg style={styles.placeholderIcon} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    )}
                  </div>
                  <h3 style={styles.speakerName}>{speaker.name}</h3>
                  <div style={styles.speakerRole}>
                    <p style={{margin: '0 0 5px 0', fontWeight: '600'}}>{speaker.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.gradientLeft}></div>
            <div style={styles.gradientRight}></div>
          </div>
        </div>

        <div style={styles.sponsorsSection}>
          <h3 style={{...styles.sectionTitle, fontSize: '32px'}} className="section-title">
            Our Sponsors
            <div style={{...styles.titleUnderline, width: '120px'}}></div>
          </h3>

          <div style={styles.sponsorGrid}>
            {sponsors.map((sponsor, index) => (
              <div key={index} style={styles.sponsorCard} className="sponsor-card">
                <img src={sponsor.image} alt={sponsor.name} style={styles.sponsorImage} />
              </div>
            ))}
          </div>
        </div>

        {/* Media Partner Section */}
        <div style={styles.mediaPartnerSection}>
          <h3 style={{...styles.sectionTitle, fontSize: '32px'}} className="section-title">
            Media Partner
            <div style={{...styles.titleUnderline, width: '90px'}}></div>
          </h3>

          <div style={styles.sponsorGrid}>
            <div style={styles.sponsorCard} className="sponsor-card">
              <img src={mediaPartner} alt="NBMCW" style={styles.sponsorImage} />
            </div>
          </div>
        </div>

        {/* Event Information Section */}
        <div style={styles.infoSection}>
          <h3 style={{...styles.sectionTitle, fontSize: '32px'}} className="section-title">
            Event Information
            <div style={{...styles.titleUnderline, width: '120px'}}></div>
          </h3>

          <div style={styles.infoImageContainer}>
            <div style={styles.infoImageWrapper}>
              <img src={subTheme} alt="Sub Theme" style={styles.infoImage} />
            </div>
          </div>

          <div style={styles.infoImageContainer}>
            <div style={styles.infoImageWrapper}>
              <img src={sponsorship} alt="Sponsorship" style={styles.infoImage} />
            </div>
          </div>

          <div style={styles.infoImageContainer}>
            <div style={styles.infoImageWrapper}>
              <img src={exhibition} alt="Exhibition Opportunity" style={styles.infoImage} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forthcoming;