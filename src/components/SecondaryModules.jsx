import React, { useState, useMemo, useEffect } from 'react';
import {
  Star,
  Tag,
  RotateCcw,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
  Plus,
  Search,
  MoreHorizontal,
  X,
  Copy,
  Check,
  Flag,
  MessageSquareReply,
  Download,
  ShieldCheck,
  Sliders,
} from 'lucide-react';

const CATEGORY_BADGES = {
  'Hair Care': 'bg-[#DCEBF2] text-[#0E5A67]',
  'Spa & Massage': 'bg-teal-50 text-teal-800',
  'Nail Art': 'bg-cyan-50 text-cyan-800',
  'Bridal & Festive': 'bg-amber-50 text-amber-800',
};

const CATEGORY_THUMBS = {
  'Hair Care':
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="0 0 120 90"><rect width="120" height="90" rx="10" fill="#DCEBF2"/><circle cx="60" cy="36" r="16" fill="#167C8B"/><path d="M28 80c4-18 18-26 32-26s28 8 32 26" fill="#0F172A"/></svg>`
    ),
  'Spa & Massage':
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="0 0 120 90"><rect width="120" height="90" rx="10" fill="#E6F4F6"/><ellipse cx="60" cy="54" rx="34" ry="16" fill="#167C8B"/><circle cx="60" cy="34" r="11" fill="#0E5A67"/></svg>`
    ),
  'Nail Art':
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="0 0 120 90"><rect width="120" height="90" rx="10" fill="#EAF6FA"/><rect x="24" y="24" width="14" height="42" rx="7" fill="#167C8B"/><rect x="44" y="18" width="14" height="48" rx="7" fill="#0E7490"/><rect x="64" y="22" width="14" height="44" rx="7" fill="#167C8B"/><rect x="84" y="30" width="12" height="36" rx="6" fill="#0F172A"/></svg>`
    ),
  'Bridal & Festive':
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="0 0 120 90"><rect width="120" height="90" rx="10" fill="#FEF3C7"/><circle cx="60" cy="38" r="16" fill="#0F172A"/><path d="M30 80c6-17 18-24 30-24s24 7 30 24" fill="#167C8B"/></svg>`
    ),
};

