
import React, { useRef, useEffect } from "react";
import pageBgImage from "../../assets/images/page-bg-1.png";
import "./Membership.css";

const JoinIncold = () => {
  const animatedRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fadeInDown");
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !animatedRefs.current.includes(el)) {
      animatedRefs.current.push(el);
    }
  };

  return (
    <div className="membership-page-wrapper">
      <div className="membership-container">
        <div 
          className="membership-hero-section"
          style={{ backgroundImage: `url(${pageBgImage})` }}
        >
          <div className="membership-hero-overlay"></div>
          <div className="membership-hero-content">
            <h1 className="membership-hero-title">Join INCOLD</h1>
          </div>
        </div>

        <div style={styles.mainContainer}>
          <div 
            style={styles.card} 
            ref={addRef}
            className="membership-content-card"
          >
            <h2 style={styles.h2}>Individual Membership</h2>
            <p style={styles.paragraph}>
              All individual members receive the <strong>INCOLD Journal</strong>, enjoy discounts on INCOLD publications, and benefit from reduced registration fees for INCOLD conferences, workshops, and training programmes.
            </p>
            <div className="membership-table-wrapper">
              <table className="membership-table">
                <thead>
                  <tr>
                    <th>Membership Type</th>
                    <th>Eligibility</th>
                    <th>Subscription Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Young Member</strong></td>
                    <td>Below 35 years of age or enrolled as a research student</td>
                    <td>Rs. 500/- + 18% GST (Annual)</td>
                  </tr>
                  <tr>
                    <td><strong>Regular</strong></td>
                    <td>Professionals with established competence in the field of dams</td>
                    <td>Rs. 1,000/- + 18% GST (Annual)</td>
                  </tr>
                  <tr>
                    <td><strong>Life Member</strong></td>
                    <td>Individuals meeting membership criteria</td>
                    <td>Rs. 10,000/- + 18% GST (One-time for 10 years)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div 
            style={styles.card} 
            ref={addRef}
            className="membership-content-card"
          >
            <h2 style={styles.h2}>Institutional Member</h2>
            <p style={styles.paragraph}>
              Institutional members support INCOLD and the dam profession. Membership provides recognition and benefits for organizations involved in water resources, hydropower, and dam engineering.
            </p>
            <div className="membership-table-wrapper">
              <table className="membership-table">
                <thead>
                  <tr>
                    <th>Membership Type</th>
                    <th>Fee</th>
                    <th>GST (18%)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Annual Membership</strong></td>
                    <td>Rs. 20,000/-</td>
                    <td>+ 18% GST</td>
                  </tr>
                  <tr>
                    <td><strong>Life Membership (10 years)</strong></td>
                    <td>Rs. 2,00,000/-</td>
                    <td>+ 18% GST</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={styles.paragraph}>
              You are kindly requested to remit the membership subscription fee either by a bank demand draft or cheque (payable at par in New Delhi), drawn in favour of <em>"Committee for International Commission on Large Dams, India"</em>, or via bank transfer to the account details provided below.
            </p>
          </div>

          <div 
            style={styles.card} 
            ref={addRef}
            className="membership-content-card"
          >
            <h2 style={styles.h2}>Organizations</h2>
            <p style={styles.paragraph}>
              Govt. and Private organizations involved with the sustainable development of dams; water resources and hydropower activities are invited to join INCOLD. Membership gives these organizations an opportunity to support INCOLD and the dam profession. There is an Institutional /Organizational membership for organizations.
            </p>
            <p style={styles.paragraph}>
              Kindly arrange to remit the payment by bank demand draft/cheque payable at par in New Delhi, drawn in favour of "Committee for International Commission on Large Dams, India" or by bank transfer to the following account:<br/>
              Name of Bank & Address: Canara Bank, Delhi Diplomatic Enclave, 7/48, Malcha Marg, Chanakyapuri, New Delhi 110021<br/>
              Account No: 0157101031509<br/>
              MICR Code: 110015007<br/>
              Account Holder Name: "THE COMM FOR INCOLD"<br/>
              IFSC Code: CNRB0000157<br/>
              Swift Code: CNRBINBBBFD
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .fadeInDown {
          opacity: 1 !important;
          transform: translateY(0px) !important;
        }
      `}</style>
    </div>
  );
};


const styles = {
  mainContainer: {
    width: "100%",
    maxWidth: "1200px",
    margin: "40px auto 60px",
    padding: "0 20px",
  },
  card: {
    marginBottom: "40px",
    opacity: 0,
    transform: "translateY(40px)",
    transition: "all 0.8s ease-out",
  },
  h2: {
    fontSize: "24px",
    marginBottom: "15px",
    color: "#1a237e",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginTop: "10px",
    marginBottom: "20px",
    textAlign: "justify",
  }
};

export default JoinIncold;