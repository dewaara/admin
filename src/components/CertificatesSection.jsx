import React, { useState } from "react";
import CertificateModal from "./CertificateModal";

const docCards = [
  {
    thumb: "img/licence2.gif",
    alt: "Play Store License Certificate",
    pdf: "pdf/licence_file.pdf",
    modalTitle: "Play Store License Certificate",
    title: "Play Store License",
    pages: "1 Page",
  },
  {
    thumb: "img/download_tamplate1.gif",
    alt: "App Download Poster",
    pdf: "pdf/sa_poster.pdf",
    modalTitle: "App Download Poster",
    title: "App Download Poster",
    pages: "1 Page",
  },
  {
    thumb: "img/user_manual1.gif",
    alt: "App Working Concept",
    pdf: "pdf/app_concept.pdf",
    modalTitle: "User Manual",
    title: "App Working Concept",
    pages: "18 Pages",
  },
  {
    thumb: "img/privacy1.gif",
    alt: "Project Report",
    pdf: "pdf/privacy_policy.pdf",
    modalTitle: "Privacy & Policy",
    title: "Privacy & Policy",
    pages: "35 Pages",
  },
];

const upcomingFeatures = [
  { icon: "fa-brain", bgClass: "purple-bg", label: "AI Hairstyle Suggestions" },
  { icon: "fa-video", bgClass: "pink-bg", label: "Video Consultation" },
  { icon: "fa-gift", bgClass: "green-bg", label: "Loyalty Rewards" },
  { icon: "fa-stopwatch", bgClass: "blue-bg", label: "Smart Watch Notification" },
  { icon: "fa-shopping-cart", bgClass: "purple-bg", label: "Salon Product Marketplace" },
  { icon: "fa-globe", bgClass: "pink-bg", label: "Multiple Language Support" },
];

export default function CertificatesSection() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    file: "",
    title: "",
  });

  const openCertificate = (file, title) => {
    setModalState({ isOpen: true, file, title });
  };

  const closeCertificate = () => {
    setModalState({ isOpen: false, file: "", title: "" });
  };

  return (
    <>
      <CertificateModal
        isOpen={modalState.isOpen}
        file={modalState.file}
        title={modalState.title}
        onClose={closeCertificate}
      />

      <section id="certificates" className="cert-section">
        <div className="cert-container">
          <div className="cert-header">
            <h2 className="cert-title">
              Certificates <span className="highlight">&amp; </span>Documents
            </h2>
            <p className="cert-description">
              Explore SalonApp official achievements, certifications, and project documents that showcase our innovation, technical excellence, and commitment to delivering a secure, reliable, and user-friendly salon booking platform.
            </p>
          </div>

          <div className="cert-main-grid">
            <div className="cert-featured-left">
              <div className="featured-doc-frame">
                <div className="featured-badge-label">
                  <span className="badge-glow-dot"></span>
                  <i className="fas fa-award"></i>
                  <span>Official Certified</span>
                </div>
                <img
                  id="featuredMainImg"
                  src="img/copyright-cert.png"
                  alt="Copyright Certificate"
                  className="featured-doc-img"
                />
              </div>
            </div>

            {/* 2x2 Grid for PDF Cards */}
            <div className="doc-cards-grid">
              {docCards.map((card) => (
                <div className="doc-card" key={card.pdf}>
                  <div className="doc-thumb-wrapper">
                    <span className="pdf-tag">PDF</span>
                    <img src={card.thumb} alt={card.alt} />
                    <div className="doc-overlay">
                      <button
                        className="view-doc-btn"
                        type="button"
                        onClick={() => openCertificate(card.pdf, card.modalTitle)}
                      >
                        <i className="fas fa-eye"></i>
                        <span>View</span>
                      </button>
                    </div>
                  </div>
                  <div className="doc-info">
                    <h4>{card.title}</h4>
                    <p>{card.pages}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Features Banner */}
          <div className="upcoming-features-box">
            <div className="banner-header-content">
              <span className="banner-badge">Coming Soon</span>
              <h4 className="upcoming-title">Upcoming Features</h4>
            </div>

            <div className="features-flex">
              {upcomingFeatures.map((feat) => (
                <div className="feature-item" key={feat.label}>
                  <div className={`stat-icon ${feat.bgClass}`}>
                    <i className={`fas ${feat.icon}`}></i>
                  </div>
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}