export function ServicesView({
  services,
  onToggleService,
  onAddService,
  onUpdateService,
  onDeleteService,
}) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSrv, setEditingSrv] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    description: '',
    category: 'Hair Care',
    duration: 45,
    price: 799,
    stylistCount: 2,
    imageUrl: '',
  });

  const pageSize = 6;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services
      .filter((s) => {
        if (category !== 'All' && s.category !== category) return false;
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          (s.description || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'priceLow') return a.price - b.price;
        if (sortBy === 'priceHigh') return b.price - a.price;
        return 0;
      });
  }, [services, category, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreate = () => {
    setEditingSrv(null);
    setFormState({
      name: '',
      description: '',
      category: 'Hair Care',
      duration: 45,
      price: 799,
      stylistCount: 2,
      imageUrl: '',
    });
    setModalOpen(true);
  };

  const openEdit = (srv) => {
    setMenuOpenId(null);
    setEditingSrv(srv);
    setFormState({
      name: srv.name,
      description: srv.description || '',
      category: srv.category,
      duration: srv.duration,
      price: srv.price,
      stylistCount: srv.stylistCount || 2,
      imageUrl: srv.imageUrl || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    const payload = {
      ...formState,
      duration: Number(formState.duration) || 45,
      price: Number(formState.price) || 0,
      stylistCount: Number(formState.stylistCount) || 1,
    };
    if (editingSrv) {
      onUpdateService && onUpdateService({ ...editingSrv, ...payload });
    } else {
      onAddService &&
        onAddService({
          id: `srv-${Date.now()}`,
          ...payload,
          active: true,
        });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
            Services Catalog Management
          </h2>
          <p className="text-xs text-slate-500">
            Manage services, pricing, duration, categories, and staff assignments
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search services or categories..."
            className="w-full rounded-xl border border-[#DCEBF2] bg-white py-2 pl-8 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#167C8B]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { key: 'All', label: `All (${28 + services.length})` },
            { key: 'Hair Care', label: 'Hair Care (12)' },
            { key: 'Spa & Massage', label: 'Spa & Massage (8)' },
            { key: 'Nail Art', label: 'Nail Art (6)' },
            { key: 'Bridal & Festive', label: 'Bridal & Festive (8)' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setCategory(tab.key);
                setPage(1);
              }}
              className={`rounded-full px-3.5 py-1.5 font-semibold transition cursor-pointer ${
                category === tab.key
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
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add New Service</span>
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            <option value="popular">Sort by: Most Popular</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {paginated.map((srv) => {
          const thumbSrc =
            srv.imageUrl || CATEGORY_THUMBS[srv.category] || CATEGORY_THUMBS['Hair Care'];

          return (
            <div
              key={srv.id}
              className="relative rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <span
                  className={`inline-block rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${
                    CATEGORY_BADGES[srv.category] || 'bg-[#DCEBF2] text-[#0E5A67]'
                  }`}
                >
                  {srv.category}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-[#0F172A]">{srv.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {srv.description || 'Includes wash, conditioning, cut, and blow-dry'}
                </p>

                <div className="mt-3.5 flex items-center gap-3.5">
                  <img
                    src={thumbSrc}
                    alt={srv.name}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover border border-[#DCEBF2]"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#167C8B]" /> {srv.duration} min
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#0F172A] leading-tight">
                      ₹{srv.price.toLocaleString('en-IN')}
                    </p>

                    <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                      <div className="flex -space-x-1.5">
                        {['RS', 'AV'].map((init) => (
                          <span
                            key={init}
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#167C8B] text-[9px] font-bold text-white ring-2 ring-white"
                          >
                            {init}
                          </span>
                        ))}
                      </div>
                      <span>{srv.stylistCount || 2} Stylists</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#EFF6F9] pt-3">
                <button
                  type="button"
                  onClick={() => onToggleService(srv.id)}
                  className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer"
                >
                  <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                      srv.active ? 'bg-[#167C8B]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition ${
                        srv.active ? 'translate-x-4.5' : 'translate-x-1'
                      }`}
                    />
                  </span>
                  <span className={srv.active ? 'text-[#167C8B]' : 'text-slate-500'}>
                    {srv.active ? 'Active' : 'Paused'}
                  </span>
                </button>

                <div className="relative flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(srv)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-[#DCEBF2] hover:text-[#0F172A] cursor-pointer"
                    title="Edit service"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  {onDeleteService && (
                    <button
                      type="button"
                      onClick={() => onDeleteService(srv.id)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      title="Delete service"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setMenuOpenId((prev) => (prev === srv.id ? null : srv.id))
                    }
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-[#DCEBF2] hover:text-[#0F172A] cursor-pointer"
                    title="More actions"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>

                  {menuOpenId === srv.id && (
                    <div className="absolute right-0 bottom-9 z-20 w-40 rounded-xl border border-[#DCEBF2] bg-white p-1.5 shadow-lg text-xs">
                      <button
                        type="button"
                        onClick={() => openEdit(srv)}
                        className="w-full rounded-lg px-2.5 py-1.5 text-left font-medium text-[#0F172A] hover:bg-[#F3F9FB] cursor-pointer"
                      >
                        Edit Details
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleService(srv.id);
                          setMenuOpenId(null);
                        }}
                        className="w-full rounded-lg px-2.5 py-1.5 text-left font-medium text-[#167C8B] hover:bg-[#F3F9FB] cursor-pointer"
                      >
                        {srv.active ? 'Pause Service' : 'Activate Service'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
        <span>
          Showing 1-{paginated.length} of {28 + services.length} services across 5 categories
        </span>
        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i + 1)}
              className={`h-7 w-7 rounded-lg font-bold cursor-pointer ${
                page === i + 1
                  ? 'bg-[#167C8B] text-white'
                  : 'border border-[#DCEBF2] bg-white text-[#0F172A]'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-2.5">
              <h3 className="text-base font-bold text-[#0F172A]">
                {editingSrv ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              required
              placeholder="Service Name"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Short description"
              value={formState.description}
              onChange={(e) => setFormState({ ...formState, description: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <input
              type="url"
              placeholder="Optional thumbnail image URL"
              value={formState.imageUrl}
              onChange={(e) => setFormState({ ...formState, imageUrl: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-3 gap-2.5">
              <select
                value={formState.category}
                onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-2.5 py-2 text-xs"
              >
                <option value="Hair Care">Hair Care</option>
                <option value="Spa & Massage">Spa & Massage</option>
                <option value="Nail Art">Nail Art</option>
                <option value="Bridal & Festive">Bridal & Festive</option>
              </select>
              <input
                type="number"
                placeholder="Mins"
                value={formState.duration}
                onChange={(e) => setFormState({ ...formState, duration: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-xs"
              />
              <input
                type="number"
                placeholder="Price ₹"
                value={formState.price}
                onChange={(e) => setFormState({ ...formState, price: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#DCEBF2] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   UPGRADED REVIEWS SECTION (KPI Strip + Filters + Inline Reply + Follow-up)
============================================================================ */
const REPLY_TEMPLATES = [
  'Thank you for visiting Naturals Salon! Looking forward to seeing you again.',
  'So glad you loved your session! We have shared your feedback with the team.',
  'Thank you for the honest feedback — our salon manager will reach out before your next visit.',
];

export function ReviewsView({ reviews, onMarkReplied, onUpdateReview }) {
  const [ratingFilter, setRatingFilter] = useState('All');
  const [stylistFilter, setStylistFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [replyingId, setReplyingId] = useState(null);
  const [replyDraft, setReplyDraft] = useState('');

  const metrics = useMemo(() => {
    const total = 184 + reviews.length;
    const avg = reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '4.9';
    const repliedCount = reviews.filter((r) => r.replied).length;
    const responseRate = reviews.length
      ? Math.round((repliedCount / reviews.length) * 100)
      : 100;
    const followUpCount = reviews.filter((r) => r.flagged || r.rating <= 4).length;
    return { total, avg, responseRate, followUpCount };
  }, [reviews]);

  const stylistsList = useMemo(
    () => Array.from(new Set(reviews.map((r) => r.stylist))),
    [reviews]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reviews.filter((r) => {
      if (ratingFilter === '5' && r.rating !== 5) return false;
      if (ratingFilter === '4-' && r.rating > 4) return false;
      if (ratingFilter === 'Unreplied' && r.replied) return false;
      if (stylistFilter !== 'All' && r.stylist !== stylistFilter) return false;
      if (!q) return true;
      return (
        r.customer.toLowerCase().includes(q) ||
        r.comment.toLowerCase().includes(q) ||
        r.service.toLowerCase().includes(q)
      );
    });
  }, [reviews, ratingFilter, stylistFilter, query]);

  const openReplyBox = (rev) => {
    setReplyingId(rev.id);
    setReplyDraft(rev.replyText || REPLY_TEMPLATES[0]);
  };

  const submitReply = (rev) => {
    if (!replyDraft.trim()) return;
    if (onUpdateReview) {
      onUpdateReview({ ...rev, replied: true, replyText: replyDraft.trim() });
    } else {
      onMarkReplied(rev.id);
    }
    setReplyingId(null);
    setReplyDraft('');
  };

  const toggleFlag = (rev) => {
    if (onUpdateReview) {
      onUpdateReview({ ...rev, flagged: !rev.flagged });
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
            Client Reviews & Reputation
          </h2>
          <p className="text-xs text-slate-500">
            Track stylist ratings, respond to client feedback, and flag follow-ups
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client, service or comment..."
            className="w-full rounded-xl border border-[#DCEBF2] bg-white py-2 pl-8 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#167C8B]"
          />
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Average Salon Rating</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-2xl font-bold text-[#0F172A]">{metrics.avg}</span>
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
          </div>
          <p className="mt-1.5 text-xs text-emerald-700 font-semibold">Top 5% in Bangalore</p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Total Verified Reviews</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">{metrics.total}</p>
          <p className="mt-1.5 text-xs text-slate-400">+19 received this month</p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Partner Response Rate</p>
          <p className="mt-1.5 text-2xl font-bold text-[#167C8B]">{metrics.responseRate}%</p>
          <p className="mt-1.5 text-xs text-slate-400">Avg. reply time: 2 hrs</p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Needs Follow-Up</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">{metrics.followUpCount}</p>
          <p className="mt-1.5 text-xs text-amber-700 font-semibold">
            Flagged or ≤4★ feedback
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { key: 'All', label: `All Reviews (${reviews.length})` },
            { key: '5', label: '5 ★ Only' },
            { key: '4-', label: '4 ★ & Below' },
            { key: 'Unreplied', label: 'Needs Reply' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setRatingFilter(tab.key)}
              className={`rounded-full px-3.5 py-1.5 font-semibold transition cursor-pointer ${
                ratingFilter === tab.key
                  ? 'bg-[#167C8B] text-white'
                  : 'bg-white text-[#0F172A] border border-[#DCEBF2] hover:bg-[#EBF5F8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={stylistFilter}
          onChange={(e) => setStylistFilter(e.target.value)}
          className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] cursor-pointer"
        >
          <option value="All">All Stylists</option>
          {stylistsList.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Review Cards */}
      <div className="space-y-3.5">
        {filtered.map((rev) => (
          <div
            key={rev.id}
            className={`rounded-2xl border bg-white p-5 shadow-xs space-y-3 ${
              rev.flagged ? 'border-amber-300' : 'border-[#DCEBF2]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#0F172A]">{rev.customer}</span>
                  <span className="text-xs text-slate-400">• {rev.date}</span>
                  <div className="flex items-center gap-0.5 ml-1">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  {rev.flagged && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      Follow-up Flagged
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-slate-600">&ldquo;{rev.comment}&rdquo;</p>
                <p className="mt-1 text-xs font-medium text-[#167C8B]">
                  Service: {rev.service} • Stylist: {rev.stylist}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFlag(rev)}
                  title="Flag for manager follow-up"
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    rev.flagged
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-[#DCEBF2] bg-[#F7FBFD] text-[#0F172A] hover:bg-[#DCEBF2]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{rev.flagged ? 'Flagged' : 'Flag'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openReplyBox(rev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                    rev.replied
                      ? 'bg-[#DCEBF2] text-[#0E5A67]'
                      : 'bg-[#0F172A] text-white hover:bg-black'
                  }`}
                >
                  <MessageSquareReply className="h-3.5 w-3.5" />
                  <span>{rev.replied ? 'Replied ✓' : 'Reply'}</span>
                </button>
              </div>
            </div>

            {/* Saved Partner Reply */}
            {rev.replyText && replyingId !== rev.id && (
              <div className="rounded-xl border border-[#DCEBF2] bg-[#F3F9FB] px-3.5 py-2.5 text-xs text-[#0F172A]">
                <span className="font-bold text-[#167C8B]">Salon Response: </span>
                {rev.replyText}
              </div>
            )}

            {/* Inline Reply Composer */}
            {replyingId === rev.id && (
              <div className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] p-3.5 space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {REPLY_TEMPLATES.map((tpl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setReplyDraft(tpl)}
                      className="rounded-lg border border-[#DCEBF2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0E5A67] hover:bg-[#DCEBF2] cursor-pointer"
                    >
                      Template {idx + 1}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#DCEBF2] bg-white p-2.5 text-xs text-[#0F172A] outline-none focus:border-[#167C8B]"
                  placeholder="Write your reply to the client..."
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReplyingId(null)}
                    className="rounded-lg border border-[#DCEBF2] bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => submitReply(rev)}
                    className="rounded-lg bg-[#167C8B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0E5A67] cursor-pointer"
                  >
                    Post Reply
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   UPGRADED OFFERS SECTION (Coupon Builder Modal + Copy Code + Segment Scope)
============================================================================ */
export function OffersView({ offers, onToggleOffer, onAddOffer, onUpdateOffer }) {
  const [copiedId, setCopiedId] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [offerForm, setOfferForm] = useState({
    code: '',
    title: '',
    discount: '20% OFF',
    minBill: 999,
    segment: 'All Services',
    validTill: '30 Jun 2024',
  });

  const filtered = useMemo(() => {
    return offers.filter((o) => {
      if (statusTab === 'Live' && !o.active) return false;
      if (statusTab === 'Disabled' && o.active) return false;
      return true;
    });
  }, [offers, statusTab]);

  const handleCopy = (off) => {
    navigator.clipboard?.writeText(off.code);
    setCopiedId(off.id);
    setTimeout(() => setCopiedId(''), 1800);
  };

  const openCreate = () => {
    setEditingOffer(null);
    setOfferForm({
      code: '',
      title: '',
      discount: '20% OFF',
      minBill: 999,
      segment: 'All Services',
      validTill: '30 Jun 2024',
    });
    setModalOpen(true);
  };

  const openEdit = (off) => {
    setEditingOffer(off);
    setOfferForm({
      code: off.code,
      title: off.title,
      discount: off.discount,
      minBill: off.minBill || 799,
      segment: off.segment || 'All Services',
      validTill: off.validTill,
    });
    setModalOpen(true);
  };

  const handleSaveOffer = (e) => {
    e.preventDefault();
    if (!offerForm.code.trim() || !offerForm.title.trim()) return;
    const cleaned = {
      ...offerForm,
      code: offerForm.code.trim().toUpperCase(),
      minBill: Number(offerForm.minBill) || 0,
    };
    if (editingOffer && onUpdateOffer) {
      onUpdateOffer({ ...editingOffer, ...cleaned });
    } else if (onAddOffer) {
      onAddOffer({
        id: `off-${Date.now()}`,
        ...cleaned,
        redemptions: 0,
        active: true,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
            Promotions & Coupon Campaigns
          </h2>
          <p className="text-xs text-slate-500">
            Create discount codes, track redemptions, and target client segments
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#DCEBF2] bg-white p-1 text-xs">
            {['All', 'Live', 'Disabled'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusTab(tab)}
                className={`rounded-lg px-3 py-1 font-semibold cursor-pointer ${
                  statusTab === tab
                    ? 'bg-[#167C8B] text-white'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Offer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {filtered.map((off) => (
          <div
            key={off.id}
            className={`rounded-2xl border p-5 shadow-xs flex flex-col justify-between ${
              off.active
                ? 'border-[#167C8B]/50 bg-white'
                : 'border-[#DCEBF2] bg-white/80'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1 font-mono text-xs font-bold text-white">
                  <Tag className="h-3.5 w-3.5 text-white" />
                  {off.code}
                </span>
                <span className="text-sm font-extrabold text-[#167C8B]">
                  {off.discount}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-[#0F172A]">{off.title}</h3>

              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-md bg-[#F3F9FB] border border-[#DCEBF2] px-2 py-0.5 font-medium text-[#0E5A67]">
                  {off.segment || 'All Services'}
                </span>
                <span className="rounded-md bg-[#F3F9FB] border border-[#DCEBF2] px-2 py-0.5 font-medium text-slate-600">
                  Min Bill: ₹{off.minBill || 799}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-500">Valid till {off.validTill}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFF6F9] pt-3 text-xs">
              <span className="text-slate-600">
                Used <strong>{off.redemptions}</strong> times
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(off)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DCEBF2] bg-[#F7FBFD] px-2.5 py-1 font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                >
                  {copiedId === off.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(off)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-[#DCEBF2] hover:text-[#0F172A] cursor-pointer"
                  title="Edit offer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleOffer(off.id)}
                  className={`rounded-full px-3 py-1 font-bold cursor-pointer ${
                    off.active
                      ? 'bg-[#167C8B] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {off.active ? 'Live' : 'Disabled'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveOffer}
            className="w-full max-w-md rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#DCEBF2] pb-2.5">
              <h3 className="text-base font-bold text-[#0F172A]">
                {editingOffer ? 'Edit Promo Coupon' : 'Create New Promo Coupon'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Coupon Code (e.g. GLOW25)"
                value={offerForm.code}
                onChange={(e) => setOfferForm({ ...offerForm, code: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm uppercase font-mono"
              />
              <input
                type="text"
                required
                placeholder="Discount (e.g. 25% OFF)"
                value={offerForm.discount}
                onChange={(e) => setOfferForm({ ...offerForm, discount: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-sm"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Campaign Title"
              value={offerForm.title}
              onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-sm"
            />

            <div className="grid grid-cols-3 gap-2.5">
              <select
                value={offerForm.segment}
                onChange={(e) => setOfferForm({ ...offerForm, segment: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-2.5 py-2 text-xs"
              >
                <option value="All Services">All Services</option>
                <option value="First Visit">First Visit</option>
                <option value="VIP Members">VIP Members</option>
                <option value="Hair Care">Hair Care</option>
              </select>
              <input
                type="number"
                placeholder="Min Bill ₹"
                value={offerForm.minBill}
                onChange={(e) => setOfferForm({ ...offerForm, minBill: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Expiry Date"
                value={offerForm.validTill}
                onChange={(e) => setOfferForm({ ...offerForm, validTill: e.target.value })}
                className="rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#DCEBF2] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Coupon
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   UPGRADED SETTINGS SECTION (Controlled Persistence + Tax/Booking + JSON Backup)
============================================================================ */
const SETTINGS_STORAGE_KEY = 'salonapp_partner_prefs_v1';

export function SettingsView({ onResetDemoData }) {
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      salonName: 'Naturals Salon',
      gstin: '29AABCN1234F1Z5',
      contactPhone: '+91 80 4123 9876',
      gstRate: 18,
      bufferMins: 15,
      defaultCommission: 25,
      autoConfirmOnline: true,
      smsReminders: true,
    };
  });

  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  const handleExportBackup = () => {
    const rawState = localStorage.getItem('salonapp_partner_state_v1') || '{}';
    const payload = JSON.stringify(
      { preferences: prefs, data: JSON.parse(rawState) },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SalonApp_Partner_Backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl space-y-5">
      <div className="rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2 border-b border-[#DCEBF2] pb-3">
          <ShieldCheck className="h-5 w-5 text-[#167C8B]" />
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
            Salon Profile & GST Billing Configuration
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Salon Display Name
            </label>
            <input
              type="text"
              value={prefs.salonName}
              onChange={(e) => setPrefs({ ...prefs, salonName: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              GSTIN Number
            </label>
            <input
              type="text"
              value={prefs.gstin}
              onChange={(e) => setPrefs({ ...prefs, gstin: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A] font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Reception Contact
            </label>
            <input
              type="text"
              value={prefs.contactPhone}
              onChange={(e) => setPrefs({ ...prefs, contactPhone: e.target.value })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Default GST Rate (%)
            </label>
            <select
              value={prefs.gstRate}
              onChange={(e) => setPrefs({ ...prefs, gstRate: Number(e.target.value) })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A]"
            >
              <option value={18}>18% (9% CGST + 9% SGST)</option>
              <option value={12}>12% (6% CGST + 6% SGST)</option>
              <option value={5}>5% (2.5% CGST + 2.5% SGST)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#DCEBF2] pb-3">
          <Sliders className="h-5 w-5 text-[#167C8B]" />
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
            Scheduling & Commission Rules
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Slot Cleanup Buffer (Minutes)
            </label>
            <select
              value={prefs.bufferMins}
              onChange={(e) => setPrefs({ ...prefs, bufferMins: Number(e.target.value) })}
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A]"
            >
              <option value={0}>0 mins (Back-to-back)</option>
              <option value={15}>15 mins</option>
              <option value={30}>30 mins</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F172A] mb-1">
              Default Stylist Commission (%)
            </label>
            <input
              type="number"
              min={0}
              max={80}
              value={prefs.defaultCommission}
              onChange={(e) =>
                setPrefs({ ...prefs, defaultCommission: Number(e.target.value) || 0 })
              }
              className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2 text-[#0F172A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
          <label className="flex items-center justify-between rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2.5 cursor-pointer">
            <span className="font-semibold text-[#0F172A]">
              Auto-confirm online bookings
            </span>
            <input
              type="checkbox"
              checked={prefs.autoConfirmOnline}
              onChange={(e) =>
                setPrefs({ ...prefs, autoConfirmOnline: e.target.checked })
              }
              className="h-4 w-4 accent-[#167C8B]"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] px-3.5 py-2.5 cursor-pointer">
            <span className="font-semibold text-[#0F172A]">
              Send WhatsApp/SMS reminders
            </span>
            <input
              type="checkbox"
              checked={prefs.smsReminders}
              onChange={(e) => setPrefs({ ...prefs, smsReminders: e.target.checked })}
              className="h-4 w-4 accent-[#167C8B]"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEBF2] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEBF2] bg-[#F3F9FB] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON Backup</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEBF2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo Data</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                <span>Click Again to Confirm Reset</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-black cursor-pointer"
          >
            {saved && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            <span>{saved ? 'Preferences Saved!' : 'Save Preferences'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}