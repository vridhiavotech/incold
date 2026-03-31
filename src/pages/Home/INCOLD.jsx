import React from 'react';
import pageBgImage from '../../assets/images/page-bg-1.png';

const ICOLD = () => {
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
      '@media (max-width: 768px)': {
        fontSize: '28px',
      },
    },
    mainContainer: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
    },
    contentSection: {
      animation: 'fadeIn 1s ease-in-out',
    },
    introText: {
      marginBottom: '30px',
      lineHeight: '1.7',
      fontSize: '16px',
      color: '#555',
      textAlign: 'justify',
    },
    introTextH2: {
      color: '#1a237e',
      borderBottom: '2px solid #1a237e',
      paddingBottom: '10px',
      marginTop: '40px',
      marginBottom: '20px',
      fontSize: '24px',
      fontWeight: '600',
    },
    tableContainer: {
      overflowX: 'auto',
      margin: '30px 0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderRadius: '8px',
      backgroundColor: 'white',
    },
    committeesTable: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: 'white',
      fontSize: '14px',
      minWidth: '800px',
    },
    tableHead: {
      backgroundColor: '#1a237e',
      color: 'white',
    },
    tableHeader: {
      padding: '16px 12px',
      textAlign: 'left',
      fontWeight: '600',
      borderRight: '1px solid rgba(255, 255, 255, 0.1)',
    },
    tableRow: {
      borderBottom: '1px solid #eaeaea',
      transition: 'background-color 0.3s ease',
      '&:nth-child(even)': {
        backgroundColor: '#f9f9f9',
      },
      '&:hover': {
        backgroundColor: '#f0f4ff',
      },
    },
    tableCell: {
      padding: '14px 12px',
      verticalAlign: 'top',
      lineHeight: '1.5',
      color: '#444',
      borderRight: '1px solid #eaeaea',
      '&:last-child': {
        borderRight: 'none',
      },
    },
    cellSno: {
      width: '60px',
      textAlign: 'center',
      fontWeight: '600',
    },
    cellCommittee: {
      width: '35%',
    },
    cellChairman: {
      width: '25%',
    },
    cellRep: {
      width: '40%',
    },
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* Header Section with Background Image and Curve */}
        <div style={styles.heroSection}>
          <div style={styles.heroOverlay}></div>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>ICOLD Committees</h1>
          </div>
        </div>

        {/* Content Section */}
        <div style={styles.mainContainer}>
          <div style={styles.contentSection}>
            <div style={styles.introText}>
              <p>
                Presently, ICOLD has 25 Technical Committees that address current technical issues 
                related to the development and management of water resources and INCOLD is being 
                represented in 11 Committees. The listing of the ICOLD Committees is given hereafter. 
                More than 170 Technical Bulletins have been published and are available for purchase. 
                These publications can be purchased directly from INCOLD Secretariat.
              </p>
              <h2 style={styles.introTextH2}>List of Committees with Indian Representatives:</h2>
            </div>

            {/* Table Section */}
            <div style={styles.tableContainer}>
              <table style={styles.committeesTable}>
                <thead style={styles.tableHead}>
                  <tr>
                    <th style={styles.tableHeader}>S.No</th>
                    <th style={styles.tableHeader}><strong>ICOLD Committee</strong></th>
                    <th style={styles.tableHeader}><strong>Chairman</strong></th>
                    <th style={styles.tableHeader}><strong>INCOLD Representative</strong></th>
                  </tr>
                </thead>
                <tbody>
                  {committeesData.map((committee, index) => (
                    <tr key={index} style={styles.tableRow}>
                      <td style={{...styles.tableCell, ...styles.cellSno}}>{committee.sno}</td>
                      <td style={{...styles.tableCell, ...styles.cellCommittee}}>{committee.committeeName}</td>
                      <td style={{...styles.tableCell, ...styles.cellChairman}}>{committee.chairman}</td>
                      <td style={{...styles.tableCell, ...styles.cellRep}}>{committee.representative}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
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
          
          table {
            font-size: 12px !important;
          }
          
          th, td {
            padding: 10px 8px !important;
          }
        }
        
        @media (max-width: 480px) {
          .heroTitle {
            font-size: 24px !important;
          }
          
          .introText {
            font-size: 14px !important;
          }
          
          .introTextH2 {
            font-size: 18px !important;
          }
        }
      `}</style>
    </div>
  );
};

const committeesData = [
  { sno: '1', committeeName: 'Computational aspects of analysis and design of dams (2023-25)', chairman: 'Mr. G. Mazza, Italy', representative: 'Dr. D. R. Kaushal, Professor, Department of Civil Engineering, Indian Institute of Technology, Hauz Khas, New Delhi – 110016' },
  { sno: '2', committeeName: 'Seismic aspects of dam design (2023-26)', chairman: 'Dr. M. Wieland, Switzerland', representative: 'Sh. R.K. Vishnoi, CMD THDC India Ltd. & NHPC Ltd.' },
  
  { "sno": "3", "committeeName": "Hydraulics for Dams (2021-25)", "chairman": "Mr. B.P. Machado, Brazil", "representative": "Prof. Deepak Khare, BIS Chair Professor & Professor (HAG), Dept. of Water Resources Development & Management, Indian Institute of Technology" },
  { "sno": "4", "committeeName": "Concrete Dams (2021-24)", "chairman": "Mr. M. Rogers, USA", "representative": "Sh. B. Parmar" },
  { "sno": "5", "committeeName": "Embankment dams (2023-27)", "chairman": "Mr. J-P. Tournier, Canada", "representative": "Sh. V. Tripathi" },
  { "sno": "6", "committeeName": "Engineering activities with the planning process for water resources projects (2014)", "chairman": "Mr. Richard Herweynen, Australia", "representative": "Dr. Viraj Loliyana, FAMS Design Solutions Pvt. Ltd." },
  { "sno": "7", "committeeName": "Environment (2020-25)", "chairman": "Mr. J-P. Chabal, France", "representative": "Dr. Vijay Prakash, Chief General Manager, NTPC Ltd. (As Co-opted Member) NTPC Ltd." },
  { "sno": "8", "committeeName": "Dam Safety (2021-24)", "chairman": "Mr. P. Zielinski, Canada", "representative": "Sh. R. Gupta, Former Chairman, CWC" },
  { "sno": "9", "committeeName": "Public safety around dams (2022-25)", "chairman": "Mr. Tony Bennett, Canada", "representative": "Sh. M.A.K.P Singh, Member Hydro" },
  { "sno": "10", "committeeName": "Sedimentation of reservoirs (2023-26)", "chairman": "Mr. M. Teal, USA", "representative": "Sh. D. K. Sharma" },
  { "sno": "11", "committeeName": "Integrated operation of hydropower stations and reservoirs (2023-27)", "chairman": "Mr. G. Chen, China", "representative": "–" },
  { "sno": "12", "committeeName": "Tailings dams & waste lagoons (2023-27)", "chairman": "Mr. H. McLeod, Canada", "representative": "Sh. R. M Biswal, Asst. Professor, NIT Roorkela" },
  { "sno": "13", "committeeName": "Levees (2018-24)", "chairman": "Mr. R. Tourment, France", "representative": "Sri Lingaraj Gouda, Engineer-in-Chief, Planning & Designs, Department of Water Resources" },
  { "sno": "14", "committeeName": "Operation, maintenance and rehabilitation of dams (2023-26)", "chairman": "Mr. A. Yziquel, France", "representative": "Sh. J. Iyer" },
  { "sno": "15", "committeeName": "Public awareness and education (2021-24)", "chairman": "Mr. P. Mulvihill, New Zealand", "representative": "Sh. N.L. Sharma, Chairman & Managing Director, SJVN Limited & BBMB" },
  { "sno": "16", "committeeName": "World register of dams and documentation (2021-24)", "chairman": "Mr. P. Le Delliou, France", "representative": "Sh. A.K. Singh, General Manager, THDC" },
  { "sno": "17", "committeeName": "Cemented Material for Dams (2020-25)", "chairman": "Mr. J. Jia Jinsheng, China", "representative": "Mr. A.K. Dinkar, Mr. Amit Gautam" },
  { "sno": "18", "committeeName": "Dam Surveillance (2023-24)", "chairman": "Mr. L. Hattingh, South Africa", "representative": "Sh. K.K. Singh, Director, Water Resources, EX – Regional ED NTPC Ltd." },
  { "sno": "19", "committeeName": "Resettlement due to Reservoirs", "chairman": "Mr. M. Tremblay, Canada", "representative": "SSNNL" },
  { "sno": "20", "committeeName": "Residual Tropical Soils (2020-23)", "chairman": "Mr. L. Deroo, France", "representative": "–" },
  { "sno": "21", "committeeName": "Flood evaluation and dam safety (2020-24)", "chairman": "Mr. E. Cifres, Spain", "representative": "Sh. P. M. Nanda, Executive Vice-President, Greenko Group" },
  { "sno": "22", "committeeName": "Prospective and New Challenges for Dams and Reservoirs in the 21st Century (2023-27) (Ad Hoc Committee)", "chairman": "Mr. J. Westermann, Canada", "representative": "Sh. B. Das, Executive Director, Soma Enterprise Ltd." },
  { "sno": "23", "committeeName": "Dams and river basin management (2021-24)", "chairman": "Mr. J. Polimon Lopez, Spain", "representative": "Sh. S. Sen" },
  { "sno": "24", "committeeName": "Hydro Mechanical Equipment (2023-26)", "chairman": "–", "representative": "Sh. S.K.G. Pandit, Chairman, KRMB & Member, CWC (Retd.)" },
  { "sno": "25", "committeeName": "Financial and advisory (Ad-hoc) (2012-13)", "chairman": "–", "representative": "–" },
  { "sno": "26", "committeeName": "Global Climate Change and Dams, Reservoirs, and Associated Water Resources (2023-24)", "chairman": "Mr. D. Aelbrecht, France", "representative": "Shri Tarun Agarwal" },
  { "sno": "27", "committeeName": "Capacity building and dams (Ad-hoc) (2017-21)", "chairman": "Mr. A. Nombre, Burkina Faso", "representative": "CWPRS/NWA" },
  { "sno": "28", "committeeName": "Capacity Building and Dams", "chairman": "A. Nombre", "representative": "–" },
  { "sno": "29", "committeeName": "World Declaration on the Role of Dams in the Energy Transition and Climate Change (Ad-hoc) (2023-25)", "chairman": "E. Cifres", "representative": "Sh. D.K. Sharma, Sh. A Pandya" },
  { "sno": "30", "committeeName": "Gender Diversity and Inclusion (Ad-hoc) (2023-25)", "chairman": "M. Bartsch", "representative": "Sh. Amit Gautam, SMEC" },
  { "sno": "31", "committeeName": "Joined members of Committee E & M – Update of Bulletin 48A", "chairman": "–", "representative": "Sh. V. Tripathi" },
  { "sno": "32", "committeeName": "Resettlement Due to Reservoirs (2021-24)", "chairman": "W. Xijiong", "representative": "–" },
  { "sno": "33", "committeeName": "Historical Water Structure (Water Heritage) (2021-24)", "chairman": "M. Safi", "representative": "Sh. Vijay Dangwal, Additional General Manager / Geologist -Expert, Rail Vikas Nigam Ltd." },
  { "sno": "34", "committeeName": "Tropical Residual Soils", "chairman": "A. Chraibi", "representative": "Sh. Vijay Dangwal, Additional General Manager / Geologist -Expert, Rail Vikas Nigam Ltd." },
  { "sno": "35", "committeeName": "Young Engineers", "chairman": "M. Klun", "representative": "Sh. Amit Gautam, SMEC" }

];

export default ICOLD;