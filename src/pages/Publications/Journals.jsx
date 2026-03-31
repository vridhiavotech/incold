import React from "react";
import pageBgImage from "../../assets/images/page-bg-1.png";

/* IMAGES */
import jan2025Img from "../../assets/images/2025_page-0001.jpg";
import jan2024Img from "../../assets/images/Jan-2024_page-0001.jpg";
import july2024Img from "../../assets/images/July-2024_page-0001.jpg";
import jan2024Imgs from "../../assets/images/Jan-2024_page-0001.jpg";
import jan2022Img from "../../assets/images/january-2022_page-0001.jpg";
import july2022Img from "../../assets/images/july-2022_page-0001.jpg";
import july2021Img from "../../assets/images/2021.jpg";
import jan2021Img from "../../assets/images/Jan2021.jpg";
import july2020Img from "../../assets/images/July2020-1.jpg";
import jan2019Img from "../../assets/images/Jan2019.jpg";
import july2018Img from "../../assets/images/2018.jpg";
import july2020Imgs from "../../assets/images/July2020-1.jpg";

/* PDFs */
import jan2025Pdf from "../../assets/pdf/INCOLD-January-2025.pdf";
import jan2024Pdf from "../../assets/pdf/INCOLD-Jan-2024.pdf";
import july2024Pdf from "../../assets/pdf/INCOLD-July-2024.pdf";
import jan2022Pdf from "../../assets/pdf/INCOLD-Jan-2022.pdf";
import july2022Pdf from "../../assets/pdf/INCOLD-July-2022.pdf";
import july2021Pdf from "../../assets/pdf/INCOLD-July-2021.pdf";
import jan2021Pdf from "../../assets/pdf/INCOLD-January-2021-L.pdf";
import july2020Pdf from "../../assets/pdf/INCOLD-July-2020.pdf";
import jan2019Pdf from "../../assets/pdf/INCOLD-January-2019-Final-L.pdf";
import july2018Pdf from "../../assets/pdf/INCOLD-July-2018-L.pdf";

const journals = [
  { title: "January 2025", img: jan2025Img, pdf: jan2025Pdf },
  { title: "January 2024", img: jan2024Img, pdf: jan2024Pdf },
  { title: "July 2024", img: july2024Img, pdf: july2024Pdf },
   { title: "January 2024", img: jan2024Imgs, pdf: jan2024Pdf },
  { title: "January 2022", img: jan2022Img, pdf: jan2022Pdf },
  { title: "July 2022", img: july2022Img, pdf: july2022Pdf },
  { title: "July 2021", img: july2021Img, pdf: july2021Pdf },
  { title: "January 2021", img: jan2021Img, pdf: jan2021Pdf },
  { title: "July 2020", img: july2020Img, pdf: july2020Pdf },
  { title: "January 2019", img: jan2019Img, pdf: jan2019Pdf },
  { title: "July 2018", img: july2018Img, pdf: july2018Pdf },
   { title: "", img: july2020Imgs },
];

const Journals = () => {
  return (
    <div className="journal-page">
      {/* HERO */}
      <div
        className="journal-hero"
        style={{ backgroundImage: `url(${pageBgImage})` }}
      >
        <div className="hero-overlay" />
        <h1>Journals</h1>
      </div>

      <div className="journal-container">
        <div className="journal-grid">
          {journals.map((j, i) => (
            <a
              key={i}
              href={j.pdf}
             
              className="journal-card"
            >
              <div className="journal-img-box">
                <img src={j.img} alt={j.title} />
              </div>
              <p>{j.title}</p>
            </a>
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .journal-page {
          background: #f5f5f5;
          font-family: "Segoe UI", sans-serif;
        }

        .journal-hero {
          height: 380px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0 0 40% 40% / 0 0 6% 6%;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.35);
        
        }

        .journal-hero h1 {
          position: relative;
          z-index: 2;
          color: #fff;
          font-size: 42px;
        }

        .journal-container {
          max-width: 1200px;
          margin: auto;
          padding: 70px 20px;
        }

        .journal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 40px;
          justify-items: center;
        }

        .journal-card {
          text-decoration: none;
          color: #333;
          text-align: center;
          transition: transform 0.3s ease;
        }

        .journal-card:hover {
          transform: translateY(-6px);
        }

        .journal-img-box {
          width: 220px;
          height: 300px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
          overflow: hidden;
          border-radius: 6px;
          margin-bottom: 10px;
          background: #fff;
        }

        .journal-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .journal-card p {
          font-size: 14px;
          font-style: italic;
        }

        @media (max-width: 768px) {
          .journal-hero {
            height: 260px;
          }
          .journal-hero h1 {
            font-size: 28px;
          }
          .journal-img-box {
            width: 170px;
            height: 240px;
          }
        }
      `}</style>
    </div>
  );
};

export default Journals;
