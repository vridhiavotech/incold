import React, { useState } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import pageBgImage from "../../assets/images/page-bg-1.png";

const imageModules = import.meta.glob('../../assets/images/*.jpg', { eager: true });
const pdfModules = import.meta.glob('../../assets/pdf/*.pdf', { eager: true });

const getImage = (file) =>
  imageModules[`../../assets/images/${file}`]?.default;

const getPdf = (file) =>
  pdfModules[`../../assets/pdf/${file}`]?.default;

const IncoldPublications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const publications = [
    { id: 1, image: 'p-1.jpg', pdf: 'p-1.pdf', title: 'Geological Surprises & Mitigation Measures Adopted (Part-II)', publicationNo: '', year: '', price: '' },
    { id: 2, image: 'p-2.jpg', pdf: 'p-2.pdf', title: 'Geological Surprises & Mitigation Measures Adopted (Part-III)', publicationNo: '', year: '', price: '' },
    { id: 3, image: 'p-3.jpg', pdf: 'p-3.pdf', title: 'Advanced Tools & Techniques for Efficient Project Development (Part I)', publicationNo: '', year: '', price: '' },
    { id: 4, image: 'p-4.jpg', pdf: 'p-4.pdf', title: 'Manual on Roller Compacted Concrete - Recent Advances in Technology', publicationNo: 'GP-300', year: '2007', price: '500' },
    { id: 5, image: 'p-5.jpg', pdf: 'p-5.pdf', title: 'Guidelines for Seismic Design of Dams', publicationNo: 'GP-297', year: '2007', price: '500' },
    { id: 6, image: 'p-6.jpg', pdf: 'p-6.pdf', title: 'Instrumentation of Dams', publicationNo: 'EB-007', year: '2004', price: '5000' },
    { id: 7, image: 'p-7.jpg', pdf: 'p-7.pdf', title: 'Typical Dams in India', publicationNo: 'GP219', year: '2004', price: '1500' },
    { id: 8, image: 'p-8.jpg', pdf: 'p-8.pdf', title: 'History of Hydraulic Research in India - By G.S. Dhillon', publicationNo: 'GP-269', year: '1998', price: '1000' },
    { id: 9, image: 'p-9.jpg', pdf: 'p-13.pdf', title: 'Concrete Dams By Dr. H.D. Sharma', publicationNo: 'GP-267', year: '1995', price: '1000' },
    { id: 10, image: 'p-10.jpg', pdf: 'p-10.pdf', title: 'LARGE DAMS IN INDIA', publicationNo: 'GP-197', year: '1994', price: '700' },
    { id: 11, image: 'p-11.jpg', pdf: 'p-11.pdf', title: 'Spillway Gates - Case Studies', publicationNo: 'GP-245', year: '', price: '500' },
    { id: 12, image: 'p-12.jpg', externalLink: 'https://incold.co.in/', title: 'Some Typical Dams in India', publicationNo: 'GP-219', year: '', price: '500' },
    { id: 13, image: 'p-13.jpg', pdf: 'p-13.pdf', title: 'Dam India 2013', publicationNo: 'GP-321', year: '2013', price: '1000' }
  ];

  const filteredPublications = publications.filter(pub =>
    pub.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

const handleViewClick = (pub) => {
  if (pub.externalLink) {
    window.location.href = pub.externalLink;
  } else if (pub.pdf) {
    window.location.href = getPdf(pub.pdf);
  }
};

  const downloadImage = (image, title) => {
    const link = document.createElement('a');
    link.href = getImage(image);
    link.download = `${title}.jpg`;
    link.click();
  };

  return (
    <div className="incold-publications">

      <div className="hero-section" style={{ backgroundImage: `url(${pageBgImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">INCOLD Publications</h1>
        </div>
      </div>

      <section className="publications-section">
        <div className="container">
          <div className="publications-table">
            <div className="table-header">
              <div className="header-cell book-header">BOOK</div>
              <div className="header-cell title-header">TITLE</div>
              <div className="header-cell pubno-header">PUBLICATION NO.</div>
              <div className="header-cell year-header">YEAR</div>
              <div className="header-cell price-header">PRICE (INR)</div>
              <div className="header-cell content-header">CONTENT</div>
              <div className="header-cell buy-header">BUY NOW</div>
            </div>
            
            <div className="table-body">
              {filteredPublications.map(pub => (
                <div className="table-row" key={pub.id}>
                 
                  <div className="table-cell book-cell">
                    <div className="book-cover" onClick={() => setSelectedImage(pub)}>
                      <img src={getImage(pub.image)} alt={pub.title} />
                      <div className="book-overlay">Preview</div>
                    </div>
                  </div>
                  
              
                  <div className="table-cell title-cell">
                    <div className="title-content">
                      <div className="title-main">{pub.title}</div>
                      <div className="mobile-meta">
                        {pub.publicationNo && <span className="meta-tag">No: {pub.publicationNo}</span>}
                        {pub.year && <span className="meta-tag">Year: {pub.year}</span>}
                        {pub.price && <span className="meta-tag">Price: ₹{pub.price}</span>}
                      </div>
                    </div>
                  </div>
                  
             
                  <div className="table-cell pubno-cell">{pub.publicationNo}</div>
                  
                
                  <div className="table-cell year-cell">{pub.year}</div>
                  
                
                  <div className="table-cell price-cell">{pub.price && `₹${pub.price}`}</div>
              
                  <div className="table-cell content-cell">
                    <button className="view-link" onClick={() => handleViewClick(pub)}>
                      View {pub.externalLink && <ExternalLink size={14} />}
                    </button>
                  </div>
                     <div className="table-cell buy-cell">
                    <button className="buy-btn">Buy Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)}>
              <X />
            </button>
            <button className="modal-download" onClick={() => downloadImage(selectedImage.image, selectedImage.title)}>
              <Download /> Download
            </button>
            <img className="modal-image" src={getImage(selectedImage.image)} alt={selectedImage.title} />
            <div className="modal-title">{selectedImage.title}</div>
          </div>
        </div>
      )}

      <style>{`
        .incold-publications {
          font-family: 'Poppins', sans-serif;
          background: #f6f8fb;
        }

        .hero-section {
          position: relative;
          height: 260px;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.55);
        }

        .hero-title {
          color: #fff;
          font-size: 36px;
          font-weight: 700;
        }

        .publications-section {
          padding: 50px 20px;
        }

        .container {
          max-width: 1300px;
          margin: auto;
        }

        /* Responsive Table Container */
        .publications-table {
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
          overflow: hidden;
        }

        /* Table Header - Desktop Only */
        .table-header {
          display: grid;
          grid-template-columns: 100px 1fr 120px 100px 100px 120px 120px;
          background: #003366;
          border-bottom: 1px solid #fff;
        }

        @media (max-width: 767px) {
          .table-header {
            display: none; /* Hide header on mobile */
          }
        }

        .header-cell {
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          padding: 16px 10px;
          border-right: 1px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .header-cell:last-child {
          border-right: none;
        }

        /* Table Body */
        .table-body {
          display: block;
        }

        .table-row {
          display: grid;
          grid-template-columns: 100px 1fr 120px 100px 100px 120px 120px;
          border-bottom: 1px solid #ddd;
          align-items: center;
          min-height: 130px;
        }

        .table-row:last-child {
          border-bottom: none;
        }

        .table-cell {
          padding: 16px 10px;
          border-right: 1px solid #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 130px;
        }

        .table-cell:last-child {
          border-right: none;
        }

        /* Book cell - center aligned */
        .book-cell {
          justify-content: center;
          padding: 10px;
        }

        /* Title cell - left aligned */
        .title-cell {
          justify-content: flex-start;
          text-align: left;
        }

        /* Book Cover - Visible on ALL devices */
        .book-cover {
          width: 80px;
          height: 110px;
          cursor: pointer;
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 6px 16px rgba(0,0,0,0.2);
        }

        .book-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }

        .book-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 51, 102, 0.8);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
          font-size: 14px;
          font-weight: 600;
        }

        .book-cover:hover img {
          transform: scale(1.05);
        }

        .book-cover:hover .book-overlay {
          opacity: 1;
        }

        /* Title Cell */
        .title-cell {
          font-weight: 600;
          color: #003366;
        }

        .title-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }

        .mobile-meta {
          display: none;
        }

        .meta-tag {
          background: #f0f4f8;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 12px;
          color: #003366;
          margin-right: 8px;
          margin-bottom: 4px;
          display: inline-block;
        }

        /* Buttons */
        .view-link {
          background: none;
          border: 1px solid #0056b3;
          color: #0056b3;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s;
        }

        .view-link:hover {
          background: #0056b3;
          color: white;
        }

        .buy-btn {
          background: #003366;
          border: none;
          color: #fff;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
          width: 100%;
          max-width: 120px;
        }

        .buy-btn:hover {
          background: #002244;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 51, 102, 0.3);
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .modal-content {
          background: #fff;
          padding: 24px;
          border-radius: 16px;
          max-width: 420px;
          width: 90%;
          position: relative;
          text-align: center;
        }

        .modal-image {
          width: 100%;
          border-radius: 10px;
          margin-bottom: 14px;
        }

        .modal-title {
          font-weight: 600;
          color: #003366;
        }

        .modal-close,
        .modal-download {
          position: absolute;
          top: 10px;
          background: #0056b3;
          color: #fff;
          border: none;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
        }

        .modal-close {
          right: 10px;
          background: #eee;
          color: #000;
        }

        .modal-download {
          left: 10px;
        }

        /* RESPONSIVE STYLES */
        
        /* Tablet (768px - 1024px) */
        @media (max-width: 1024px) {
          .hero-title {
            font-size: 30px;
          }
          
          .table-header,
          .table-row {
            grid-template-columns: 80px 1fr 100px 80px 80px 100px 100px;
          }
          
          .header-cell {
            font-size: 12px;
            padding: 14px 8px;
          }

          .table-cell {
            padding: 14px 8px;
          }
          
          .book-cover {
            width: 70px;
            height: 95px;
          }
          
          .view-link,
          .buy-btn {
            font-size: 13px;
            padding: 6px 12px;
          }
          
          .buy-btn {
            max-width: 100px;
          }
        }

        /* Mobile (max 767px) - Responsive transformation */
        @media (max-width: 767px) {
          .hero-section {
            height: 200px;
          }
          
          .hero-title {
            font-size: 26px;
          }
          
          .publications-section {
            padding: 30px 15px;
          }
          
          .table-row {
            display: flex;
            flex-wrap: wrap;
            padding: 15px;
            border: 1px solid #e0e0e0;
            border-radius: 12px;
            margin-bottom: 15px;
            background: white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
            min-height: auto;
          }
          
          /* Remove vertical dividers on mobile */
          .table-cell {
            border-right: none;
            justify-content: flex-start;
            padding: 0;
            min-height: auto;
          }
          
          /* Book cover on mobile - visible! */
          .book-cell {
            flex: 0 0 70px;
            margin-right: 15px;
            padding: 0;
          }
          
          .book-cover {
            width: 70px;
            height: 95px;
          }
          
          /* Title section */
          .title-cell {
            flex: 1;
            min-width: 0; /* Allow text to wrap */
            padding: 0;
            margin-bottom: 10px;
          }
          
          .title-main {
            font-size: 15px;
            line-height: 1.4;
            margin-bottom: 8px;
            word-break: break-word;
          }
          
          /* Show mobile meta tags */
          .mobile-meta {
            display: block;
          }
          
          /* Hide desktop-only cells */
          .pubno-cell,
          .year-cell,
          .price-cell {
            display: none;
          }
          
          /* Content and Buy cells - stack horizontally */
          .content-cell,
          .buy-cell {
            flex: 1;
            min-width: 120px;
            padding: 0;
            margin-top: 10px;
          }
          
          /* Arrange buttons in a row */
          .content-cell {
            margin-right: 10px;
          }
          
          .view-link,
          .buy-btn {
            width: 100%;
            padding: 10px;
            font-size: 14px;
            justify-content: center;
          }
          
          .buy-btn {
            max-width: none;
          }
          
          /* Adjust modal for mobile */
          .modal-content {
            padding: 20px;
            margin: 15px;
          }
        }

        /* Small Mobile (max 480px) */
        @media (max-width: 480px) {
          .hero-title {
            font-size: 22px;
          }
          
          .table-row {
            padding: 12px;
          }
          
          .book-cell {
            flex: 0 0 60px;
            margin-right: 12px;
          }
          
          .book-cover {
            width: 60px;
            height: 80px;
          }
          
          .title-main {
            font-size: 14px;
          }
          
          .meta-tag {
            font-size: 11px;
            padding: 3px 8px;
            margin-right: 6px;
            margin-bottom: 6px;
          }
          
          /* Stack buttons vertically on very small screens */
          .content-cell,
          .buy-cell {
            flex: 1 0 100%;
            margin-right: 0;
          }
          
          .content-cell {
            margin-bottom: 8px;
          }
          
          .view-link,
          .buy-btn {
            padding: 10px;
            font-size: 13px;
          }
          
          .modal-image {
            max-width: 250px;
          }
        }

        /* For medium mobile (481px - 600px) */
        @media (min-width: 481px) and (max-width: 600px) {
          .content-cell,
          .buy-cell {
            flex: 1;
            min-width: 140px;
          }
          
          .content-cell {
            margin-right: 15px;
          }
        }

        /* For larger mobile (601px - 767px) */
        @media (min-width: 601px) and (max-width: 767px) {
          .content-cell,
          .buy-cell {
            flex: 0 0 calc(50% - 10px);
          }
          
          .content-cell {
            margin-right: 10px;
          }
        }
      `}</style>

    </div>
  );
};

export default IncoldPublications;