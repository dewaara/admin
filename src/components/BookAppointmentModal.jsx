import React, { useState } from 'react';
import { X } from 'lucide-react';
import { INITIAL_STYLISTS } from '../data/mockData';

const SERVICE_OPTIONS = [
  { name: 'Hair Cut & Styling', price: 599, duration: 60 },
  { name: 'Hair Spa', price: 899, duration: 60 },
  { name: 'Global Hair Color', price: 1899, duration: 90 },
  { name: 'Beard Grooming', price: 349, duration: 45 },
  { name: 'Facial & Skin Treatment', price: 1299, duration: 60 },
  { name: 'Manicure & Pedicure', price: 999, duration: 60 },
];

const TIME_SLOTS = [
  { label: '09:30 AM - 10:30 AM', startMin: 30 },
  { label: '11:00 AM - 12:00 PM', startMin: 120 },
  { label: '01:00 PM - 02:00 PM', startMin: 240 },
  { label: '03:00 PM - 04:00 PM', startMin: 360 },
  { label: '04:30 PM - 05:30 PM', startMin: 450 },
];

export default function BookAppointmentModal({
  isOpen,
  onClose,
  onAddBooking,
  stylists = INITIAL_STYLISTS,
}) {
  const [customer, setCustomer] = useState('');
  const [stylistId, setStylistId] = useState(stylists[0]?.id || 'riya');
  const [serviceName, setServiceName] = useState(SERVICE_OPTIONS[0].name);
  const [slotIndex, setSlotIndex] = useState(2);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [status, setStatus] = useState('Confirmed');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customer.trim()) return;

    const chosenService =
      SERVICE_OPTIONS.find((s) => s.name === serviceName) || SERVICE_OPTIONS[0];
    const chosenSlot = TIME_SLOTS[slotIndex] || TIME_SLOTS[0];

    onAddBooking({
      id: `apt-${Date.now()}`,
      stylistId,
      customer: customer.trim(),
      service: chosenService.name,
      timeRange: chosenSlot.label,
      date: `15 May, ${chosenSlot.label.split(' - ')[0]}`,
      startMin: chosenSlot.startMin,
      durationMin: chosenService.duration,
      price: chosenService.price,
      paymentMode,
      status,
    });

    setCustomer('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-3.5">
          <h3 className="text-lg font-bold text-[#0F172A]">
            Book New Appointment
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Customer Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Aarav Sharma"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Assign Stylist
              </label>
              <select
                value={stylistId}
                onChange={(e) => setStylistId(e.target.value)}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B]"
              >
                {stylists.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Service
              </label>
              <select
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B]"
              >
                {SERVICE_OPTIONS.map((srv) => (
                  <option key={srv.name} value={srv.name}>
                    {srv.name} (₹{srv.price})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Time Slot
              </label>
              <select
                value={slotIndex}
                onChange={(e) => setSlotIndex(Number(e.target.value))}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B]"
              >
                {TIME_SLOTS.map((slot, i) => (
                  <option key={slot.label} value={i}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Payment
              </label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B]"
              >
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Cash">Cash</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2.5 text-[#0F172A] outline-none focus:border-[#167C8B]"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#DCEBF2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F3F9FB] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-black cursor-pointer"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}