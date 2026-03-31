import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import resourcesBg from "../../assets/images/resources -1.jpg";

const ResourcesSection = () => {
  const navigate = useNavigate();

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [hoveredCard, setHoveredCard] = useState(null);
  const [touchedCard, setTouchedCard] = useState(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const resources = [
    { icon: "📚", title: "Literature", path: "/publications" },
    { icon: "👥", title: "Experts", path: "" },
    { icon: "🎤", title: "Conferences", path: "/forthcoming-events" },
    { icon: "🏆", title: "Awards", path: null }, 
  ];

  const getResponsiveStyles = () => {
    // Determine grid columns based on screen size
    let gridColumns;
    if (windowWidth <= 640) {
      gridColumns = "1fr";
    } else if (windowWidth <= 992) {
      gridColumns = "repeat(2, 1fr)";
    } else {
      gridColumns = "repeat(4, 1fr)";
    }

    return {
      gridTemplateColumns: gridColumns,
      // Using clamp for fluid sizing
      gap: windowWidth <= 640 ? "35px" : windowWidth <= 992 ? "45px 25px" : "60px 40px",
      sectionPaddingTop: `clamp(60px, ${windowWidth <= 640 ? '10vw' : '12vw'}, 120px)`,
      sectionPaddingBottom: `clamp(50px, ${windowWidth <= 640 ? '8vw' : '10vw'}, 100px)`,
      iconSize: `clamp(75px, ${windowWidth <= 640 ? '16vw' : '8vw'}, 100px)`,
      iconFontSize: `clamp(28px, ${windowWidth <= 640 ? '7vw' : '3.5vw'}, 40px)`,
      titleFontSize: `clamp(16px, ${windowWidth <= 640 ? '4vw' : '2vw'}, 22px)`,
      horizontalPadding: `clamp(15px, 4vw, 40px)`,
    };
  };

  const responsive = getResponsiveStyles();
  const isMobile = windowWidth <= 768;
  const isTouch = 'ontouchstart' in window;

  const styles = {
    wrapper: {
      backgroundColor: "#ffffff",
      paddingBottom: "clamp(60px, 10vw, 80px)",
    },

    section: {
      position: "relative",
      paddingTop: responsive.sectionPaddingTop,
      paddingBottom: responsive.sectionPaddingBottom,
      paddingLeft: responsive.horizontalPadding,
      paddingRight: responsive.horizontalPadding,
      backgroundImage: `url(${resourcesBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: windowWidth > 768 ? "fixed" : "scroll",
      display: "flex",
      justifyContent: "center",
      overflow: "hidden",
      minHeight: windowWidth <= 480 ? "500px" : "auto",
    },

    overlay: {
      position: "absolute",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.58)",
      zIndex: 1,
    },

    container: {
      maxWidth: "1200px",
      width: "100%",
      position: "relative",
      zIndex: 2,
    },

    grid: {
      display: "grid",
      gridTemplateColumns: responsive.gridTemplateColumns,
      gap: responsive.gap,
      alignItems: "center",
      justifyItems: "center",
    },

    card: {
      textAlign: "center",
      transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
      maxWidth: windowWidth <= 480 ? "200px" : "250px",
      width: "100%",
      padding: windowWidth <= 480 ? "10px" : "15px",
    },

    icon: {
      width: responsive.iconSize,
      height: responsive.iconSize,
      backgroundColor: "#fff",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto clamp(18px, 3vw, 25px)",
      fontSize: responsive.iconFontSize,
      boxShadow: "0 12px 25px rgba(0,0,0,0.25)",
      transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease, background-color 0.3s ease",
      userSelect: "none",
    },

    title: {
      fontSize: responsive.titleFontSize,
      fontWeight: 600,
      color: "#fff",
      letterSpacing: "0.5px",
      margin: 0,
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
      transition: "transform 0.3s ease",
    },
  };

  const handleCardClick = (item) => {
    if (item.path) {
      navigate(item.path);
    }
  };

  const handleTouchStart = (idx) => {
    if (isTouch) {
      setTouchedCard(idx);
    }
  };

  const handleTouchEnd = () => {
    if (isTouch) {
      setTimeout(() => setTouchedCard(null), 300);
    }
  };

  const isCardActive = (idx) => {
    return hoveredCard === idx || touchedCard === idx;
  };

  return (
    <div style={styles.wrapper}>
      <section style={styles.section}>
        <div style={styles.overlay}></div>

        <div style={styles.container}>
          <div style={styles.grid}>
            {resources.map((item, idx) => {
              const clickable = !!item.path;
              const isActive = isCardActive(idx);

              return (
                <div
                  key={idx}
                  style={{
                    ...styles.card,
                    cursor: clickable ? "pointer" : "default",
                    transform: isActive && !isMobile ? "scale(1.02)" : "scale(1)",
                  }}
                  onClick={() => handleCardClick(item)}
                  onMouseEnter={() => !isTouch && setHoveredCard(idx)}
                  onMouseLeave={() => !isTouch && setHoveredCard(null)}
                  onTouchStart={() => handleTouchStart(idx)}
                  onTouchEnd={handleTouchEnd}
                  role={clickable ? "button" : "presentation"}
                  tabIndex={clickable ? 0 : -1}
                  onKeyPress={(e) => {
                    if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleCardClick(item);
                    }
                  }}
                  aria-label={clickable ? `Navigate to ${item.title}` : item.title}
                >
                  <div
                    style={{
                      ...styles.icon,
                      transform: isActive && !isMobile
                        ? "translateY(-12px) scale(1.05)"
                        : "translateY(0) scale(1)",
                      boxShadow: isActive && clickable
                        ? "0 18px 35px rgba(0,0,0,0.4)"
                        : "0 12px 25px rgba(0,0,0,0.25)",
                      backgroundColor: isActive && clickable
                        ? "#ff8c1a"
                        : "#fff",
                      color: isActive && clickable
                        ? "#fff"
                        : "#000",
                    }}
                  >
                    {item.icon}
                  </div>

                  <h3 
                    style={{
                      ...styles.title,
                      transform: isActive && !isMobile ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesSection;