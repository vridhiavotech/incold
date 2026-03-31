import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const GlimpsesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [visibleImages, setVisibleImages] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (windowWidth < 640) {
      setVisibleImages(1);
    } else if (windowWidth < 1024) {
      setVisibleImages(2);
    } else {
      setVisibleImages(3);
    }
  }, [windowWidth]);

  const imageModules = import.meta.glob('../../assets/images/glimpse-*.{jpg,png,jpeg}');
  const [glimpsesImages, setGlimpsesImages] = useState([]);
  
  useEffect(() => {
    const loadImages = async () => {
      try {
        const imagePaths = Object.keys(imageModules);
        const loadedImages = [];
        
        for (const path of imagePaths) {
          const module = await imageModules[path]();
          loadedImages.push(module.default);
        }
        
        loadedImages.sort((a, b) => {
          const numA = parseInt(a.match(/glimpse-(\d+)/)?.[1] || 0);
          const numB = parseInt(b.match(/glimpse-(\d+)/)?.[1] || 0);
          return numA - numB;
        });
        
        setGlimpsesImages(loadedImages);
        setImagesLoaded(true);
      } catch (error) {
        console.error('Error loading images:', error);
        setGlimpsesImages(getStaticImagePaths());
        setImagesLoaded(true);
      }
    };
    
    loadImages();
  }, []);
  
  const getStaticImagePaths = () => {
    const paths = [];
    for (let i = 1; i <= 13; i++) {
      const ext = i <= 9 ? 'jpg' : 'png';
      paths.push(`/assets/glimpse-${i}.${ext}`);
    }
    return paths;
  };
  
  const handleImageError = (e, index) => {
    console.log(`Image ${index + 1} failed to load`);
    e.target.style.backgroundColor = '#4ecb71';
    e.target.style.display = 'flex';
    e.target.style.alignItems = 'center';
    e.target.style.justifyContent = 'center';
    e.target.style.color = 'white';
    e.target.style.fontSize = 'clamp(12px, 3vw, 16px)';
    e.target.style.fontWeight = 'bold';
    e.target.innerHTML = `Glimpse ${index + 1}`;
  };

  const nextSlide = () => {
    if (glimpsesImages.length <= visibleImages) return;
    const maxSlide = glimpsesImages.length - visibleImages;
    setCurrentSlide((prev) => (prev + 1) % (maxSlide + 1));
  };

  const prevSlide = () => {
    if (glimpsesImages.length <= visibleImages) return;
    const maxSlide = glimpsesImages.length - visibleImages;
    setCurrentSlide((prev) => (prev - 1 + (maxSlide + 1)) % (maxSlide + 1));
  };

  const getVisibleImages = () => {
    if (glimpsesImages.length <= visibleImages) {
      return glimpsesImages;
    }
    return glimpsesImages.slice(currentSlide, currentSlide + visibleImages);
  };

  const getImageSize = () => {
    // More conservative sizing for mobile
    if (windowWidth < 360) {
      return { width: 'min(85vw, 260px)', height: 'clamp(170px, 42vw, 200px)' };
    } else if (windowWidth < 480) {
      return { width: 'min(82vw, 280px)', height: 'clamp(180px, 44vw, 210px)' };
    } else if (windowWidth < 640) {
      return { width: 'min(80vw, 300px)', height: 'clamp(190px, 46vw, 220px)' };
    } else if (windowWidth < 768) {
      return { width: 'clamp(240px, 38vw, 280px)', height: '190px' };
    } else if (windowWidth < 1024) {
      return { width: 'clamp(260px, 36vw, 300px)', height: '210px' };
    } else {
      return { width: 'clamp(300px, 25vw, 340px)', height: '240px' };
    }
  };

  const getIconSize = () => {
    if (windowWidth < 360) return 14;
    if (windowWidth < 480) return 16;
    if (windowWidth < 768) return 18;
    return 20;
  };

  const imageSize = getImageSize();
  const isMobile = windowWidth < 768;
  const isSmallMobile = windowWidth < 480;

  if (!imagesLoaded) {
    return (
      <section style={{
        backgroundColor: '#4ecb71',
        minHeight: 'clamp(200px, 35vh, 280px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        padding: 'clamp(25px, 5vw, 35px) clamp(12px, 3vw, 20px)'
      }}>
        <h2 style={{
          fontSize: 'clamp(1.25rem, 4.5vw, 2rem)',
          fontWeight: '700',
          color: '#fff',
          textAlign: 'center',
          marginBottom: 'clamp(15px, 3vw, 25px)'
        }}>
          INCOLD Glimpses
        </h2>
        <div style={{
          color: 'white',
          fontSize: 'clamp(0.8125rem, 2vw, 0.9375rem)',
          textAlign: 'center'
        }}>
          Loading images...
        </div>
      </section>
    );
  }

  return (
    <section style={{
      backgroundColor: '#4ecb71',
      minHeight: 'clamp(220px, 38vh, 300px)',
      position: 'relative',
      padding: 'clamp(20px, 4.5vw, 35px) clamp(8px, 2vw, 15px)',
      overflow: 'hidden'
    }}>
      <h2 style={{
        fontSize: 'clamp(1.25rem, 4.5vw, 2.25rem)',
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 'clamp(15px, 3.5vw, 25px)',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        INCOLD Glimpses
      </h2>
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: isSmallMobile ? '4px' : isMobile ? '6px' : '12px',
        justifyContent: 'center',
        padding: '0 clamp(4px, 1.5vw, 8px)',
      }}>
        {glimpsesImages.length > visibleImages && (
          <button 
            onClick={prevSlide} 
            aria-label="Previous images"
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '50%',
              width: 'clamp(28px, 6vw, 36px)',
              height: 'clamp(28px, 6vw, 36px)',
              minWidth: 'clamp(28px, 6vw, 36px)',
              minHeight: 'clamp(28px, 6vw, 36px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s',
              zIndex: 10,
              flexShrink: 0,
              padding: 0
            }} 
            onMouseEnter={(e) => {
              if (!isMobile) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.35)';
            }}
            onMouseLeave={(e) => {
              if (!isMobile) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
            }}
          >
            <ChevronLeft size={getIconSize()} />
          </button>
        )}
        
        <div style={{
          display: 'flex',
          gap: 'clamp(6px, 1.8vw, 18px)',
          overflow: 'hidden',
          maxWidth: '100%',
          padding: 'clamp(6px, 1.8vw, 10px) 0',
          justifyContent: glimpsesImages.length < visibleImages ? 'center' : 'flex-start',
          scrollBehavior: 'smooth',
          flex: 1,
        }}>
          {getVisibleImages().map((imgSrc, idx) => {
            const actualIndex = glimpsesImages.length <= visibleImages ? idx : currentSlide + idx;
            return (
              <div 
                key={actualIndex}
                style={{
                  flex: '0 0 auto',
                  width: imageSize.width,
                  height: imageSize.height,
                  borderRadius: 'clamp(5px, 1.2vw, 8px)',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  position: 'relative',
                  transform: 'scale(1)'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'scale(1.03)';
                    e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  }
                }}
                onClick={() => setSelectedImageIndex(actualIndex)}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.7) 100%)',
                  zIndex: 1,
                  pointerEvents: 'none'
                }} />
                <img 
                  src={imgSrc} 
                  alt={`INCOLD Glimpse ${actualIndex + 1}`}
                  onError={(e) => handleImageError(e, actualIndex)}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                    display: 'block'
                  }} 
                />
                <div style={{
                  position: 'absolute',
                  bottom: 'clamp(6px, 1.5vw, 10px)',
                  left: 'clamp(8px, 2.5vw, 12px)',
                  color: 'white',
                  zIndex: 2,
                  fontSize: 'clamp(0.6875rem, 1.8vw, 0.8125rem)',
                  fontWeight: '500',
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                  pointerEvents: 'none'
                }}>
                  Glimpse {actualIndex + 1}
                </div>
              </div>
            );
          })}
        </div>
        
        {glimpsesImages.length > visibleImages && (
          <button 
            onClick={nextSlide}
            aria-label="Next images"
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '50%',
              width: 'clamp(28px, 6vw, 36px)',
              height: 'clamp(28px, 6vw, 36px)',
              minWidth: 'clamp(28px, 6vw, 36px)',
              minHeight: 'clamp(28px, 6vw, 36px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s',
              zIndex: 10,
              flexShrink: 0,
              padding: 0
            }}
            onMouseEnter={(e) => {
              if (!isMobile) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.35)';
            }}
            onMouseLeave={(e) => {
              if (!isMobile) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
            }}
          >
            <ChevronRight size={getIconSize()} />
          </button>
        )}
      </div>

      {/* Image Modal */}
      {selectedImageIndex !== null && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.94)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(12px, 3vw, 20px)',
          animation: 'fadeIn 0.3s ease'
        }} onClick={() => setSelectedImageIndex(null)}>
          <div style={{
            position: 'relative',
            maxWidth: '95%',
            maxHeight: '90%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex(null);
              }}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 'clamp(-32px, -4.5vw, -42px)',
                right: 0,
                backgroundColor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '50%',
                width: 'clamp(34px, 7vw, 42px)',
                height: 'clamp(34px, 7vw, 42px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s',
                padding: 0
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.9)';
                  e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }
              }}
            >
              <X size={windowWidth < 480 ? 18 : 22} />
            </button>
            <img 
              src={glimpsesImages[selectedImageIndex]} 
              alt={`Glimpse ${selectedImageIndex + 1}`}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '85vh',
                objectFit: 'contain',
                borderRadius: 'clamp(5px, 1.2vw, 8px)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
            />
            <div style={{
              marginTop: 'clamp(8px, 2vw, 12px)',
              color: 'white',
              fontSize: 'clamp(0.8125rem, 2vw, 0.9375rem)',
              textAlign: 'center'
            }}>
              Glimpse {selectedImageIndex + 1} of {glimpsesImages.length}
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default GlimpsesSection;