import React, { useState, useEffect } from 'react';
import AuthScreen from './components/AuthScreen';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardHome from './components/DashboardHome';
import AppointmentsView from './components/AppointmentsView';
import CustomersView from './components/CustomersView';
import StaffView from './components/StaffView';
import EarningsView from './components/EarningsView';
import {
  ServicesView,
  ReviewsView,
  OffersView,
  SettingsView,
} from './components/SecondaryModules';
import BookAppointmentModal from './components/BookAppointmentModal';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_STYLISTS,
  INITIAL_CUSTOMERS,
  INITIAL_SERVICES_LIST,
  INITIAL_REVIEWS,
  INITIAL_OFFERS,
} from './data/mockData';

const STORAGE_KEY = 'salonapp_partner_state_v1';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedBranch, setSelectedBranch] = useState('koramangala');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const loadSaved = (key, fallback) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed[key] || fallback;
    } catch {
      return fallback;
    }
  };

  const [appointments, setAppointments] = useState(() =>
    loadSaved('appointments', INITIAL_APPOINTMENTS)
  );
  const [stylists, setStylists] = useState(() =>
    loadSaved('stylists', INITIAL_STYLISTS)
  );
  const [customers, setCustomers] = useState(() =>
    loadSaved('customers', INITIAL_CUSTOMERS)
  );
  const [services, setServices] = useState(() =>
    loadSaved('services', INITIAL_SERVICES_LIST)
  );
  const [reviews, setReviews] = useState(() =>
    loadSaved('reviews', INITIAL_REVIEWS)
  );
  const [offers, setOffers] = useState(() =>
    loadSaved('offers', INITIAL_OFFERS)
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ appointments, stylists, customers, services, reviews, offers })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments, stylists, customers, services, reviews, offers]);

  const handleToggleStatus = (id) => {
    const order = ['Confirmed', 'Pending', 'Completed', 'Cancelled'];
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id !== id) return apt;
        const nextIdx = (order.indexOf(apt.status) + 1) % order.length;
        return { ...apt, status: order[nextIdx] };
      })
    );
  };

  const handleRescheduleAppointment = (aptId, newStylistId, newStartMin, newTimeRange) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === aptId
          ? {
              ...apt,
              stylistId: newStylistId,
              startMin: newStartMin,
              timeRange: newTimeRange,
              date: `15 May, ${newTimeRange.split(' - ')[0]}`,
            }
          : apt
      )
    );
  };

  const handleAddBooking = (newBooking) => {
    setAppointments((prev) => [newBooking, ...prev]);
  };

  const handleToggleShift = (stylistId) => {
    const shifts = ['On Duty', 'On Break', 'Off Duty'];
    setStylists((prev) =>
      prev.map((s) => {
        if (s.id !== stylistId) return s;
        const next = shifts[(shifts.indexOf(s.shiftStatus) + 1) % shifts.length];
        return { ...s, shiftStatus: next };
      })
    );
  };

  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAppointments(INITIAL_APPOINTMENTS);
    setStylists(INITIAL_STYLISTS);
    setCustomers(INITIAL_CUSTOMERS);
    setServices(INITIAL_SERVICES_LIST);
    setReviews(INITIAL_REVIEWS);
    setOffers(INITIAL_OFFERS);
  };

  if (!user) {
    return <AuthScreen onLoginSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className="flex w-full min-h-screen bg-[#F3F9FB] text-[#0F172A]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onLogout={() => setUser(null)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        user={user}
      />

      <div className="flex flex-1 flex-col min-w-0 w-full">
        <Header
          activeTab={activeTab}
          selectedBranch={selectedBranch}
          onBranchChange={setSelectedBranch}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          user={user}
        />

        <main className="flex-1 w-full p-4 sm:p-6">
          {activeTab === 'dashboard' && (
            <DashboardHome
              selectedBranch={selectedBranch}
              appointments={appointments}
              onToggleStatus={handleToggleStatus}
              onOpenBookingModal={() => setBookingModalOpen(true)}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsView
              appointments={appointments}
              stylists={stylists}
              searchQuery={searchQuery}
              onToggleStatus={handleToggleStatus}
              onRescheduleAppointment={handleRescheduleAppointment}
              onOpenBookingModal={() => setBookingModalOpen(true)}
            />
          )}

          {activeTab === 'customers' && (
            <CustomersView
              customers={customers}
              onAddCustomer={(c) => setCustomers((prev) => [c, ...prev])}
            />
          )}

          {activeTab === 'services' && (
            <ServicesView
              services={services}
              onToggleService={(id) =>
                setServices((prev) =>
                  prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
                )
              }
              onAddService={(srv) => setServices((prev) => [srv, ...prev])}
              onUpdateService={(updated) =>
                setServices((prev) =>
                  prev.map((s) => (s.id === updated.id ? updated : s))
                )
              }
              onDeleteService={(id) =>
                setServices((prev) => prev.filter((s) => s.id !== id))
              }
            />
          )}

          {activeTab === 'staff' && (
            <StaffView
              stylists={stylists}
              appointments={appointments}
              onToggleShift={handleToggleShift}
              onAddStylist={(st) => setStylists((prev) => [...prev, st])}
              onUpdateStylist={(updated) =>
                setStylists((prev) =>
                  prev.map((s) => (s.id === updated.id ? updated : s))
                )
              }
              onNavigateAppointments={() => setActiveTab('appointments')}
            />
          )}

          {activeTab === 'reviews' && (
            <ReviewsView
              reviews={reviews}
              onMarkReplied={(id) =>
                setReviews((prev) =>
                  prev.map((r) => (r.id === id ? { ...r, replied: true } : r))
                )
              }
              onUpdateReview={(updated) =>
                setReviews((prev) =>
                  prev.map((r) => (r.id === updated.id ? updated : r))
                )
              }
            />
          )}

          {activeTab === 'earnings' && (
            <EarningsView
              appointments={appointments}
              stylists={stylists}
              offers={offers}
            />
          )}

          {activeTab === 'offers' && (
            <OffersView
              offers={offers}
              onToggleOffer={(id) =>
                setOffers((prev) =>
                  prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o))
                )
              }
              onAddOffer={(off) => setOffers((prev) => [off, ...prev])}
              onUpdateOffer={(updated) =>
                setOffers((prev) =>
                  prev.map((o) => (o.id === updated.id ? updated : o))
                )
              }
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView onResetDemoData={handleResetDemoData} />
          )}
        </main>
      </div>

      <BookAppointmentModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onAddBooking={handleAddBooking}
        stylists={stylists}
      />
    </div>
  );
}