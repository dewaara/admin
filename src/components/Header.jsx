import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Search,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Bell,
} from 'lucide-react';
import { BRANCHES } from '../data/mockData';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function Header({
  activeTab,
  selectedBranch,
  onBranchChange,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  user,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [calYear, setCalYear] = useState(2024);
  const [calMonth, setCalMonth] = useState(4); // May (0-indexed)
  const [selectedDay, setSelectedDay] = useState(15);
  const calRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (calRef.current && !calRef.current.contains(e.target)) {
        setCalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isAppointments = activeTab === 'appointments';
  const pageTitle =
    activeTab === 'dashboard'
      ? 'Dashboard'
      : activeTab === 'appointments'
      ? 'Appointments'
      : activeTab.charAt(0).toUpperCase() + activeTab.slice(1);

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayOffset = new Date(calYear, calMonth, 1).getDay();

  const shiftMonth = (dir) => {
    let nextMonth = calMonth + dir;
    let nextYear = calYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setCalMonth(nextMonth);
    setCalYear(nextYear);
  };

  const formattedRange = `${Math.max(1, selectedDay - 2)} ${MONTHS[calMonth].slice(0, 3)} - ${Math.min(
    daysInMonth,
    selectedDay + 4
  )} ${MONTHS[calMonth].slice(0, 3)} ${calYear}`;

  return (
    <header className="w-full border-b border-[#DCEBF2] bg-white px-4 py-2.5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Mobile Drawer Toggle + Compact Page Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden rounded-lg border border-[#DCEBF2] bg-[#F3F9FB] p-1.5 text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="truncate">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] leading-tight">
              {pageTitle}
            </h1>
            {isAppointments && (
              <p className="text-[11px] text-slate-500">
                Live Schedule • {selectedDay} {MONTHS[calMonth].slice(0, 3)} {calYear}
              </p>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {isAppointments ? (
            <div className="relative w-44 sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search client or stylist..."
                className="w-full rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] py-1.5 pl-8 pr-2.5 text-xs text-[#0F172A] placeholder-slate-400 outline-none focus:border-[#167C8B] focus:bg-white"
              />
            </div>
          ) : (
            /* Interactive Mini Calendar Trigger */
            <div className="relative" ref={calRef}>
              <button
                type="button"
                onClick={() => setCalOpen(!calOpen)}
                className="flex items-center gap-1.5 rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#167C8B] transition cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0F172A]" />
                <span>{formattedRange}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#0F172A]" />
              </button>

              {calOpen && (
                <div className="absolute right-0 mt-1.5 w-64 rounded-xl border border-[#DCEBF2] bg-white p-3 shadow-xl z-50">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() => shiftMonth(-1)}
                      className="rounded-md p-1 hover:bg-[#DCEBF2] text-[#0F172A] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-bold text-[#0F172A]">
                      {MONTHS[calMonth]} {calYear}
                    </span>
                    <button
                      type="button"
                      onClick={() => shiftMonth(1)}
                      className="rounded-md p-1 hover:bg-[#DCEBF2] text-[#0F172A] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-slate-400 mb-1">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {Array.from({ length: firstDayOffset }).map((_, i) => (
                      <span key={`empty-${i}`} />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const day = idx + 1;
                      const isSelected = day === selectedDay;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            setSelectedDay(day);
                            setCalOpen(false);
                          }}
                          className={`h-7 w-7 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                            isSelected
                              ? 'bg-[#0F172A] text-white'
                              : 'text-[#0F172A] hover:bg-[#DCEBF2]'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Branch Selector */}
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
            <select
              value={selectedBranch}
              onChange={(e) => onBranchChange(e.target.value)}
              className="appearance-none rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] py-1.5 pl-8 pr-7 text-xs font-medium text-[#0F172A] outline-none hover:border-[#167C8B] cursor-pointer"
            >
              {BRANCHES.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] text-[#0F172A] hover:bg-[#DCEBF2] transition cursor-pointer"
            >
              <Bell className="h-4 w-4 text-[#0F172A]" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#167C8B]" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-xl border border-[#DCEBF2] bg-white p-3 shadow-xl z-50">
                <p className="text-xs font-bold text-[#0F172A] mb-1.5">Notifications</p>
                <div className="space-y-1.5 text-[11px] text-slate-600">
                  <div className="rounded-lg bg-[#F3F9FB] p-2">
                    <span className="font-semibold text-[#0F172A]">Ananya Singh</span> requested
                    Hair Color at 01:00 PM.
                  </div>
                  <div className="rounded-lg bg-[#F3F9FB] p-2">
                    Daily revenue crossed <span className="font-semibold text-[#167C8B]">₹45,000</span>.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Pill */}
          <div className="flex items-center gap-1.5 rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] py-1 pl-1.5 pr-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F172A] text-[11px] font-bold text-white">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-[#0F172A]">
              {isAppointments ? user?.name || 'Priya S.' : 'Admin'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}