import React, { useEffect, useRef } from "react";

export default function Hero({ isVideoOpen, onOpenVideo, onCloseVideo }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isVideoOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch((error) => {
        console.error("Video playback failed:", error);
      });
    } else if (!isVideoOpen && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isVideoOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isVideoOpen) {
        onCloseVideo();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVideoOpen, onCloseVideo]);

  return (
    <main id="home" className="hero-container">
      {/* Left Hero Content */}
      <div className="hero-left">
        <div className="badge">
          <i className="fas fa-star"></i> India's Most Trusted Salon Booking App
        </div>
        <h1 className="hero-title">
          « Barber Appointment<br />
          <span className="highlight">Booking App »</span>
        </h1>
        <p className="hero-description">
          SalonApp connects customers and barbers on a single platform. Customers can book salon appointments by selecting their preferred barber and available time slots. Barbers can manage bookings, schedule appointments, and provide services efficiently.
        </p>

        {/* Primary Action Buttons */}
        <div className="action-buttons">
          <button className="btn-purple-lg">
            <i className="fas fa-download"></i>
            <div>
              <strong>Download App</strong>
              <span>Available on Android &amp; iOS</span>
            </div>
          </button>

          <button className="btn-outline-lg">
            <i className="fas fa-store"></i>
            <div>
              <strong>Register Your Salon</strong>
              <span>Grow Your Business</span>
            </div>
          </button>

          {/* Watch Demo Pointer */}
          <div className="watch-demo">
            <span className="handwritten-text">Watch Demo</span>
            <div className="arrow-svg">
              <svg width="40" height="30" viewBox="0 0 50 40">
                <path
                  d="M 10,5 Q 35,10 25,30"
                  fill="none"
                  stroke="var(--purple-brand)"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 6 3, 0 6" fill="var(--purple-brand)" />
                  </marker>
                </defs>
              </svg>
            </div>
            <button
              className="btn-play"
              type="button"
              id="playDemoBtn"
              aria-label="Play video"
              onClick={onOpenVideo}
            >
              <i className="fas fa-play"></i>
            </button>

            <div
              id="videoModal"
              className={`video-modal ${isVideoOpen ? "is-open" : ""}`}
              style={{ display: isVideoOpen ? "flex" : "none" }}
              aria-hidden={!isVideoOpen}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  onCloseVideo();
                }
              }}
            >
              <div
                className="video-modal-content"
                role="dialog"
                aria-modal="true"
                aria-label="Demo video"
              >
                <button
                  className="video-close"
                  id="closeVideoBtn"
                  aria-label="Close video"
                  onClick={onCloseVideo}
                >
                  &times;
                </button>
                <video
                  ref={videoRef}
                  id="demoVideo"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source src="pdf/video.mp4" type="video/mp4" />
                  Your browser does not support video.
                </video>
              </div>
            </div>
          </div>
        </div>

        {/* Store Badges & QR Code Image */}
        <div className="download-section">
          <div className="store-buttons">
            <a href="#" className="store-badge">
              <img src="img/google-play.png" alt="Get it on Google Play" />
            </a>
          </div>
          <div className="qr-code-box">
            <div className="qr-code-img-wrapper">
              <img src="img/qr.png" alt="QR Code" className="qr-img" />
            </div>
            <p>
              Scan QR Code
              <br />
              to Download App
            </p>
          </div>
        </div>
      </div>

      {/* Right Hero Content */}
      <div className="hero-right">
        <div className="mobile-wrapper">
          <img
            src="img/mobile.png"
            alt="SalonApp Mobile Screenshot"
            className="mobile-img"
          />
          <div className="orbit-ring">
            <div className="orbit-dot"></div>
          </div>
        </div>
      </div>
    </main>
  );
}