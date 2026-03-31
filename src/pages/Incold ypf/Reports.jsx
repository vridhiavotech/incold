
import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import pageBgImage from '../../assets/images/page-bg-1.png';
import incoldR1Pdf from '../../assets/pdf/INCOLD-_R1.pdf';
import incoldR2Pdf from '../../assets/pdf/INCOLD_R2.pdf';
import chairYefPdf from '../../assets/pdf/Chair-YEF.pdf';

const Reports = () => {
  const [hoveredButton, setHoveredButton] = useState(null);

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
    buttonsWrapper: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      width: '100%',
      justifyItems: 'center',
    },
    reportButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      padding: '20px 40px',
      backgroundColor: '#c4ff00',
      color: '#000000',
      fontSize: '16px',
      fontWeight: 600,
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(196, 255, 0, 0.3)',
     
      height: '60px',
      width: '100%',
    },
    reportButtonHover: {
      backgroundColor: '#3da35d',
      color: '#ffffff',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 20px rgba(61, 163, 93, 0.4)',
    },
    iconWrapper: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  };

  const reports = [
    {
      id: 'report1',
      title: 'INCOLD YEF - Launch Report',
      pdf: incoldR1Pdf,
    },
    {
      id: 'report2',
      title: 'INCOLD YEF - Chair Message',
      pdf: chairYefPdf,
    },
    {
      id: 'report3',
      title: "India in ICOLD YEF's Board",
      pdf: incoldR2Pdf,
    },
  ];

  const handlePdfClick = (pdfUrl) => {
    window.open(pdfUrl, '_blank');
  };

  const getButtonStyle = (reportId) => {
    return hoveredButton === reportId
      ? { ...styles.reportButton, ...styles.reportButtonHover }
      : styles.reportButton;
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Section with Curve */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Reports</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          <div style={styles.buttonsWrapper}>
            {reports.map((report) => (
              <button
                key={report.id}
                style={getButtonStyle(report.id)}
                onClick={() => handlePdfClick(report.pdf)}
                onMouseEnter={() => setHoveredButton(report.id)}
                onMouseLeave={() => setHoveredButton(null)}
                aria-label={`Open ${report.title}`}
              >
                <span>{report.title}</span>
                <div style={styles.iconWrapper}>
                  <FileText size={24} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 32px !important;
          }
          .heroSection {
            height: 300px !important;
            border-radius: 0 0 50% 50% / 0 0 2% 2% !important;
          }
        }
        
        @media (max-width: 480px) {
          h1 {
            font-size: 28px !important;
          }
          button {
            font-size: 16px !important;
            padding: 16px 32px !important;
            min-width: 250px !important;
          }
        }
        
        /* Smooth transitions for all interactive elements */
        button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
      `}</style>
    </div>
  );
};

export default Reports;