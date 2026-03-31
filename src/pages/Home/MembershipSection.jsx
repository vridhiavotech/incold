import React, { useState, useRef, useEffect } from "react";
import bgVideo from "../../assets/video/v2.mp4";
import { useNavigate } from "react-router-dom";

const MembershipSection = () => {
  const videoRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let timeoutId = null;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setWindowWidth(window.innerWidth);
      }, 100);
    };
    window.addEventListener('resize', handleResize);
    
    const video = videoRef.current;
    if (video) {
      const playVideo = () => {
        if (video.paused) {
          video.play().catch(error => {
            console.log("Video autoplay prevented:", error);
          });
        }
      };
      
      setTimeout(playVideo, 300);
      
      video.addEventListener('loadeddata', () => {
        setIsVideoLoaded(true);
      });
      
      video.addEventListener('error', (e) => {
        console.error("Video error:", e.target.error);
        setVideoError(true);
        setUseFallback(true);
      });
      
      video.addEventListener('canplay', () => {
        if (video.paused) {
          video.play().catch(error => {
            console.log("Video play after canplay prevented:", error);
          });
        }
      });
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  const handleVideoError = () => {
    setVideoError(true);
    setUseFallback(true);
  };

  const handleVideoLoaded = () => {
    setIsVideoLoaded(true);
    
    const video = videoRef.current;
    if (video && video.paused) {
      video.play().catch(error => {
        console.log("Autoplay prevented on load");
      });
    }
  };

  const handleClick = () => {
    navigate('/contact-us');
    
    const video = videoRef.current;
    if (video && video.paused && !videoError) {
      video.play().catch(() => {});
    }
  };

  const handleSectionInteraction = () => {
    const video = videoRef.current;
    if (video && video.paused && !videoError) {
      video.play().catch(() => {});
    }
  };

  const getResponsiveStyles = () => {
    return {

      sectionHeight: windowWidth < 768 ? 'auto' : `clamp(320px, 45vh, 400px)`,
      minHeight: `clamp(260px, 38vh, ${windowWidth < 768 ? '320px' : '400px'})`,
      headingFontSize: `clamp(0.875rem, ${windowWidth < 640 ? '3.2vw' : '1.8vw'}, 1.4rem)`,
      headingLineHeight: windowWidth < 768 ? '1.5' : '1.65',
      buttonPadding: `clamp(9px, 1.8vw, 14px) clamp(20px, 3.5vw, 36px)`,
      buttonFontSize: `clamp(0.75rem, 1.8vw, 0.9375rem)`,
      sectionPadding: `clamp(20px, 4.5vw, 45px) clamp(12px, 2.8vw, 24px)`,
      contentWidth: windowWidth < 640 ? '100%' : windowWidth < 1024 ? '92%' : '78%',
      maxWidth: windowWidth < 640 ? '100%' : windowWidth < 1024 ? '750px' : '950px',
      headingMarginBottom: `clamp(18px, 3.5vw, 32px)`,
      buttonMinWidth: `clamp(130px, 28vw, 160px)`
    };
  };

  const responsiveStyles = getResponsiveStyles();
  const isMobile = windowWidth < 768;
  const isTouch = typeof window !== "undefined" && 'ontouchstart' in window;

  return (
    <section 
      style={{
        position: "relative",
        width: "100%",
        height: responsiveStyles.sectionHeight,
        minHeight: responsiveStyles.minHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        overflow: "hidden",
        background: useFallback 
          ? "linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%)" 
          : "linear-gradient(135deg, #1a237e, #283593)",
        color: "#fff",
        padding: responsiveStyles.sectionPadding,
        boxSizing: "border-box"
      }}
      onClick={handleSectionInteraction}
      onTouchStart={handleSectionInteraction}
    >
      {/* Background Video */}
      {!useFallback && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={handleVideoError}
          onCanPlay={handleVideoLoaded}
          onLoadedData={handleVideoLoaded}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: isMobile 
              ? "translate(-50%, -50%) translateZ(0)" 
              : "translate(-50%, -50%)",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            zIndex: 0,
            minWidth: "100%",
            minHeight: "100%",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            willChange: isMobile ? "transform" : "auto"
          }}
        >
          <source src={bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: useFallback || !isVideoLoaded
          ? "rgba(0,0,0,0.7)" 
          : "rgba(0,0,0,0.6)",
        zIndex: 1,
        transition: "background-color 0.5s ease"
      }}></div>

      {/* Loading Indicator */}
      {!isVideoLoaded && !useFallback && (
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 3,
          color: "#fff",
          fontSize: `clamp(0.8125rem, 1.8vw, 0.9375rem)`,
          textAlign: "center",
          background: "rgba(0,0,0,0.6)",
          padding: `clamp(7px, 1.8vw, 10px) clamp(14px, 2.8vw, 20px)`,
          borderRadius: "5px",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)"
        }}>
          Loading video...
        </div>
      )}

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 2,
        width: responsiveStyles.contentWidth,
        maxWidth: responsiveStyles.maxWidth,
        padding: isMobile ? "8px" : "16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px"
      }}>
        <h2 style={{
          fontSize: responsiveStyles.headingFontSize,
          lineHeight: responsiveStyles.headingLineHeight,
          margin: 0,
          marginBottom: responsiveStyles.headingMarginBottom,
          fontWeight: isMobile ? "500" : "400",
          textShadow: "0 2px 8px rgba(0,0,0,0.6)",
          letterSpacing: "0.25px",
          width: "100%",
          wordWrap: "break-word",
          overflowWrap: "break-word",
          hyphens: "auto",
          WebkitHyphens: "auto"
        }}>
          Become a member of the INCOLD platform to gain access to essential
          tools, resources, and insights that can enhance your professional
          growth. Membership offers valuable benefits including expert
          guidance, key information, and answers to important industry
          questions.
        </h2>
         <button
  onClick={handleClick}
  onMouseEnter={() => !isTouch && setIsHovered(true)}
  onMouseLeave={() => !isTouch && setIsHovered(false)}
  onTouchStart={(e) => {
    setIsHovered(true);
    const video = videoRef.current;
    if (video && video.paused && !videoError) {
      video.play().catch(() => {});
    }
  }}
  onTouchEnd={() => {
    setTimeout(() => setIsHovered(false), 200);
  }}
  aria-label="Click Here to Join INCOLD"
  style={{
    padding: responsiveStyles.buttonPadding,
    border: `2px solid ${isHovered ? '#FF6B35' : '#fff'}`,
    background: isHovered ? "#FF6B35" : "transparent",
    color: "#fff",
    fontSize: responsiveStyles.buttonFontSize,
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    letterSpacing: "0.8px",
    fontWeight: "600",
    borderRadius: "4px",
    textTransform: "uppercase",
    outline: "none",
    minWidth: responsiveStyles.buttonMinWidth,
    whiteSpace: "nowrap",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    zIndex: 3,
    position: "relative",
    boxShadow: isHovered 
      ? "0 4px 12px rgba(255, 107, 53, 0.4)" 
      : "0 2px 8px rgba(0,0,0,0.3)",
    transform: isHovered && !isMobile ? "translateY(-2px)" : "translateY(0)"
  }}
>
  Click Here                                          
</button>

   
      </div>
    </section>
  );
};

export default MembershipSection;