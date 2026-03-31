import React, { useState, useEffect } from 'react';

import almatti from '../../assets/images/Almatti-1-scaled.jpg';
import bilaspur from '../../assets/images/Bilaspur-dam-scaled.jpg';
import ichari from '../../assets/images/Ichari-Dam-1.jpg';
import tehri from '../../assets/images/Tehri-Reservoir-at-El-830.-00-Mtr-scaled.jpg';
import publicationImg from '../../assets/images/publication.jpg';
import publicationPdf from '../../assets/pdf/publication.pdf';
import publicationImg2 from '../../assets/images/p-3.jpg';
import publicationPdf2 from '../../assets/pdf/p-3.pdf';
import brochurePDF from '../../assets/pdf/Brochure.pdf';

import newsImg from '../../assets/images/TKZ-2025.png';
import upcoming from '../../assets/images/upcoming.png';

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const backgroundImages = [
    almatti,
    bilaspur,
    ichari,
    tehri,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handlePublicationClick = () => {
    window.open(publicationPdf, '_blank');
  };

  const handlePublication2Click = () => {
    window.open(publicationPdf2, '_blank');
  };
  
  const handleBrochureClick = () => {
    window.open(brochurePDF, '_blank');
  };

  const handleNewsClick = () => {
    window.open('https://tkz.is.pw.edu.pl/en/', '_blank');
  };

  const handleDownloadPhotographs = () => {
    const link = document.createElement('a');
    link.href = photographsZip;
    link.download = 'photographs.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="hero-wrapper">
      <section className="hero">

        <div className="hero__background">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`hero__bg-slide ${
                currentImageIndex === index ? 'hero__bg-slide--active' : ''
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
          <div className="hero__overlay" />
        </div>

        <div className={`hero__content ${isLoaded ? 'hero__content--loaded' : ''}`}>
          
          {/* Events Card */}
          <article className="card card--events">
            <h2 className="card__title">Upcoming Events</h2>

            <div className="marquee-container">
              <div className="marquee-content">
                <div className="pub-item pub-item--event">
                  <img
                    src={upcoming}
                    alt="Event Banner"
                    className="pub-item__image pub-item__image--event"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      SUSTAINABILITY IN PLANNING AND DEVELOPMENT
                    </h4>
                    <p className="card__meta card__meta--location">
                      📍 Scope Convention Center, Lodhi Road, New Delhi
                    </p>
                    <p className="card__meta card__meta--date">
                      📅 29-30 January 2026
                    </p>
                   <button className="card__button" onClick={handleBrochureClick}>
                    Read More
                    </button>
                  </div>
                </div>
                
                <div className="marquee-spacer"></div>
                
                <div className="pub-item pub-item--event">
                  <img
                    src={upcoming}
                    alt="Event Banner"
                    className="pub-item__image pub-item__image--event"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      SUSTAINABILITY IN PLANNING AND DEVELOPMENT
                    </h4>
                    <p className="card__meta card__meta--location">
                      📍 Scope Convention Center, Lodhi Road, New Delhi
                    </p>
                    <p className="card__meta card__meta--date">
                      📅 29-30 January 2026
                    </p>
                   <button className="card__button" onClick={handleBrochureClick}>
                    Read More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Publications Card */}
          <article className="card card--publications">
            <h2 className="card__title">Our Publication</h2>

            <div className="marquee-container">
              <div className="marquee-content">
                <div className="pub-item">
                  <img
                    src={publicationImg}
                    alt="Publication"
                    className="pub-item__image"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      Symposium on Dams for People, Water, Environment and Development
                    </h4>
                    <button className="card__button" onClick={handlePublicationClick}>
                      Read More
                    </button>
                  </div>
                </div>

                <div className="pub-item">
                  <img
                    src={publicationImg2}
                    alt="Publication"
                    className="pub-item__image"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      Advanced Tools & Techniques for Efficient Project Development (Part I)
                    </h4>
                    <button className="card__button" onClick={handlePublication2Click}>
                      Read More
                    </button>
                  </div>
                </div>
                
            
                <div className="marquee-spacer"></div>
                
              
                <div className="pub-item">
                  <img
                    src={publicationImg}
                    alt="Publication"
                    className="pub-item__image"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      Symposium on Dams for People, Water, Environment and Development
                    </h4>
                    <button className="card__button" onClick={handlePublicationClick}>
                      Read More
                    </button>
                  </div>
                </div>

                <div className="pub-item">
                  <img
                    src={publicationImg2}
                    alt="Publication"
                    className="pub-item__image"
                  />
                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      Advanced Tools & Techniques for Efficient Project Development (Part I)
                    </h4>
                    <button className="card__button" onClick={handlePublication2Click}>
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* News Card */}
          <article className="card card--news">
            <h2 className="card__title">Latest News</h2>

            <div className="marquee-container">
              <div className="marquee-content">
                <div className="pub-item">
                  <img
                    src={newsImg}
                    alt="Event Logo"
                    className="pub-item__image pub-item__image--news"
                  />

                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      3rd International Conference on Dam Safety Management and Engineering (ICDSME2025)
                    </h4>

                    <p className="card__meta card__meta--location">
                      📍 Pullman Hotel, Kuching, Sarawak, Malaysia
                    </p>

                    <p className="card__meta card__meta--date">
                      📅 4 - 7 November 2025
                    </p>

                    <button className="card__button" onClick={handleNewsClick}>
                      View the website
                    </button>
                  </div>
                </div>
               
                <div className="marquee-spacer"></div>
              
                <div className="pub-item">
                  <img
                    src={newsImg}
                    alt="Event Logo"
                    className="pub-item__image pub-item__image--news"
                  />

                  <div className="pub-item__content">
                    <h4 className="pub-item__title">
                      3rd International Conference on Dam Safety Management and Engineering (ICDSME2025)
                    </h4>

                    <p className="card__meta card__meta--location">
                      📍 Pullman Hotel, Kuching, Sarawak, Malaysia
                    </p>

                    <p className="card__meta card__meta--date">
                      📅 4 - 7 November 2025
                    </p>

                    <button className="card__button" onClick={handleNewsClick}>
                      View the website
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

        </div>

      

        {/* Indicators */}
        <div className="hero__indicators">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`hero__dot ${
                currentImageIndex === index ? 'hero__dot--active' : ''
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <style>{`
        /* ============================================
           RESET & BASE
           ============================================ */
        .hero-wrapper,
        .hero-wrapper * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .hero-wrapper {
          width: 100%;
          overflow-x: hidden;
        }

        /* ============================================
           HERO SECTION
           ============================================ */
        .hero {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 120px 1rem 100px;
        }

        /* ============================================
           BACKGROUND
           ============================================ */
        .hero__background {
          position: absolute;
          inset: 0;
          z-index: 1;
        }

        .hero__bg-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
        }

        .hero__bg-slide--active {
          opacity: 1;
        }

        .hero__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.4),
            rgba(0, 0, 0, 0.5)
          );
        }

        /* ============================================
           CONTENT GRID - MOBILE FIRST
           ============================================ */
        .hero__content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero__content--loaded {
          opacity: 1;
          transform: translateY(0);
        }

        /* ============================================
           CARD STYLES - FIXED HEIGHT
           ============================================ */
        .card {
          background-color: #4ecb71;
          border-radius: 0.75rem;
          padding: 1.25rem 1rem;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
          width: 100%;
          overflow: hidden;
          height: 380px; /* Increased slightly for better image display */
          display: flex;
          flex-direction: column;
        }

        .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
        }

        .card__title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 0.75rem;
          letter-spacing: 0.3px;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        /* ============================================
           MARQUEE EFFECT - PROPERLY SIZED
           ============================================ */
        .marquee-container {
          flex: 1;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
        }

        .marquee-content {
          animation: scrollVertical 8s linear infinite;
        }

        @keyframes scrollVertical {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        .card:hover .marquee-content {
          animation-play-state: paused;
        }

        /* Spacer between duplicate content */
        .marquee-spacer {
          height: 1.5rem;
        }

        .card__button {
          background-color: #5856d6;
          color: #fff;
          border: none;
          padding: 0.4375rem 1rem;
          border-radius: 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 3px 10px rgba(88, 86, 214, 0.3);
          display: inline-block;
          width: 100%;
          text-align: center;
        }

        .card__button:hover {
          background-color: #4a47b8;
          transform: scale(1.02);
          box-shadow: 0 5px 15px rgba(88, 86, 214, 0.4);
        }

        .card__button:active {
          transform: scale(0.98);
        }

        /* ============================================
           PUBLICATIONS/EVENTS/NEWS ITEMS - OPTIMIZED
           ============================================ */
        .pub-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          margin-bottom: 0.75rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .pub-item:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        /* Special spacing for event items to show full content */
        .pub-item--event {
          margin-bottom: 1rem;
          padding-bottom: 1rem;
        }

        /* CRYSTAL CLEAR IMAGE RENDERING - Clean display, no backgrounds */
        .pub-item__image {
          width: 4.5rem;
          height: 6rem;
          object-fit: contain; /* Shows full image, maintains aspect ratio */
          object-position: center;
          border-radius: 0.375rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
          flex-shrink: 0;
          transition: transform 0.3s ease;
          /* High quality rendering */
          image-rendering: -webkit-optimize-contrast;
          image-rendering: high-quality;
          -ms-interpolation-mode: bicubic;
          /* Prevent blur on transforms */
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
          /* Force sharp edges */
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .pub-item__image:hover {
          transform: scale(1.03);
        }

        /* Event images - Clean display, full poster visible */
        .pub-item__image--event {
          width: 8rem;
          height: 8rem;
          object-fit: contain;
          object-position: center;
          padding: 0;
          border-radius: 0.5rem;
          /* High quality rendering */
          image-rendering: -webkit-optimize-contrast;
          image-rendering: high-quality;
          -ms-interpolation-mode: bicubic;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
        }

        /* News images - Logo with white background */
        .pub-item__image--news {
          background-color: #ffffff;
          padding: 0.375rem;
          object-fit: contain;
          object-position: center;
          width: 6.5rem;
          height: 6.5rem;
          /* High quality rendering */
          image-rendering: -webkit-optimize-contrast;
          image-rendering: high-quality;
          -ms-interpolation-mode: bicubic;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
        }

        .pub-item__content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 0; /* Prevent text overflow issues */
        }

        .pub-item__title {
          font-size: 0.75rem;
          font-weight: 700;
          color: #1a1a1a;
          line-height: 1.2;
          flex: 1;
        }

        .card__meta {
          font-size: 0.6875rem;
          margin-bottom: 0.25rem;
          line-height: 1.25;
        }

        .card__meta--location {
          color: #2d5016;
          font-weight: 500;
        }

        .card__meta--date {
          color: #1a1a1a;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

  
        /* ============================================
           INDICATORS
           ============================================ */
        .hero__indicators {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          gap: 0.625rem;
        }

        .hero__dot {
          width: 0.625rem;
          height: 0.625rem;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.5);
          border: 2px solid #fff;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .hero__dot--active {
          background-color: #fff;
        }

        .hero__dot:hover {
          transform: scale(1.2);
        }

        /* ============================================
           TABLET - 640px and up
           ============================================ */
        @media (min-width: 40rem) {
          .hero {
            padding: 100px 2rem 80px;
          }

          .hero__content {
            gap: 1.25rem;
            max-width: 36rem;
            margin: 0 auto;
          }

          .card {
            padding: 1.5rem 1.25rem;
            height: 410px;
          }

          .card__title {
            font-size: 1.375rem;
            margin-bottom: 1.25rem;
          }

          .pub-item {
            gap: 1rem;
          }

          .pub-item__title {
            font-size: 0.875rem;
          }

          .card__button {
            width: auto;
            min-width: 8rem;
            padding: 0.625rem 1.5rem;
          }

          /* CRYSTAL CLEAR IMAGE SIZES - Tablet */
          .pub-item__image {
            width: 5rem;
            height: 6.5rem;
          }

          .pub-item__image--event {
            width: 9rem;
            height: 9rem;
          }

          .pub-item__image--news {
            width: 7.5rem;
            height: 7.5rem;
            padding: 0.5rem;
          }
        }

        /* ============================================
           DESKTOP SMALL - 1024px and up
           ============================================ */
        @media (min-width: 64rem) {
          .hero {
            padding: 100px 2.5rem 80px;
          }

          .hero__content {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.75rem;
            max-width: 64rem;
          }

          .card--events {
            grid-column: 1 / -1;
            max-width: 30rem;
            margin: 0 auto;
            width: 100%;
          }

          .card {
            padding: 1.75rem 1.5rem;
            height: 440px;
          }

          .card__title {
            font-size: 1.5rem;
          }

          /* CRYSTAL CLEAR IMAGE SIZES - Desktop Small */
          .pub-item__image {
            width: 5.5rem;
            height: 7rem;
          }

          .pub-item__image--event {
            width: 10rem;
            height: 10rem;
          }

          .pub-item__image--news {
            width: 8.5rem;
            height: 8.5rem;
          }
        }

        /* ============================================
           DESKTOP LARGE - 1200px and up
           ============================================ */
        @media (min-width: 75rem) {
          .hero {
            padding: 100px 3rem 80px;
          }

          .hero__content {
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
            max-width: 76rem;
          }

          .card--events {
            grid-column: auto;
            max-width: 100%;
          }

          .card {
            padding: 2rem 1.75rem;
            height: 470px;
          }

          .card__title {
            font-size: 1.625rem;
            margin-bottom: 1.5rem;
          }

          .pub-item {
            gap: 1.125rem;
          }

          .pub-item__title {
            font-size: 0.9375rem;
          }

          /* CRYSTAL CLEAR IMAGE SIZES - Desktop Large */
          .pub-item__image {
            width: 6rem;
            height: 7.5rem;
            border-radius: 0.5rem;
          }

          .pub-item__image--event {
            width: 11rem;
            height: 11rem;
          }

          .pub-item__image--news {
            width: 9.5rem;
            height: 9.5rem;
            padding: 0.625rem;
          }

          .card__button {
            font-size: 0.875rem;
            padding: 0.625rem 1.5rem;
          }
        }

        /* ============================================
           EXTRA LARGE DESKTOP - 1440px and up
           ============================================ */
        @media (min-width: 90rem) {
          .hero__content {
            max-width: 84rem;
            gap: 2.25rem;
          }

          .card {
            padding: 2.25rem 2rem;
            height: 500px;
          }

          /* CRYSTAL CLEAR IMAGE SIZES - Extra Large Desktop */
          .pub-item__image {
            width: 6.5rem;
            height: 8rem;
          }

          .pub-item__image--event {
            width: 12rem;
            height: 12rem;
          }

          .pub-item__image--news {
            width: 10rem;
            height: 10rem;
          }
        }

        /* ============================================
           LANDSCAPE MODE
           ============================================ */
        @media (max-width: 56rem) and (max-height: 31.25rem) and (orientation: landscape) {
          .hero {
            min-height: auto;
            padding: 2.5rem 1.5rem;
          }

          .hero__content {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
          }

          .card {
            padding: 1.25rem 1rem;
            height: 320px;
          }

          .card__title {
            font-size: 1.125rem;
            margin-bottom: 0.875rem;
          }

          .pub-item__image {
            width: 3.5rem;
            height: 4.75rem;
          }

          .pub-item__image--event {
            width: 6.5rem;
            height: 6.5rem;
          }

          .pub-item__image--news {
            width: 5.5rem;
            height: 5.5rem;
          }

          .card__button {
            padding: 0.375rem 0.875rem;
            font-size: 0.75rem;
          }

          .hero__indicators {
            bottom: 0.875rem;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;