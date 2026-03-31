
import React from 'react';
import pageBgImage from '../../assets/images/page-bg-1.png';
import './TechnicalCommittees.css';

const TechnicalCommittees = () => {
 
  const committees = [
    { code: 'A', name: 'COMPUTATIONAL ASPECTS OF ANALYSIS AND DESIGN OF DAMS (2025-28)' },
    { code: 'B', name: 'SEISMIC ASPECTS OF DAM DESIGN (2023-26)' },
    { code: 'C', name: 'HYDRAULICS FOR DAMS (2025-28)' },
    { code: 'D', name: 'CONCRETE DAMS (2024-27)' },
    { code: 'E', name: 'EMBANKMENT DAMS (2023-27)' },
    { code: 'F', name: 'ENGINEERING ACTIVITIES WITH THE PLANNING PROCESS FOR WATER RESOURCES PROJECTS (2025-26)' },
    { code: 'G', name: 'ENVIRONMENT (2025-28)' },
    { code: 'H', name: 'DAM SAFETY (2024-28)' },
    { code: 'IWS', name: 'HISTORICAL WATER STRUCTURE (Water Heritage) (2024-27)' },
    { code: 'J', name: 'PUBLIC SAFETY ADVANCED DAMS (2025-26)' },
    { code: 'K', name: 'ILDE (International List of Dam Experts) (ad hoc) (2024 - )' },
    { code: 'L', name: 'SEDIMENTATION OF RESERVOIRS (2023-26)' },
    { code: 'M', name: 'INTEGRATED OPERATION OF HYDROPOWER STATIONS AND RESERVOIRS (2023-27)' },
    { code: 'N', name: 'TAILINGS DAMS & WASTE LAGOONS (2023-27)' },
    { code: 'O', name: 'LEVEES (2025-26)' },
    { code: 'P', name: 'OPERATION, MAINTENANCE AND REHABILITATION OF DAMS (2023-26)' },
    { code: 'Q', name: 'PUBLIC AWARENESS AND EDUCATION (2025-28)' },
    { code: 'R', name: 'WORLD REGISTER OF DAMS AND DOCUMENTATION (2024-27)' },
    { code: 'S', name: 'CEMENTED MATERIAL DAMS (2025-28)' },
    { code: 'T', name: 'DAM SURVEILLANCE (2025-26)' },
    { code: 'U', name: 'RESETTLEMENT DUE TO RESERVOIRS (2025-28)' },
    { code: 'V', name: 'FLOOD EVALUATION AND DAM SAFETY (2024-26)' },
    { code: 'W', name: 'PROSPECTIVE AND NEW CHALLENGES FOR DAMS AND RESERVOIRS IN THE 21st CENTURY (2023-27) (AD HOC Committee)' },
    { code: 'TRS', name: 'TROPICAL RESIDUAL SOILS (2023-26)' },
    { code: 'U2', name: 'DAMS AND RIVER BASIN MANAGEMENT (2024-27)' }, // Changed from U to U2
    { code: 'V2', name: 'HYDROMECHANICAL EQUIPMENT (2023-26)' }, // Changed from V to V2
    { code: 'X', name: 'FINANCIAL AND ADVISORY (AD HOC Committee)' },
    { code: 'Y', name: 'CLIMATE CHANGE (2025-28)' },
    { code: 'Z', name: 'CAPACITY BUILDING AND DAMS (2024-28)' },
    { code: 'ZA1', name: 'WORLD DECLARATION ON THE ROLE OF DAM IN THE ENERGY TRANSITION AND CLIMATE CHANGE (2025-26) (Ad-hoc)' },
    { code: 'ZA2', name: 'GENDER DIVERSITY AND INCLUSION (2025-26) (Ad-hoc)' },
    { code: 'ZA3', name: 'Amendments to the Constitution and Bylaws (Ad Hoc Committee) (2025-27)' },
    { code: 'ZA4', name: 'Higher participation for underrepresented Nat. Cities in ICOLD annual Events (ad-hoc) (2025-26)' },
    { code: 'ZZ1', name: 'YOUNG PROFESSIONALS' }, // Changed from ZZ2 to ZZ1
    { code: 'ZX3', name: 'ICOLD BOARD' },
    { code: 'ZX4', name: 'Joined members of Committee E & M – Update of Bulletin 48A' },
    { code: 'ZX5', name: 'Dams & Sustainability group' },
    { code: 'ZZ2', name: 'REGIONAL CLUB ASIA (APG)' },
    { code: 'ZZ3', name: 'REGIONAL CLUB AMERICAS (INCA)' }, // Changed from ZZ2 to ZZ3
    { code: 'ZZ4', name: 'REGIONAL CLUB AFRICA (ARC)' }, // Changed from ZZ3 to ZZ4
    { code: 'ZZ5', name: 'REGIONAL CLUB EUROPE (EUR/COLD)' }, // Changed from ZZ4 to ZZ5
  ];

  return (
    <div className="technical-committees-wrapper">
      {/* Hero Section */}
      <div 
        className="technical-committees-hero"
        style={{ backgroundImage: `url(${pageBgImage})` }}
      >
        <div className="technical-committees-hero-overlay"></div>
        <div className="technical-committees-hero-content">
          <h1 className="technical-committees-hero-title">ICOLD Committees</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="technical-committees-main">
        <div className="technical-committees-content">
          <h2 className="technical-committees-section-title">Technical Committees</h2>
          
          <p className="technical-committees-description">
            Presently, ICOLD has <span className="technical-committees-highlight">41 Technical Committees</span> that address current technical issues related to the development and management of water resources. The listing of the ICOLD Committees is given hereafter. Each Technical Committee is given a mandate by the General Assembly and works for 3 or 4 years. Its works is published as a "Technical Bulletin". <span className="technical-committees-highlight">198 Technical Bulletins</span> have been published and are available for purchase. These publications can be purchased directly on our website here.
          </p>

          {/* Committees Table */}
          <div className="technical-committees-table-container">
            <table className="technical-committees-table">
              <thead>
                <tr>
                  <th className="technical-committees-table-header">CODE</th>
                  <th className="technical-committees-table-header">COMMITTEE NAME</th>
                </tr>
              </thead>
              <tbody>
                {committees.map((committee, index) => (
                  <tr key={index} className="technical-committees-table-row">
                    <td className="technical-committees-code-cell">{committee.code}</td>
                    <td className="technical-committees-name-cell">
                      {committee.name}
                      {committee.name.toLowerCase().includes('ad hoc') || 
                       committee.name.toLowerCase().includes('ad-hoc') ? (
                        <span className="technical-committees-adhoc-tag">Ad-hoc</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalCommittees;