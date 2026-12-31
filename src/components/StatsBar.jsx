import React from "react";

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="stat-item rating-item">
        <div className="avatars">
          <img src="img/1.jpg" alt="User 1" />
          <img src="img/2.jpg" alt="User 2" />
          <img src="img/3.jpg" alt="User 3" />
        </div>
        <div className="rating-details">
          <div className="stars">
            ★★★★★ <strong>4.9/5</strong>
          </div>
          <span>25K+ Customers</span>
        </div>
      </div>

      <div className="stat-divider"></div>

      <div className="stat-item">
        <div className="stat-icon purple-bg">
          <i className="fas fa-store"></i>
        </div>
        <div>
          <h3>5000+</h3>
          <p>Partner Salons</p>
        </div>
      </div>

      <div className="stat-divider"></div>

      <div className="notch-space">
        <div className="scroll-notch">
          <div className="scroll-down-wrapper">
            <div className="scroll-circle">
              <i className="fas fa-arrow-down"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="stat-item">
        <div className="stat-icon pink-bg">
          <i className="fa fa-calendar-check"></i>
        </div>
        <div>
          <h3>10L+</h3>
          <p>Appointments Booked</p>
        </div>
      </div>

      <div className="stat-divider"></div>

      <div className="stat-item">
        <div className="stat-icon green-bg">
          <i className="fas fa-city"></i>
        </div>
        <div>
          <h3>20+</h3>
          <p>Cities</p>
        </div>
      </div>

      <div className="stat-divider"></div>

      <div className="stat-item">
        <div className="stat-icon blue-bg">
          <i className="fas fa-download"></i>
        </div>
        <div>
          <h3>100K+</h3>
          <p>App Downloads</p>
        </div>
      </div>
    </section>
  );
}