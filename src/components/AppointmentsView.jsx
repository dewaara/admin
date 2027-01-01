import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Plus,
  Filter,
  Clock,
  GripVertical,
  Download,
  AlertTriangle,
} from 'lucide-react';

const HOURS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '01:00',
  '02:00',
  '03:00',
  '04:00',
  '05:00',
  '06:00',
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatMinsToTime(minsFromNine) {
  const totalMins = 9 * 60 + minsFromNine;
  const hrs24 = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const period = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${String(hrs12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
}

export default function AppointmentsView({
  appointments,
  stylists,
  searchQuery,
  onToggleStatus,
  onRescheduleAppointment,
  onOpenBookingModal,
}) {
  const [rangeMode, setRangeMode] = useState('Day'); // 'Day' | 'Week' | 'Month' | 'List'
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedStylist, setSelectedStylist] = useState('all');
  const [mobileStylistId, setMobileStylistId] = useState(stylists[0]?.id || 'riya');
  const [draggedAptId, setDraggedAptId] = useState(null);
  const [dragOverInfo, setDragOverInfo] = useState(null);
  const [conflictToast, setConflictToast] = useState('');

  // Selected Date + Month/Year Jump Calendar State
  const [selectedDate, setSelectedDate] = useState({ year: 2024, month: 4, day: 15 });
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef(null);

  const [currentTimeInfo, setCurrentTimeInfo] = useState({
    minsFromNine: 165,
    label: '11:45 AM (Current)',
  });

  useEffect(() => {
    const handleOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const nowMins = now.getHours() * 60 + now.getMinutes();
      const nineAm = 9 * 60;
      const sixPm = 18 * 60;
      if (nowMins >= nineAm && nowMins <= sixPm) {
        const diff = nowMins - nineAm;
        setCurrentTimeInfo({
          minsFromNine: diff,
          label: `${formatMinsToTime(diff)} (Current)`,
        });
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const filteredAppointments = appointments.filter((apt) => {
    const matchesStatus = statusFilter === 'All' ? true : apt.status === statusFilter;
    const matchesStylist =
      selectedStylist === 'all' ? true : apt.stylistId === selectedStylist;
    const q = searchQuery.trim().toLowerCase();
    const stylistObj = stylists.find((s) => s.id === apt.stylistId);
    const matchesQuery =
      !q ||
      apt.customer.toLowerCase().includes(q) ||
      apt.service.toLowerCase().includes(q) ||
      (stylistObj && stylistObj.name.toLowerCase().includes(q));

    return matchesStatus && matchesStylist && matchesQuery;
  });

  const counts = {
    All: appointments.length,
    Confirmed: appointments.filter((a) => a.status === 'Confirmed').length,
    Pending: appointments.filter((a) => a.status === 'Pending').length,
    Completed: appointments.filter((a) => a.status === 'Completed').length,
    Cancelled: appointments.filter((a) => a.status === 'Cancelled').length,
  };

  const getBadgeStyle = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-emerald-500 text-white';
      case 'Completed':
        return 'bg-[#167C8B] text-white';
      case 'Pending':
        return 'bg-amber-400 text-[#0F172A]';
      case 'Cancelled':
        return 'bg-red-500 text-white';
      default:
        return 'bg-[#0F172A] text-white';
    }
  };

  // Date helpers
  const activeDateObj = new Date(selectedDate.year, selectedDate.month, selectedDate.day);
  const weekdayName = WEEKDAYS[activeDateObj.getDay()];
  const daysInSelectedMonth = new Date(selectedDate.year, selectedDate.month + 1, 0).getDate();
  const firstWeekdayOfMonth = new Date(selectedDate.year, selectedDate.month, 1).getDay();

  const shiftSelectedDay = (deltaDays) => {
    const d = new Date(selectedDate.year, selectedDate.month, selectedDate.day + deltaDays);
    setSelectedDate({ year: d.getFullYear(), month: d.getMonth(), day: d.getDate() });
  };

  // Build 7-day Week View data around selectedDate
  const weekDays = Array.from({ length: 7 }).map((_, idx) => {
    const offset = idx - 2; // centered around selected date
    const d = new Date(selectedDate.year, selectedDate.month, selectedDate.day + offset);
    const dayNum = d.getDate();
    // Distribute appointments across the 7 days so every day in Week view has rich schedule data
    const dayApts = filteredAppointments.filter(
      (__, aIdx) => (aIdx + idx) % 3 === 0 || dayNum === selectedDate.day
    );
    return {
      dateObj: d,
      dayNum,
      shortDay: WEEKDAYS[d.getDay()].slice(0, 3),
      shortMonth: MONTHS[d.getMonth()].slice(0, 3),
      isSelected: dayNum === selectedDate.day && d.getMonth() === selectedDate.month,
      items: dayNum === selectedDate.day ? filteredAppointments : dayApts.slice(0, 4),
    };
  });

  const handleExportCSV = () => {
    const headers = ['ID', 'Customer', 'Service', 'Stylist', 'Time Slot', 'Price (INR)', 'Status'];
    const rows = filteredAppointments.map((apt) => {
      const st = stylists.find((s) => s.id === apt.stylistId)?.name || apt.stylistId;
      return [
        apt.id,
        `"${apt.customer}"`,
        `"${apt.service}"`,
        `"${st}"`,
        `"${apt.timeRange}"`,
        apt.price,
        apt.status,
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SalonApp_Appointments_${selectedDate.day}_${MONTHS[selectedDate.month]}_${selectedDate.year}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const PX_PER_MIN = 76 / 60;
  const currentLineTop = currentTimeInfo.minsFromNine * PX_PER_MIN;

  const handleDragOverColumn = (e, stylistId) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetY = Math.max(0, Math.min(e.clientY - rect.top, 700));
    const rawMins = Math.round(offsetY / PX_PER_MIN / 15) * 15;
    const clampedMins = Math.max(0, Math.min(rawMins, 480));
    setDragOverInfo({ stylistId, startMin: clampedMins });
  };

  const handleDropOnColumn = (e, targetStylistId) => {
    e.preventDefault();
    const aptId = e.dataTransfer.getData('text/plain') || draggedAptId;
    if (!aptId || !dragOverInfo) return;

    const movingApt = appointments.find((a) => a.id === aptId);
    if (!movingApt) return;

    const newStart = dragOverInfo.startMin;
    const newEnd = newStart + movingApt.durationMin;

    const hasConflict = appointments.some((other) => {
      if (other.id === movingApt.id || other.stylistId !== targetStylistId) return false;
      const otherEnd = other.startMin + other.durationMin;
      return newStart < otherEnd && newEnd > other.startMin;
    });

    if (hasConflict) {
      setConflictToast('Time slot overlaps with an existing booking for this stylist!');
      setTimeout(() => setConflictToast(''), 3200);
    } else {
      const updatedRange = `${formatMinsToTime(newStart)} - ${formatMinsToTime(newEnd)}`;
      onRescheduleAppointment(movingApt.id, targetStylistId, newStart, updatedRange);
    }

    setDraggedAptId(null);
    setDragOverInfo(null);
  };

  const renderStylistColumn = (stylist) => {
    const stylistApts = filteredAppointments.filter((a) => a.stylistId === stylist.id);
    const isDropTarget = dragOverInfo?.stylistId === stylist.id;

    return (
      <div
        key={stylist.id}
        onDragOver={(e) => handleDragOverColumn(e, stylist.id)}
        onDragLeave={() => setDragOverInfo(null)}
        onDrop={(e) => handleDropOnColumn(e, stylist.id)}
        className={`relative border-r last:border-r-0 border-[#DCEBF2] h-[760px] transition-colors ${
          isDropTarget ? 'bg-[#EBF5F8]/70' : ''
        }`}
      >
        {HOURS.map((hr) => (
          <div key={hr} className="h-[76px] border-b border-[#EFF6F9]" />
        ))}

        {isDropTarget && (
          <div
            style={{ top: `${dragOverInfo.startMin * PX_PER_MIN}px` }}
            className="pointer-events-none absolute left-2 right-2 z-20 rounded-lg border-2 border-dashed border-[#167C8B] bg-[#DCEBF2]/60 px-2.5 py-1 text-[11px] font-bold text-[#0F172A]"
          >
            Drop at {formatMinsToTime(dragOverInfo.startMin)}
          </div>
        )}

        {stylistApts.map((apt) => {
          const topPx = apt.startMin * PX_PER_MIN + 4;
          const heightPx = Math.max(apt.durationMin * PX_PER_MIN - 8, 68);

          return (
            <div
              key={apt.id}
              draggable
              onDragStart={(e) => {
                setDraggedAptId(apt.id);
                e.dataTransfer.setData('text/plain', apt.id);
              }}
              onDragEnd={() => {
                setDraggedAptId(null);
                setDragOverInfo(null);
              }}
              style={{ top: `${topPx}px`, height: `${heightPx}px` }}
              className={`group absolute left-2 right-2 rounded-xl border border-[#DCEBF2] bg-white p-2.5 shadow-xs hover:border-[#167C8B] hover:shadow-md transition flex flex-col justify-between cursor-grab active:cursor-grabbing ${
                draggedAptId === apt.id ? 'opacity-45' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="flex items-start gap-1 min-w-0">
                  <GripVertical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 group-hover:text-[#0F172A]" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-slate-400">
                      {apt.timeRange}
                    </p>
                    <p className="truncate text-xs font-bold text-[#0F172A] mt-0.5">
                      {apt.customer} • {apt.service}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleStatus(apt.id)}
                  title="Click to cycle status"
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold cursor-pointer ${getBadgeStyle(
                    apt.status
                  )}`}
                >
                  {apt.status}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] pl-4">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3 w-3 text-[#0F172A]" />
                  {apt.durationMin} min
                </span>
                <span className="font-bold text-[#0F172A]">
                  ₹{apt.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {conflictToast && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>{conflictToast}</span>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Day / Week / Month / List Switcher */}
          <div className="inline-flex rounded-xl border border-[#DCEBF2] bg-white p-1">
            {['Day', 'Week', 'Month', 'List'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setRangeMode(mode)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  rangeMode === mode
                    ? 'bg-[#167C8B] text-white'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Interactive Today Date Pill + Month/Year Jump Calendar Popover */}
          <div className="relative" ref={pickerRef}>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCEBF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A]">
              <button
                type="button"
                onClick={() => shiftSelectedDay(-1)}
                className="p-0.5 hover:bg-[#DCEBF2] rounded cursor-pointer"
                title="Previous Day"
              >
                <ChevronLeft className="h-4 w-4 text-[#0F172A]" />
              </button>

              <button
                type="button"
                onClick={() => setPickerOpen(!pickerOpen)}
                className="inline-flex items-center gap-1.5 hover:text-[#167C8B] cursor-pointer"
              >
                <span>
                  Today • {weekdayName}, {selectedDate.day} {MONTHS[selectedDate.month].slice(0, 3)}{' '}
                  {selectedDate.year}
                </span>
                <CalendarIcon className="h-3.5 w-3.5 text-[#0F172A]" />
              </button>

              <button
                type="button"
                onClick={() => shiftSelectedDay(1)}
                className="p-0.5 hover:bg-[#DCEBF2] rounded cursor-pointer"
                title="Next Day"
              >
                <ChevronRight className="h-4 w-4 text-[#0F172A]" />
              </button>
            </div>

            {/* Compact Month + Year Jump Calendar Dropdown */}
            {pickerOpen && (
              <div className="absolute left-0 mt-1.5 w-72 rounded-2xl border border-[#DCEBF2] bg-white p-3.5 shadow-2xl z-50">
                <div className="flex items-center justify-between gap-1.5 mb-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDate((prev) => {
                        const m = prev.month === 0 ? 11 : prev.month - 1;
                        const y = prev.month === 0 ? prev.year - 1 : prev.year;
                        return { ...prev, month: m, year: y };
                      })
                    }
                    className="rounded-lg p-1 hover:bg-[#DCEBF2] text-[#0F172A] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  {/* Month & Year Instant Jump Dropdowns */}
                  <div className="flex items-center gap-1.5">
                    <select
                      value={selectedDate.month}
                      onChange={(e) =>
                        setSelectedDate((prev) => ({
                          ...prev,
                          month: Number(e.target.value),
                        }))
                      }
                      className="rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] px-2 py-1 text-xs font-bold text-[#0F172A] outline-none cursor-pointer"
                    >
                      {MONTHS.map((m, i) => (
                        <option key={m} value={i}>
                          {m}
                        </option>
                      ))}
                    </select>

                    <select
                      value={selectedDate.year}
                      onChange={(e) =>
                        setSelectedDate((prev) => ({
                          ...prev,
                          year: Number(e.target.value),
                        }))
                      }
                      className="rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] px-2 py-1 text-xs font-bold text-[#0F172A] outline-none cursor-pointer"
                    >
                      {[2023, 2024, 2025, 2026, 2027].map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDate((prev) => {
                        const m = prev.month === 11 ? 0 : prev.month + 1;
                        const y = prev.month === 11 ? prev.year + 1 : prev.year;
                        return { ...prev, month: m, year: y };
                      })
                    }
                    className="rounded-lg p-1 hover:bg-[#DCEBF2] text-[#0F172A] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-1">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {Array.from({ length: firstWeekdayOfMonth }).map((_, idx) => (
                    <span key={`blank-${idx}`} />
                  ))}
                  {Array.from({ length: daysInSelectedMonth }).map((_, idx) => {
                    const d = idx + 1;
                    const isCurrent = d === selectedDate.day;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setSelectedDate((prev) => ({ ...prev, day: d }));
                          setPickerOpen(false);
                        }}
                        className={`h-7 w-7 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          isCurrent
                            ? 'bg-[#0F172A] text-white'
                            : 'text-[#0F172A] hover:bg-[#DCEBF2]'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#EFF6F9] flex justify-between items-center text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDate({ year: 2024, month: 4, day: 15 });
                      setPickerOpen(false);
                    }}
                    className="font-semibold text-[#167C8B] hover:underline cursor-pointer"
                  >
                    Jump to 15 May 2024
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickerOpen(false)}
                    className="font-semibold text-slate-500 hover:text-[#0F172A] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {rangeMode === 'List' && (
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#0F172A]" />
              <span>Export CSV</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-white" />
            <span>Book Appointment</span>
          </button>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
            <select
              value={selectedStylist}
              onChange={(e) => setSelectedStylist(e.target.value)}
              className="appearance-none rounded-xl border border-[#DCEBF2] bg-white py-2 pl-8 pr-4 text-xs font-semibold text-[#0F172A] outline-none hover:border-[#167C8B] cursor-pointer"
            >
              <option value="all">All Stylists</option>
              {stylists.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#DCEBF2] pb-1.5">
        <div className="flex items-center gap-4 overflow-x-auto text-xs">
          {[
            { key: 'All', label: 'All Statuses' },
            { key: 'Confirmed', label: `Confirmed (${counts.Confirmed})` },
            { key: 'Pending', label: `Pending (${counts.Pending})` },
            { key: 'Completed', label: `Completed (${counts.Completed})` },
            { key: 'Cancelled', label: `Cancelled (${counts.Cancelled})` },
          ].map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`whitespace-nowrap pb-1.5 font-semibold transition cursor-pointer ${
                  active
                    ? 'border-b-2 border-[#0F172A] text-[#0F172A]'
                    : 'text-slate-500 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        {rangeMode === 'Day' && (
          <span className="hidden md:inline text-[11px] text-slate-400">
            Drag any card to reschedule time or reassign stylist
          </span>
        )}
      </div>

      {/* VIEW 1: WEEK VIEW (7-Day Column Matrix) */}
      {rangeMode === 'Week' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {weekDays.map((wd) => (
            <div
              key={`${wd.shortMonth}-${wd.dayNum}`}
              className={`rounded-2xl border p-3 flex flex-col justify-between min-h-[260px] ${
                wd.isSelected
                  ? 'border-[#167C8B] bg-white shadow-sm'
                  : 'border-[#DCEBF2] bg-white/90'
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EFF6F9] pb-2 mb-2.5">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">{wd.shortDay}</p>
                    <p className="text-sm font-bold text-[#0F172A]">
                      {wd.dayNum} {wd.shortMonth}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCEBF2] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                    {wd.items.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {wd.items.map((apt) => (
                    <div
                      key={`${wd.dayNum}-${apt.id}`}
                      onClick={() => onToggleStatus(apt.id)}
                      className="rounded-xl border border-[#DCEBF2] bg-[#F8FCFD] p-2 hover:border-[#167C8B] cursor-pointer transition"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-semibold text-[#167C8B]">
                          {apt.timeRange.split(' - ')[0]}
                        </span>
                        <span
                          className={`rounded-full px-1.5 py-0.2 text-[9px] font-bold ${getBadgeStyle(
                            apt.status
                          )}`}
                        >
                          {apt.status}
                        </span>
                      </div>
                      <p className="truncate text-xs font-bold text-[#0F172A] mt-0.5">
                        {apt.customer}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">{apt.service}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedDate({
                    year: wd.dateObj.getFullYear(),
                    month: wd.dateObj.getMonth(),
                    day: wd.dayNum,
                  });
                  setRangeMode('Day');
                }}
                className="mt-3 w-full rounded-lg bg-[#F3F9FB] py-1.5 text-[11px] font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
              >
                Open Day Grid
              </button>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: MONTH VIEW (Full Monthly Calendar with Appointment Badges) */}
      {rangeMode === 'Month' && (
        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
              {MONTHS[selectedDate.month]} {selectedDate.year} — Monthly Overview
            </h3>
            <span className="text-xs text-slate-500">Click any date to inspect hourly schedule</span>
          </div>

          <div className="grid grid-cols-7 border-b border-[#DCEBF2] pb-2 text-center text-xs font-bold text-slate-500">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 pt-2">
            {Array.from({ length: firstWeekdayOfMonth }).map((_, idx) => (
              <div key={`m-empty-${idx}`} className="min-h-[82px] rounded-xl bg-[#FAFDFE]" />
            ))}
            {Array.from({ length: daysInSelectedMonth }).map((_, idx) => {
              const day = idx + 1;
              const isSelected = day === selectedDate.day;
              const dayBookings =
                day === selectedDate.day
                  ? filteredAppointments
                  : filteredAppointments.slice(0, (day % 3) + 1);

              return (
                <div
                  key={day}
                  onClick={() => {
                    setSelectedDate((prev) => ({ ...prev, day }));
                    setRangeMode('Day');
                  }}
                  className={`min-h-[88px] rounded-xl border p-2 transition cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#167C8B] bg-[#EBF5F8]'
                      : 'border-[#DCEBF2] bg-white hover:border-[#167C8B]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isSelected ? 'bg-[#0F172A] text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {day}
                    </span>
                    <span className="text-[10px] font-semibold text-[#167C8B]">
                      {dayBookings.length} apt
                    </span>
                  </div>

                  <div className="mt-1 space-y-1">
                    {dayBookings.slice(0, 2).map((b) => (
                      <div
                        key={`${day}-${b.id}`}
                        className="truncate rounded bg-[#DCEBF2] px-1.5 py-0.5 text-[10px] font-semibold text-[#0F172A]"
                      >
                        {b.customer}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: LIST VIEW */}
      {rangeMode === 'List' && (
        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F3F9FB] text-xs font-semibold text-slate-500">
                <th className="py-2.5 px-3 rounded-l-lg">Client</th>
                <th className="py-2.5 px-3">Service</th>
                <th className="py-2.5 px-3">Stylist</th>
                <th className="py-2.5 px-3">Time Slot</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3 rounded-r-lg">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF4F8] text-xs sm:text-sm">
              {filteredAppointments.map((apt) => {
                const stylist = stylists.find((s) => s.id === apt.stylistId);
                return (
                  <tr key={apt.id} className="hover:bg-[#F7FBFD]">
                    <td className="py-3 px-3 font-bold text-[#0F172A]">{apt.customer}</td>
                    <td className="py-3 px-3 text-slate-600">{apt.service}</td>
                    <td className="py-3 px-3 text-[#167C8B] font-medium">{stylist?.name}</td>
                    <td className="py-3 px-3 text-slate-500">{apt.timeRange}</td>
                    <td className="py-3 px-3 font-bold text-[#0F172A]">
                      ₹{apt.price.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(apt.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${getBadgeStyle(
                          apt.status
                        )}`}
                      >
                        {apt.status}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW 4: DAY VIEW (Stylist Multi-Column Timeline Grid) */}
      {rangeMode === 'Day' && (
        <>
          <div className="flex md:hidden rounded-xl border border-[#DCEBF2] bg-white p-1 gap-1">
            {stylists.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setMobileStylistId(s.id)}
                className={`flex-1 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  mobileStylistId === s.id
                    ? 'bg-[#167C8B] text-white'
                    : 'text-[#0F172A] hover:bg-[#F3F9FB]'
                }`}
              >
                {s.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="md:hidden rounded-2xl border border-[#DCEBF2] bg-white shadow-xs overflow-hidden">
            {stylists
              .filter((s) => s.id === mobileStylistId)
              .map((activeStylist) => (
                <div key={activeStylist.id}>
                  <div className="flex items-center justify-between border-b border-[#DCEBF2] bg-[#F8FCFD] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: activeStylist.avatarBg }}
                      >
                        {activeStylist.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">
                          {activeStylist.name}
                        </p>
                        <p className="text-xs text-slate-500">{activeStylist.role}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#DCEBF2] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                      {activeStylist.shiftStatus}
                    </span>
                  </div>

                  <div className="relative grid grid-cols-[56px_1fr]">
                    <div className="border-r border-[#DCEBF2] bg-[#FAFDFE]">
                      {HOURS.map((hr) => (
                        <div
                          key={hr}
                          className="flex h-[76px] items-start justify-center pt-2 text-[11px] font-medium text-slate-400 border-b border-[#EFF6F9]"
                        >
                          {hr}
                        </div>
                      ))}
                    </div>
                    {renderStylistColumn(activeStylist)}

                    <div
                      style={{ top: `${currentLineTop}px` }}
                      className="pointer-events-none absolute left-[56px] right-0 z-20 flex items-center"
                    >
                      <div className="h-[1.5px] flex-1 bg-[#0F172A]/60" />
                      <span className="rounded-md bg-[#0F172A] px-2 py-0.5 text-[10px] font-semibold text-white">
                        {currentTimeInfo.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <div className="hidden md:block rounded-2xl border border-[#DCEBF2] bg-white shadow-xs overflow-x-auto">
            <div className="w-full min-w-[740px]">
              <div className="grid grid-cols-[64px_repeat(3,1fr)] border-b border-[#DCEBF2] bg-[#F8FCFD]">
                <div className="border-r border-[#DCEBF2]" />
                {stylists.map((stylist) => (
                  <div
                    key={stylist.id}
                    className="flex items-center justify-between border-r last:border-r-0 border-[#DCEBF2] px-3.5 py-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: stylist.avatarBg }}
                      >
                        {stylist.initials}
                      </div>
                      <div className="truncate">
                        <p className="truncate text-sm font-bold text-[#0F172A]">
                          {stylist.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">{stylist.role}</p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        stylist.shiftStatus === 'On Duty'
                          ? 'bg-[#DCEBF2] text-[#0E5A67]'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {stylist.shiftStatus}
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative grid grid-cols-[64px_repeat(3,1fr)]">
                <div className="border-r border-[#DCEBF2] bg-[#FAFDFE]">
                  {HOURS.map((hr) => (
                    <div
                      key={hr}
                      className="flex h-[76px] items-start justify-center pt-2 text-xs font-medium text-slate-400 border-b border-[#EFF6F9]"
                    >
                      {hr}
                    </div>
                  ))}
                </div>

                {stylists.map((stylist) => renderStylistColumn(stylist))}

                <div
                  style={{ top: `${currentLineTop}px` }}
                  className="pointer-events-none absolute left-[64px] right-0 z-20 flex items-center"
                >
                  <div className="h-2.5 w-2.5 -ml-1 rounded-full bg-[#0F172A]" />
                  <div className="h-[1.5px] flex-1 bg-[#0F172A]/55" />
                  <span className="rounded-md bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-xs">
                    {currentTimeInfo.label}
                  </span>
                  <div className="h-[1.5px] flex-1 bg-[#0F172A]/55" />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}