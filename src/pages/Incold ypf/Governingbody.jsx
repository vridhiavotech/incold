
import React, { useState } from 'react';
import governingBodyImage from '../../assets/images/Governing_Body-1.jpg';
import pageBgImage from '../../assets/images/page-bg-1.png';

const GoverningBody = () => {
  const [selectedRow, setSelectedRow] = useState(null);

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
    sectionTitle: {
      fontSize: '32px',
      fontWeight: 600,
      color: '#1a237e',
      textAlign: 'center',
      marginBottom: '40px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    imageContainer: {
      width: '100%',
      marginBottom: '50px',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    bodyImage: {
      width: '100%',
      height: 'auto',
      display: 'block',
    },
    tableWrapper: {
      width: '100%',
      overflowX: 'auto',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      WebkitOverflowScrolling: 'touch',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      minWidth: '320px',
    },
    tableHeader: {
      backgroundColor: '#1a237e',
      color: '#ffffff',
    },
    th: {
      padding: '16px',
      textAlign: 'left',
      fontWeight: 600,
      fontSize: '15px',
      borderBottom: '2px solid #0d47a1',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    tr: {
      borderBottom: '1px solid #e0e0e0',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    trHover: {
      backgroundColor: '#e3f2fd',
    },
    trSelected: {
      backgroundColor: '#bbdefb',
      transform: 'scale(1.01)',
    },
    td: {
      padding: '14px 16px',
      fontSize: '14px',
      color: '#333333',
    },
    tdDesignation: {
      fontWeight: 500,
      color: '#1a237e',
    },
    tdName: {
      fontWeight: 500,
    },
  };

  const governingBodyData = [
    { designation: 'Chair', name: 'Amit Gautam', organization: 'WAPCOS, Gurugram' },
    { designation: 'Vice Chair', name: 'Abhinav Srivastav', organization: 'CWC, New Delhi' },
    { designation: 'Secretary - Technical', name: 'Dr. Riya Bhowmik', organization: 'IIT Jammu, J&K' },
    { designation: 'Secretary - Technical', name: 'Ashutosh Anand', organization: 'CWC, New Delhi' },
    { designation: 'Secretary - Technical', name: 'Dr. Nishant Roy', organization: 'BITS Pilani, Rajasthan' },
    { designation: 'Secretary - Media', name: 'Dr. Viraj Lolaniya', organization: 'FAMS, Gujarat' },
    { designation: 'Secretary - Resource Management', name: 'Ankur Sharma', organization: 'NHPC, Faridabad' },
    { designation: 'Secretary - Outsourcing', name: 'Prince Kaley', organization: 'SMEC, Gurugram' },
    { designation: 'Secretary - Coordination', name: 'Ashish Kumar', organization: 'THDC, Uttarakhand' },
  ];

  const handleRowClick = (index) => {
    setSelectedRow(selectedRow === index ? null : index);
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Hero Section with Curve */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Governing Body</h1>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContainer}>
          <h2 style={styles.sectionTitle}>INCOLD-YPF Governing Council Composition</h2>

          {/* Governing Body Image */}
          <div style={styles.imageContainer}>
            <img 
              src={governingBodyImage} 
              alt="INCOLD-YPF Governing Council" 
              style={styles.bodyImage} 
            />
          </div>

          {/* Governing Body Table */}
          <div style={styles.tableWrapper} className="tableWrapper">
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.th}>Designation</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Organization</th>
                </tr>
              </thead>
              <tbody>
                {governingBodyData.map((member, index) => (
                  <tr
                    key={index}
                    style={{
                      ...styles.tr,
                      ...(selectedRow === index ? styles.trSelected : {}),
                    }}
                    onClick={() => handleRowClick(index)}
                    onMouseEnter={(e) => {
                      if (selectedRow !== index) {
                        e.currentTarget.style.backgroundColor = '#e3f2fd';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedRow !== index) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    <td style={{ ...styles.td, ...styles.tdDesignation }}>
                      {member.designation}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdName }}>
                      {member.name}
                    </td>
                    <td style={styles.td}>
                      {member.organization}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        }

        @media (max-width: 600px) {
          table {
            font-size: 13px;
            display: block;
            overflow-x: auto;
            white-space: nowrap;
          }
          
          thead {
            display: table-header-group;
          }
          
          tbody {
            display: table-row-group;
          }
          
          tr {
            display: table-row;
          }
          
          th, td {
            display: table-cell;
            padding: 12px 10px !important;
            min-width: 100px;
          }
          
          th:first-child,
          td:first-child {
            min-width: 140px;
          }
          
          th:nth-child(2),
          td:nth-child(2) {
            min-width: 120px;
          }
          
          th:last-child,
          td:last-child {
            min-width: 150px;
          }
        }

        @media (max-width: 400px) {
          table {
            font-size: 12px;
          }
          
          th, td {
            padding: 10px 8px !important;
            min-width: 90px;
          }
          
          th:first-child,
          td:first-child {
            min-width: 120px;
          }
          
          th:nth-child(2),
          td:nth-child(2) {
            min-width: 100px;
          }
          
          th:last-child,
          td:last-child {
            min-width: 130px;
          }
        }

        /* Smooth scrolling for touch devices */
        .tableWrapper {
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
        }

        /* Custom scrollbar for better UX */
        .tableWrapper::-webkit-scrollbar {
          height: 8px;
        }

        .tableWrapper::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        .tableWrapper::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }

        .tableWrapper::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default GoverningBody;