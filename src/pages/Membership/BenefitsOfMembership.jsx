
import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import pageBgImage from '../../assets/images/page-bg-1.png';
import './Membership.css'; 

const BenefitsOfMembership = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
  
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, entry.target.dataset.index]));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

 
    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      .membership-hero-content {
        animation: membershipFadeInUp 1s ease-out;
      }
      
      .membership-check-icon {
        animation: membershipCheckPulse 2s ease-in-out infinite;
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <div className="membership-page-wrapper">
      <div className="membership-container">
       
        <div 
          className="membership-hero-section"
          style={{ backgroundImage: `url(${pageBgImage})` }}
        >
          <div className="membership-hero-overlay"></div>
          <div className="membership-hero-content">
            <h1 className="membership-hero-title">Benefits of Membership</h1>
          </div>
        </div>

    
        <div className="membership-main-container">
          <div className="membership-content-card">
            <h2 className="membership-section-title">Benefits to members</h2>

           
            <div className="membership-access-section">
              <div className="membership-access-title">
                <span className="membership-access-icon">►</span>
                Access to
              </div>
              <ul className="membership-bulleted-list">
                {[
                  'Published Half yearly INCOLD Journal.',
                  'Draft ICOLD Bulletins for views and comments.',
                  'Information bulletins of Workshop / seminar/ conferences by INCOLD & ICOLD.',
                  'ICOLD Newsletter / documents/ Guidelines on Dam Engineering as received from ICOLD Headquarters.',
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`membership-bullet-item ${visibleItems.has(`bullet-${index}`) ? 'membership-bullet-item-visible' : ''}`}
                    style={{ transitionDelay: `${index * 0.1}s` }}
                    data-animate
                    data-index={`bullet-${index}`}
                  >
                    <span className="membership-star-bullet">⭐</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          
            <ul className="membership-check-list">
              {[
                'Nomination of representatives in the various ICOLD Technical Committees.',
                'Submission of papers to National & International Events.',
                'Discounted rates for participation in the events & procurement of publications [ICOLD and INCOLD].',
                '4 officers of Institutional members enrolled as individual member of INCOLD.',
              ].map((item, index) => (
                <li
                  key={index}
                  className={`membership-check-item ${visibleItems.has(`check-${index}`) ? 'membership-check-item-visible' : ''}`}
                  style={{ transitionDelay: `${index * 0.15}s` }}
                  data-animate
                  data-index={`check-${index}`}
                >
                  <Check size={20} className="membership-check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

           
            <div
              className={`membership-footer-section ${visibleItems.has('footer') ? 'membership-footer-section-visible' : ''}`}
              data-animate
              data-index="footer"
            >
              <h3 className="membership-footer-title">
                Indian Committee on Large Dams (INCOLD)
              </h3>
              <p className="membership-footer-text">
                CBIP Building, Plot No. 4, Institutional Area, Malcha Marg, Chanakyapuri, New Delhi - 110021, India
              </p>
              <p className="membership-footer-text">
                Phone: 91-11-26116567 / 6111294 / 26119984 - Fax: 91-11-26116347
              </p>
              <p className="membership-footer-text">Email: contact@incold.co.in</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsOfMembership;