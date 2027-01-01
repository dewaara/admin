import React, { useState, useMemo } from 'react';
import {
  Search,
  UserPlus,
  Download,
  Star,
  IndianRupee,
  Users,
  RefreshCw,
  MoreHorizontal,
  X,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

const TIER_STYLES = {
  VIP: 'bg-[#0F172A] text-white',
  Gold: 'bg-amber-100 text-amber-800 border border-amber-200',
  Silver: 'bg-[#DCEBF2] text-[#0E5A67] border border-[#167C8B]/30',
  Bronze: 'bg-orange-100 text-orange-800 border border-orange-200',
};

export default function CustomersView({ customers, onAddCustomer }) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [tierFilter, setTierFilter] = useState('All');
  const [sortBy, setSortBy] = useState('lastVisit');
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [reminderSent, setReminderSent] = useState(false);

  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    tier: 'Silver',
    preferredStylist: 'Riya Sharma',
    notes: '',
  });

  const pageSize = 7;

  const stats = useMemo(() => {
    const total = 1233 + customers.length; // preserves base directory scale + live additions
    const vipCount = customers.filter((c) => c.tier === 'VIP').length;
    const repeatCount = customers.filter((c) => c.visits >= 5).length;
    const newMonthCount = customers.filter((c) => c.isNewThisMonth).length;
    const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0);
    const avgLtv = customers.length ? Math.round(totalSpent / customers.length) : 0;
    return { total, vipCount, repeatCount, newMonthCount, avgLtv };
  }, [customers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers
      .filter((c) => {
        if (activeTab === 'VIP' && c.tier !== 'VIP') return false;
        if (activeTab === 'Repeat' && c.visits < 5) return false;
        if (activeTab === 'New' && !c.isNewThisMonth) return false;
        if (activeTab === 'Inactive' && c.visits > 5) return false;
        if (tierFilter !== 'All' && c.tier !== tierFilter) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          (c.email || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'spent') return b.totalSpent - a.totalSpent;
        if (sortBy === 'visits') return b.visits - a.visits;
        return b.lastVisit.localeCompare(a.lastVisit);
      });
  }, [customers, query, activeTab, tierFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleExport = () => {
    const rows = [
      ['Name', 'Email', 'Phone', 'Visits', 'Total Spent', 'Tier', 'Last Visit'].join(','),
      ...filtered.map((c) =>
        [
          `"${c.name}"`,
          `"${c.email || ''}"`,
          `"${c.phone}"`,
          c.visits,
          c.totalSpent,
          c.tier,
          `"${c.lastVisit}"`,
        ].join(',')
      ),
    ].join('\n');
    const blob = new Blob([rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SalonApp_Customers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newClient.name.trim() || !newClient.phone.trim()) return;
    onAddCustomer({
      id: `cust-${Date.now()}`,
      name: newClient.name.trim(),
      email: newClient.email.trim() || 'client@salonapp.in',
      phone: newClient.phone.trim(),
      visits: 1,
      totalSpent: 0,
      loyaltyPoints: 50,
      tier: newClient.tier,
      preferredStylist: newClient.preferredStylist,
      notes: newClient.notes.trim() || 'New walk-in client',
      lastVisit: '15 May 2024',
      isNewThisMonth: true,
    });
    setNewClient({
      name: '',
      email: '',
      phone: '',
      tier: 'Silver',
      preferredStylist: 'Riya Sharma',
      notes: '',
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">Customers Management</h2>
          <p className="text-xs text-slate-500">
            Manage client profiles, visit history, loyalty tiers, and spent metrics
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-52 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, phone or email..."
              className="w-full rounded-xl border border-[#DCEBF2] bg-white py-2 pl-8 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#167C8B]"
            />
          </div>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEBF2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Customers</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                {stats.total.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <Users className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-emerald-700">+14.2%</span>{' '}
            <span className="text-slate-400">vs last month</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Repeat Clients</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">68%</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <RefreshCw className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-emerald-700">+3.5%</span>{' '}
            <span className="text-slate-400">retention</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">VIP Members</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">{143 + stats.vipCount}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <Star className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-[#167C8B]">+12</span>{' '}
            <span className="text-slate-400">new this month</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Avg. Lifetime Value</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                ₹{stats.avgLtv.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <IndianRupee className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-emerald-700">+8.4%</span>{' '}
            <span className="text-slate-400">vs last quarter</span>
          </p>
        </div>
      </div>

      {/* Filter Pills + Add New Client */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { key: 'All', label: 'All Customers', count: stats.total },
            { key: 'VIP', label: 'VIP Members', count: 143 + stats.vipCount },
            { key: 'Repeat', label: 'Repeat Clients', count: 836 + stats.repeatCount },
            { key: 'New', label: 'New This Month', count: 90 + stats.newMonthCount },
            { key: 'Inactive', label: 'Inactive', count: 65 },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#167C8B] text-white'
                    : 'bg-white text-[#0F172A] border border-[#DCEBF2] hover:bg-[#EBF5F8]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#DCEBF2] text-[#0F172A]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Add New Client</span>
          </button>

          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] outline-none cursor-pointer"
          >
            <option value="All">Filter by Tier</option>
            <option value="VIP">VIP</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Bronze">Bronze</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] outline-none cursor-pointer"
          >
            <option value="lastVisit">Sort by Last Visit</option>
            <option value="spent">Sort by Total Spent</option>
            <option value="visits">Sort by Total Visits</option>
          </select>
        </div>
      </div>

      {/* Client Directory Table */}
      <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs overflow-x-auto">
        <h3 className="text-base font-bold text-[#0F172A] mb-4">Client Directory</h3>
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#DCEBF2] text-xs font-semibold text-slate-500">
              <th className="py-2.5 px-3">Customer Name</th>
              <th className="py-2.5 px-3">Phone Number</th>
              <th className="py-2.5 px-3">Total Visits</th>
              <th className="py-2.5 px-3">Total Spent (₹)</th>
              <th className="py-2.5 px-3">Loyalty Tier</th>
              <th className="py-2.5 px-3">Last Visit Date</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF6F9] text-xs sm:text-sm">
            {paginated.map((cust) => (
              <tr key={cust.id} className="hover:bg-[#F8FCFD]">
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCEBF2] text-xs font-bold text-[#0F172A]">
                      {cust.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-bold text-[#0F172A]">{cust.name}</p>
                      <p className="text-xs text-slate-400">{cust.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3 text-slate-600">{cust.phone}</td>
                <td className="py-3 px-3 font-semibold text-[#0F172A]">{cust.visits}</td>
                <td className="py-3 px-3 font-bold text-[#0F172A]">
                  ₹{cust.totalSpent.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      TIER_STYLES[cust.tier] || 'bg-[#DCEBF2] text-[#0F172A]'
                    }`}
                  >
                    {cust.tier}
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-500">{cust.lastVisit}</td>
                <td className="py-3 px-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <MoreHorizontal className="h-4 w-4 text-slate-400" />
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClient(cust);
                        setReminderSent(false);
                      }}
                      className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                    >
                      View Profile
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer Pagination */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFF6F9] pt-3 text-xs text-slate-500">
          <span>
            Showing 1-{paginated.length} of {stats.total.toLocaleString('en-IN')} clients
          </span>
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(4, totalPages) }).map((_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`h-7 w-7 rounded-lg font-bold cursor-pointer ${
                    page === p
                      ? 'bg-[#167C8B] text-white'
                      : 'border border-[#DCEBF2] text-[#0F172A] hover:bg-[#DCEBF2]'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Client Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-3">
              <h3 className="text-base font-bold text-[#0F172A]">Add New Client</h3>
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
              placeholder="Client Full Name"
              value={newClient.name}
              onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm outline-none focus:border-[#167C8B]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={newClient.phone}
                onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm outline-none focus:border-[#167C8B]"
              />
              <input
                type="email"
                placeholder="Email address"
                value={newClient.email}
                onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm outline-none focus:border-[#167C8B]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newClient.tier}
                onChange={(e) => setNewClient({ ...newClient, tier: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              >
                <option value="VIP">VIP</option>
                <option value="Gold">Gold</option>
                <option value="Silver">Silver</option>
                <option value="Bronze">Bronze</option>
              </select>
              <select
                value={newClient.preferredStylist}
                onChange={(e) =>
                  setNewClient({ ...newClient, preferredStylist: e.target.value })
                }
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              >
                <option value="Riya Sharma">Riya Sharma</option>
                <option value="Aman Verma">Aman Verma</option>
                <option value="Neha Kapoor">Neha Kapoor</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Care / Allergy Notes"
              value={newClient.notes}
              onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm outline-none focus:border-[#167C8B]"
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
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
              >
                Save Client
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Client Profile Drawer/Modal */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between border-b border-[#DCEBF2] pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">{selectedClient.name}</h3>
                <span
                  className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    TIER_STYLES[selectedClient.tier] || 'bg-[#DCEBF2] text-[#0F172A]'
                  }`}
                >
                  {selectedClient.tier} • {selectedClient.loyaltyPoints} pts
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#167C8B]" /> {selectedClient.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#167C8B]" /> {selectedClient.email}
              </p>
              <p>
                <strong className="text-[#0F172A]">Preferred Stylist:</strong>{' '}
                {selectedClient.preferredStylist}
              </p>
              <p>
                <strong className="text-[#0F172A]">Total Spent:</strong> ₹
                {selectedClient.totalSpent.toLocaleString('en-IN')} ({selectedClient.visits} visits)
              </p>
              <div className="rounded-xl bg-[#F3F9FB] p-3 text-[#0F172A]">
                <strong>Care Notes:</strong> {selectedClient.notes}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {reminderSent ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Reminder sent via SMS/WhatsApp
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setReminderSent(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#167C8B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0E5A67] cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send Reminder</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                className="rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}