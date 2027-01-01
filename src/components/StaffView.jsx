import React, { useState, useMemo } from 'react';
import {
  Search,
  UserPlus,
  CalendarClock,
  Star,
  Calendar,
  Clock,
  BarChart3,
  Pencil,
  X,
  CheckCircle2,
} from 'lucide-react';

export default function StaffView({
  stylists,
  appointments,
  onToggleShift,
  onAddStylist,
  onUpdateStylist,
  onNavigateAppointments,
}) {
  const [query, setQuery] = useState('');
  const [filterTab, setFilterTab] = useState('All');
  const [editingStaff, setEditingStaff] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showShiftModal, setShowShiftModal] = useState(false);
  const [leaveNotice, setLeaveNotice] = useState('');

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: 'Senior Stylist',
    group: 'Stylists',
    station: 'Station 5',
    shiftHours: '09:30 AM - 06:30 PM',
    commissionRate: 25,
    specializationsText: 'Hair Cut & Styling, Blow Dry',
  });

  const counts = useMemo(
    () => ({
      All: stylists.length,
      OnDuty: stylists.filter((s) => s.shiftStatus === 'On Duty').length,
      OffDuty: stylists.filter((s) => s.shiftStatus !== 'On Duty').length,
      Stylists: stylists.filter((s) => s.group === 'Stylists').length,
      Support: stylists.filter((s) => s.group !== 'Stylists').length,
    }),
    [stylists]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stylists.filter((s) => {
      if (filterTab === 'OnDuty' && s.shiftStatus !== 'On Duty') return false;
      if (filterTab === 'OffDuty' && s.shiftStatus === 'On Duty') return false;
      if (filterTab === 'Stylists' && s.group !== 'Stylists') return false;
      if (filterTab === 'Support' && s.group === 'Stylists') return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        (s.specializations || []).some((sp) => sp.toLowerCase().includes(q))
      );
    });
  }, [stylists, filterTab, query]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newStaff.name.trim()) return;
    const initials = newStaff.name
      .trim()
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    onAddStylist({
      id: `staff-${Date.now()}`,
      name: newStaff.name.trim(),
      role: newStaff.role.trim(),
      group: newStaff.group,
      initials,
      avatarBg: '#167C8B',
      shiftStatus: 'On Duty',
      shiftHours: newStaff.shiftHours,
      station: newStaff.station,
      bookingsToday: 0,
      slotsLeft: 4,
      commissionRate: Number(newStaff.commissionRate) || 22,
      rating: 4.8,
      reviewsCount: 12,
      completionPct: 98,
      specializations: newStaff.specializationsText
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      leaveRequest: null,
    });
    setNewStaff({
      name: '',
      role: 'Senior Stylist',
      group: 'Stylists',
      station: 'Station 5',
      shiftHours: '09:30 AM - 06:30 PM',
      commissionRate: 25,
      specializationsText: 'Hair Cut & Styling, Blow Dry',
    });
    setShowAddModal(false);
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    if (!editingStaff) return;
    onUpdateStylist(editingStaff);
    setEditingStaff(null);
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">Staff & Stylists</h2>
          <p className="text-xs text-slate-500">
            Manage your team, schedules, duty status, and performance
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search staff or specialization..."
            className="w-full rounded-xl border border-[#DCEBF2] bg-white py-2 pl-8 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#167C8B]"
          />
        </div>
      </div>

      {/* Filter Tabs + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { key: 'All', label: `All Staff (${counts.All})` },
            { key: 'OnDuty', label: `On Duty (${counts.OnDuty})` },
            { key: 'OffDuty', label: `Off Duty (${counts.OffDuty})` },
            { key: 'Stylists', label: `Stylists (${counts.Stylists})` },
            { key: 'Support', label: `Support Staff (${counts.Support})` },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilterTab(tab.key)}
              className={`rounded-xl px-3.5 py-2 font-semibold transition cursor-pointer ${
                filterTab === tab.key
                  ? 'bg-[#167C8B] text-white'
                  : 'bg-white text-[#0F172A] border border-[#DCEBF2] hover:bg-[#EBF5F8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>+ Add Staff</span>
          </button>
          <button
            type="button"
            onClick={() => setShowShiftModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEBF2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
          >
            <CalendarClock className="h-3.5 w-3.5" />
            <span>Shift Schedule</span>
          </button>
        </div>
      </div>

      {leaveNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{leaveNotice}</span>
        </div>
      )}

      {/* Stylist Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((stylist) => {
          const liveCount = appointments.filter((a) => a.stylistId === stylist.id).length;
          const bookingsDisplay = Math.max(stylist.bookingsToday ?? liveCount, liveCount);
          const isOnDuty = stylist.shiftStatus === 'On Duty';

          return (
            <div
              key={stylist.id}
              className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: stylist.avatarBg }}
                    >
                      {stylist.initials}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => onToggleShift(stylist.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                          isOnDuty
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOnDuty ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        {stylist.shiftStatus}
                      </button>
                      <div className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-[#0F172A]">{stylist.rating}</span>
                        <span className="text-slate-400">
                          ({stylist.reviewsCount || 120} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#0F172A]">{stylist.name}</h3>
                <p className="text-xs text-slate-500">{stylist.role}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(stylist.specializations || ['Hair Styling']).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#F3F9FB] border border-[#DCEBF2] px-2 py-0.5 text-[11px] font-medium text-[#0E5A67]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#167C8B]" />
                    <span>
                      Today: <strong>{bookingsDisplay} Bookings</strong> (
                      {stylist.slotsLeft > 0 ? `${stylist.slotsLeft} slots left` : 'Full'})
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#167C8B]" />
                    <span>Shift: {stylist.shiftHours}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <BarChart3 className="h-3.5 w-3.5 text-[#167C8B]" />
                    <span>
                      Rating {stylist.rating} • {stylist.completionPct || 97}% Completion
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#EFF6F9]">
                <button
                  type="button"
                  onClick={() => onNavigateAppointments && onNavigateAppointments()}
                  className="rounded-xl border border-[#DCEBF2] bg-white py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                >
                  View Schedule
                </button>
                <button
                  type="button"
                  onClick={() => setEditingStaff({ ...stylist })}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Shift Summary & Leave Requests Table */}
      <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs overflow-x-auto">
        <h3 className="text-base font-bold text-[#0F172A] mb-3">
          Shift Summary & Leave Requests
        </h3>
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#DCEBF2] text-xs font-semibold text-slate-500">
              <th className="py-2.5 px-3">Stylist</th>
              <th className="py-2.5 px-3">Role</th>
              <th className="py-2.5 px-3">Assigned Station</th>
              <th className="py-2.5 px-3">Today&apos;s Hours</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF6F9] text-xs sm:text-sm">
            {stylists.map((s) => (
              <tr key={s.id} className="hover:bg-[#F8FCFD]">
                <td className="py-3 px-3 font-bold text-[#0F172A]">{s.name}</td>
                <td className="py-3 px-3 text-slate-600">{s.role}</td>
                <td className="py-3 px-3 text-slate-600">{s.station || 'Station 1'}</td>
                <td className="py-3 px-3 text-slate-600">{s.shiftHours}</td>
                <td className="py-3 px-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      s.shiftStatus === 'On Duty'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {s.shiftStatus}
                  </span>
                </td>
                <td className="py-3 px-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    {s.leaveRequest && (
                      <button
                        type="button"
                        onClick={() => {
                          setLeaveNotice(`Updated leave note for ${s.name}`);
                          setTimeout(() => setLeaveNotice(''), 2500);
                        }}
                        className="rounded-lg bg-[#DCEBF2] px-2.5 py-1 text-xs font-semibold text-[#0E5A67] hover:bg-[#167C8B] hover:text-white cursor-pointer"
                      >
                        Approve Leave
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleShift(s.id)}
                      className="rounded-lg border border-[#DCEBF2] px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                    >
                      Toggle Duty
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-2.5">
              <h3 className="text-base font-bold text-[#0F172A]">Add Staff Member</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={newStaff.name}
              onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Role (e.g., Senior Stylist)"
                value={newStaff.role}
                onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
              <select
                value={newStaff.group}
                onChange={(e) => setNewStaff({ ...newStaff, group: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              >
                <option value="Stylists">Stylists</option>
                <option value="Support Staff">Support Staff</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Station"
                value={newStaff.station}
                onChange={(e) => setNewStaff({ ...newStaff, station: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="Commission %"
                value={newStaff.commissionRate}
                onChange={(e) => setNewStaff({ ...newStaff, commissionRate: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Specializations (comma separated)"
              value={newStaff.specializationsText}
              onChange={(e) =>
                setNewStaff({ ...newStaff, specializationsText: e.target.value })
              }
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-[#DCEBF2] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Add Staff
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Staff Modal */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleEditSave}
            className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-2.5">
              <h3 className="text-base font-bold text-[#0F172A]">Edit {editingStaff.name}</h3>
              <button
                type="button"
                onClick={() => setEditingStaff(null)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={editingStaff.role}
              onChange={(e) => setEditingStaff({ ...editingStaff, role: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={editingStaff.shiftHours}
                onChange={(e) =>
                  setEditingStaff({ ...editingStaff, shiftHours: e.target.value })
                }
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
              <input
                type="number"
                value={editingStaff.commissionRate}
                onChange={(e) =>
                  setEditingStaff({
                    ...editingStaff,
                    commissionRate: Number(e.target.value) || 0,
                  })
                }
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingStaff(null)}
                className="rounded-xl border border-[#DCEBF2] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Shift Schedule Overview Modal */}
      {showShiftModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-3">
              <h3 className="text-base font-bold text-[#0F172A]">Weekly Shift Roster</h3>
              <button
                type="button"
                onClick={() => setShowShiftModal(false)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              {stylists.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl bg-[#F3F9FB] px-3.5 py-2.5"
                >
                  <div>
                    <p className="font-bold text-[#0F172A]">{s.name}</p>
                    <p className="text-slate-500">{s.station} • {s.shiftHours}</p>
                  </div>
                  <span className="rounded-full bg-[#DCEBF2] px-2.5 py-1 font-bold text-[#0E5A67]">
                    {s.shiftStatus}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowShiftModal(false)}
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}