
import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './PhotoGallery.css';
import pageBgImage from '../../assets/images/page-bg-1.png';

import img1_1 from '../../assets/images/1-1.jpg';
import img1_2 from '../../assets/images/1-2.jpg';
import img1_3 from '../../assets/images/1-3.jpg';
import img1_4 from '../../assets/images/1-4.jpg';
import img1_5 from '../../assets/images/1-5.jpg';
import img1_6 from '../../assets/images/1-6.jpg';
import img1_7 from '../../assets/images/1-7.jpg';
import img1_8 from '../../assets/images/1-8.jpg';


import img2_1 from '../../assets/images/2-1.jpg';
import img2_2 from '../../assets/images/2-2.jpg';
import img2_3 from '../../assets/images/2-3.jpg';
import img2_4 from '../../assets/images/2-4.jpg';
import img2_5 from '../../assets/images/2-5.jpg';
import img2_6 from '../../assets/images/2-6.jpg';
import img2_7 from '../../assets/images/2-7.jpg';
import img2_8 from '../../assets/images/2-8.jpg';
import img2_9 from '../../assets/images/2-9.jpg';
import img2_10 from '../../assets/images/2-10.jpg';
import img2_11 from '../../assets/images/2-11.jpg';
import img2_12 from '../../assets/images/2-12.jpg';
import img2_13 from '../../assets/images/2-13.jpg';
import img2_14 from '../../assets/images/2-14.jpg';


import img3_1 from '../../assets/images/3-1.jpg';
import img3_2 from '../../assets/images/3-2.jpg';
import img3_3 from '../../assets/images/3-3.jpg';
import img3_4 from '../../assets/images/3-4.jpg';
import img3_5 from '../../assets/images/3-5.jpg';
import img3_6 from '../../assets/images/3-6.jpg';
import img3_7 from '../../assets/images/3-7.jpg';
import img3_8 from '../../assets/images/3-8.jpg';

const PhotoGallery = () => {
  const [selectedSection, setSelectedSection] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [visibleImages, setVisibleImages] = useState(new Set());


  const gallerySections = [
    {
      id: 1,
      title: "The 92nd ICOLD Annual Meeting & International Symposium",
      images: [img1_1, img1_2, img1_3, img1_4, img1_5, img1_6, img1_7, img1_8]
    },
    {
      id: 2,
      title: "INTERNATIONAL CONFERENCE ON HYDROPOWER AND DAMS DEVELOPMENT FOR WATER AND ENERGY SECURITY - UNDER CHANGING CLIMATE : 07-09 April 2022",
      images: [
        img2_1, img2_2, img2_3, img2_4, img2_5, img2_6, img2_7,
        img2_8, img2_9, img2_10, img2_11, img2_12, img2_13, img2_14
      ]
    },
    {
      id: 3,
      title: "ICOLD Symposium on: Sustainable Developments of Dams and River Basins & APG Symposium on Water and Dams : 24-27 Feb. 2021",
      images: [img3_1, img3_2, img3_3, img3_4, img3_5, img3_6, img3_7, img3_8]
    },
  ];

  const openImage = (section, imageIndex) => {
    setSelectedSection(section);
    setCurrentImageIndex(imageIndex);
  };

  const closeSlideshow = () => {
    setSelectedSection(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === selectedSection.images.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? selectedSection.images.length - 1 : prev - 1
    );
  };

  const handleKeyPress = (e) => {
    if (!selectedSection) return;
    
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') previousImage();
    if (e.key === 'Escape') closeSlideshow();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedSection, currentImageIndex]);

 
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('data-section-id');
          setVisibleSections(prev => new Set([...prev, sectionId]));
        }
      });
    }, observerOptions);

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const imageId = entry.target.getAttribute('data-image-id');
          setVisibleImages(prev => new Set([...prev, imageId]));
        }
      });
    }, { ...observerOptions, threshold: 0.1 });

    
    const sectionElements = document.querySelectorAll('.gallery-section');
    sectionElements.forEach(el => sectionObserver.observe(el));

    
    const imageElements = document.querySelectorAll('.image-item');
    imageElements.forEach(el => imageObserver.observe(el));

    return () => {
      sectionElements.forEach(el => sectionObserver.unobserve(el));
      imageElements.forEach(el => imageObserver.unobserve(el));
    };
  }, []);

  return (
    <div className="photo-gallery-wrapper">
      <div className="photo-gallery-container">
        {/* Hero Section */}
        <div 
          className="hero-section" 
          style={{ backgroundImage: `url(${pageBgImage})` }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">Photo Gallery</h1>
          </div>
        </div>

        {/* Gallery Sections */}
        <div className="main-container">
          {gallerySections.map((section) => (
            <div 
              key={section.id} 
              className={`gallery-section ${visibleSections.has(section.id.toString()) ? 'section-visible' : ''}`}
              data-section-id={section.id}
            >
              <h2 className="section-title">{section.title}</h2>
              
              <div className="image-grid">
                {section.images.map((img, idx) => {
                  const imageId = `${section.id}-${idx}`;
                  return (
                    <div
                      key={idx}
                      className={`image-item ${visibleImages.has(imageId) ? 'image-visible' : ''}`}
                      data-image-id={imageId}
                      onClick={() => openImage(section, idx)}
                      style={{ animationDelay: `${idx * 0.08}s` }}
                    >
                      <img
                        src={img}
                        alt={`${section.title} - ${idx + 1}`}
                        className="gallery-image"
                      />
                      <div className="image-hover-overlay"></div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

       
        {selectedSection && (
          <div className="modal-overlay" onClick={closeSlideshow}>
            <button 
              className="close-button"
              onClick={closeSlideshow}
            >
              <X size={32} />
            </button>

            <div className="slide-container" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedSection.images[currentImageIndex]}
                alt={`${selectedSection.title} - ${currentImageIndex + 1}`}
                className="slide-image"
              />

              <button
                className="nav-button prev-button"
                onClick={previousImage}
              >
                <ChevronLeft size={32} />
              </button>

              <button
                className="nav-button next-button"
                onClick={nextImage}
              >
                <ChevronRight size={32} />
              </button>
            </div>

            <div className="image-counter">
              {currentImageIndex + 1} / {selectedSection.images.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoGallery;