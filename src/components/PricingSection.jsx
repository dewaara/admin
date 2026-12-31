import React, { useState } from "react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    subtext: "Best for New Salons",
    icon: "fa-paper-plane",
    monthly: "99",
    yearly: "79",
    cta: "Get Started",
    featured: false,
    features: [
      { text: "1 Salon Branch" },
      { text: "Unlimited Customers" },
      { text: "Online Booking" },
      { text: "Service Management" },
      { text: "Staff Management (2)" },
      { text: "OTP Secure Access" },
      { text: "Customer Reviews" },
      { text: "Basic Dashboard" },
      { text: "₹5 Fee / Booking" },
      { text: "Cloud Backup" },
    ],
  },
  {
    id: "pro",
    name: "Professional",
    subtext: "Best for Growing Salons",
    icon: "fa-gem",
    monthly: "149",
    yearly: "119",
    cta: "Start Free Trial",
    featured: true,
    features: [
      { text: "Up to 3 Branches" },
      { text: "Unlimited Staff" },
      { text: "Live Queue System" },
      { text: "Real-time Updates" },
      { text: "Google Maps Sync" },
      { text: "Promo Codes" },
      {
        text: "Live Queue Management",
        tooltip: "Real-time tracking of waiting customers",
      },
      { text: "Membership Plans" },
      { text: "Wallet System" },
      { text: "Daily Sales Report" },
      { text: "Analytics Panel" },
      { text: "WhatsApp Alerts" },
      { text: "Priority Support" },
    ],
  },
  {
    id: "prem",
    name: "Premium",
    subtext: "Best for Large Salons",
    icon: "fa-crown",
    monthly: "199",
    yearly: "159",
    cta: "Go Premium",
    featured: false,
    features: [
      { text: "Unlimited Branches" },
      { text: "Unlimited Staff" },
      { text: "Business Analytics" },
      { text: "Inventory Control" },
      { text: "Employee Attendance" },
      { text: "Loyalty Program" },
      { text: "Custom QR Menu" },
      { text: "24×7 Support" },
      { text: "Dedicated Manager" },
      { text: "Early Access" },
    ],
  },
];

const guarantees = [
  { icon: "fa-shield-halved", title: "No Hidden Charges", desc: "100% Transparent" },
  { icon: "fa-rotate-left", title: "Cancel Anytime", desc: "No Lock-in Period" },
  { icon: "fa-file-shield", title: "Salon Register Certificate", desc: "Official Certificate" },
  { icon: "fa-laptop-code", title: "Free Dashboard Access", desc: "Admin Panel Access" },
  { icon: "fa-lock", title: "Secure & Safe", desc: "Your data is protected" },
  { icon: "fa-headset", title: "24×7 Support", desc: "We are here for you" },
];

export default function PricingSection({ onOpenActionModal }) {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const handlePlanClick = (plan, price) => {
    if (onOpenActionModal) {
      onOpenActionModal({
        type: "register",
        plan: `${plan.name} (₹${price}/mo)`,
        cycle: billingCycle,
      });
    }
  };

  return (
    <section id="pricing" className="pricing-section pricing-enhanced">
      {/* Header */}
      <div className="pricing-header">
        <h2>Flexible Pricing for Every Salon</h2>
        <p>
          Simple, transparent plans designed to scale effortlessly with your salon business.
        </p>

        {/* Billing Toggle Switch */}
        <div className="billing-toggle-container">
          <div className="toggle-switch">
            <button
              type="button"
              className={`toggle-btn ${billingCycle === "monthly" ? "active" : ""}`}
              id="monthlyBtn"
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`toggle-btn ${billingCycle === "yearly" ? "active" : ""}`}
              id="yearlyBtn"
              onClick={() => setBillingCycle("yearly")}
            >
              Yearly <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="pricing-grid">
        {plans.map((plan) => {
          const price = billingCycle === "monthly" ? plan.monthly : plan.yearly;
          return (
            <div
              key={plan.id}
              className={`pricing-card ${plan.featured ? "featured-card" : "side-card"}`}
            >
              {plan.featured && (
                <div className="most-popular-badge">
                  <i className="fa-solid fa-star"></i> MOST POPULAR
                </div>
              )}

              {/* Card Summary Block (Left on Tablet, Top on Desktop/Mobile) */}
              <div className="card-summary-block">
                <div className="card-header-row">
                  <div className="header-left">
                    <div className="card-top-icon">
                      <i className={`fa-solid ${plan.icon}`}></i>
                    </div>
                    <div className="card-title-group">
                      <div className="card-plan-name">{plan.name}</div>
                      <p className="card-subtext">{plan.subtext}</p>
                    </div>
                  </div>
                  <div className="card-price-right">
                    <span className="currency">₹</span>
                    <span className="amount">{price}</span>
                    <span className="duration">/mo</span>
                  </div>
                </div>

                <div className="billing-caption">
                  {billingCycle === "yearly"
                    ? "Billed yearly • 20% discount applied"
                    : "Billed monthly • No lock-in"}
                </div>

                <button
                  type="button"
                  className={`plan-btn desktop-tablet-btn ${
                    plan.featured ? "solid-btn" : "outline-btn"
                  }`}
                  onClick={() => handlePlanClick(plan, price)}
                >
                  {plan.cta}
                </button>
              </div>

              <div className="card-divider"></div>

              {/* Feature List */}
              <ul className={`feature-list ${plan.featured ? "double-col" : ""}`}>
                {plan.features.map((feat) => (
                  <li key={feat.text}>
                    <i className="fa-solid fa-check"></i>
                    <span>{feat.text}</span>
                    {feat.tooltip && (
                      <span className="info-tooltip" data-tooltip={feat.tooltip}>
                        <i className="fa-solid fa-circle-info"></i>
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`plan-btn mobile-only-btn ${
                  plan.featured ? "solid-btn" : "outline-btn"
                }`}
                onClick={() => handlePlanClick(plan, price)}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Feature Guarantees Bar */}
      <div className="guarantee-bar">
        {guarantees.map((item) => (
          <div className="guarantee-item" key={item.title}>
            <div className="g-icon">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>
            <div className="g-text">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}