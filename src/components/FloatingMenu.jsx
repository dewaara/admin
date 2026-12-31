import React from "react";

export default function FloatingMenu({ onOpenVideo }) {
  return (
    <aside className="right-floating-menu">
      <div className="float-group">
        <button
          className="float-btn demo"
          id="floatPlayDemoBtn"
          title="Watch Demo"
          onClick={onOpenVideo}
        >
          <i className="fas fa-play"></i>
        </button>
      </div>
      <div className="float-group">
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noreferrer"
          className="float-btn whatsapp"
          title="WhatsApp"
        >
          <i className="fas fa-comment"></i>
        </a>
      </div>
      <div className="float-group">
        <a
          href="mailto:support@salonapp.com"
          className="float-btn email"
          title="Email Us"
        >
          <i className="fas fa-envelope"></i>
        </a>
      </div>
    </aside>
  );
}