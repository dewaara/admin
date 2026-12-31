import React, { useState, useEffect, useRef } from "react";

export default function CertificateModal({ isOpen, file, title, onClose }) {
  const [currentZoom, setCurrentZoom] = useState(1);
  const viewportRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentZoom(1);
    }
  }, [isOpen, file]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const zoomIn = () => {
    setCurrentZoom((prev) => (prev < 2.0 ? prev + 0.15 : prev));
  };

  const zoomOut = () => {
    setCurrentZoom((prev) => (prev > 0.6 ? prev - 0.15 : prev));
  };

  const toggleFullscreen = () => {
    const elem = viewportRef.current;
    if (!document.fullscreenElement) {
      if (elem && elem.requestFullscreen) {
        elem.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div
      id="certificateModel"
      className={`certificate-model ${isOpen ? "show" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="certificate-model-content">
        <div className="model-header">
          <h3 id="pdfTitle" className="pdf-doc-title">
            {title || "Document Title"}
          </h3>
          <div className="header-action">
            <a
              id="downloadPdf"
              className="download-btn"
              href={file || "#"}
              download
            >
              <i className="fa fa-download"></i>
              Download File
            </a>
          </div>
          <span className="close-model" onClick={onClose}>
            &times;
          </span>
        </div>

        <div className="pdf-viewport" id="pdfViewport" ref={viewportRef}>
          <div
            className="pdf-canvas-wrapper"
            id="pdfCanvasWrapper"
            style={{ transform: `scale(${currentZoom})` }}
          >
            <iframe
              id="pdfViewer"
              src={isOpen && file ? `${file}#toolbar=0&navpannes=0&scrollbar=1` : ""}
              title={title || "PDF Viewer"}
              frameBorder="0"
            ></iframe>
          </div>
          <div className="pdf-floating-controls">
            <button type="button" onClick={zoomIn} title="Zoom In">
              <i className="fas fa-plus"></i>
            </button>
            <button type="button" onClick={zoomOut} title="Zoom Out">
              <i className="fas fa-minus"></i>
            </button>
            <button type="button" onClick={toggleFullscreen} title="Fullscreen">
              <i className="fas fa-expand"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}