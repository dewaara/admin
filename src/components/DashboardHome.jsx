import React, { useState } from 'react';
import { Calendar, Clock, Wallet, UserPlus, Plus } from 'lucide-react';
import {
  BRANCH_DASHBOARD_STATS,
  OVERVIEW_SERIES,
  TOP_SERVICES,
} from '../data/mockData';

export default function DashboardHome({
  selectedBranch,
  appointments,
  onToggleStatus,
  onOpenBookingModal,
}) {
  const [timeframe, setTimeframe] = useState('Week');
  const [hoveredIdx, setHoveredIdx] = useState(2);

  const stats =
    BRANCH_DASHBOARD_STATS[selectedBranch] || BRANCH_DASHBOARD_STATS.koramangala;
  const chartData = OVERVIEW_SERIES[timeframe];

  const kpiCards = [
    {
      title: 'Total Appointments',
      value: stats.appointments.value,
      delta: stats.appointments.delta,
      sub: stats.appointments.sub,
      icon: Calendar,
    },
    {
      title: "Today's Bookings",
      value: stats.today.value,
      delta: stats.today.delta,
      sub: stats.today.sub,
      icon: Clock,
    },
    {
      title: 'Total Revenue',
      value: stats.revenue.value,
      delta: stats.revenue.delta,
      sub: stats.revenue.sub,
      icon: Wallet,
    },
    {
      title: 'New Customers',
      value: stats.customers.value,
      delta: stats.customers.delta,
      sub: stats.customers.sub,
      icon: UserPlus,
    },
  ];

  const width = 560;
  const height = 190;
  const padX = 32;
  const padTop = 24;
  const padBottom = 26;
  const maxVal = 30;

  const points = chartData.map((d, i) => {
    const x =
      chartData.length === 1
        ? width / 2
        : padX + (i * (width - padX * 2)) / (chartData.length - 1);
    const y =
      height - padBottom - (d.bookings / maxVal) * (height - padTop - padBottom);
    return { ...d, x, y };
  });

  const buildSmoothPath = (pts) => {
    if (pts.length === 0) return '';
    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const midX = (curr.x + next.x) / 2;
      path += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
    }
    return path;
  };

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${height - padBottom} L ${
          points[0].x
        } ${height - padBottom} Z`
      : '';

  const activePoint = points[Math.min(hoveredIdx, points.length - 1)] || points[0];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  const statusBadge = (status) => {
    if (status === 'Confirmed')
      return 'bg-[#DCEBF2] text-[#0E5A67] border border-[#167C8B]/30';
    if (status === 'Pending')
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    return 'bg-teal-50 text-teal-800 border border-teal-200';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-slate-500">
                    {card.title}
                  </p>
                  <p className="mt-2 text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
                    {card.value}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEBF2] text-[#0F172A]">
                  <Icon className="h-5 w-5 text-[#0F172A]" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                  {card.delta}
                </span>
                <span className="text-slate-400">{card.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#DCEBF2] bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              Bookings Overview
            </h2>
            <div className="flex items-center rounded-xl border border-[#DCEBF2] bg-[#F3F9FB] p-1 text-xs font-semibold">
              {['Week', 'Month', 'Year'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => {
                    setTimeframe(tf);
                    setHoveredIdx(0);
                  }}
                  className={`rounded-lg px-3 py-1 transition cursor-pointer ${
                    timeframe === tf
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[440px] h-52 overflow-visible"
            >
              <defs>
                <linearGradient id="tealAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E90A0" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#DCEBF2" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0, 7, 16, 24, 30].map((val) => {
                const y =
                  height -
                  padBottom -
                  (val / maxVal) * (height - padTop - padBottom);
                return (
                  <g key={val}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={width - padX}
                      y2={y}
                      stroke="#E2EFF4"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={8}
                      y={y + 4}
                      fontSize="10"
                      fill="#64748B"
                      fontWeight="500"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              <path d={areaPath} fill="url(#tealAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="#167C8B"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {activePoint && (
                <line
                  x1={activePoint.x}
                  y1={activePoint.y}
                  x2={activePoint.x}
                  y2={height - padBottom}
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                />
              )}

              {points.map((pt, idx) => {
                const isSelected = idx === hoveredIdx;
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                    className="cursor-pointer"
                  >
                    <text
                      x={pt.x}
                      y={height - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fill={isSelected ? '#0F172A' : '#64748B'}
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {pt.label}
                    </text>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.5 : 3.5}
                      fill={isSelected ? '#0F172A' : '#167C8B'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {activePoint && (
                <g
                  transform={`translate(${Math.min(
                    Math.max(activePoint.x - 52, 24),
                    width - 130
                  )}, ${Math.max(activePoint.y - 46, 2)})`}
                >
                  <rect
                    width="106"
                    height="36"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#DCEBF2"
                    strokeWidth="1.5"
                  />
                  <text x="10" y="14" fontSize="9.5" fill="#64748B">
                    {activePoint.dateLabel}
                  </text>
                  <circle cx="14" cy="26" r="3" fill="#167C8B" />
                  <text
                    x="22"
                    y="29"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#0F172A"
                  >
                    {activePoint.bookings} Bookings
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#DCEBF2] bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
            Appointment Status
          </h2>

          <div className="my-4 flex flex-col sm:flex-row items-center justify-around gap-6">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-40 w-40 -rotate-90" viewBox="0 0 140 140">
                {stats.statusBreakdown.map((seg) => {
                  const dash = (seg.pct / 100) * circumference;
                  const gap = circumference - dash;
                  const offset = -(cumulativePct / 100) * circumference;
                  cumulativePct += seg.pct;
                  return (
                    <circle
                      key={seg.label}
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="transparent"
                      stroke={seg.color}
                      strokeWidth="16"
                      strokeDasharray={`${dash - 3} ${gap + 3}`}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-[#0F172A]">
                  {stats.statusTotal}
                </span>
                <span className="text-xs font-medium text-slate-400">Total</span>
              </div>
            </div>

            <div className="space-y-3 w-full sm:w-auto">
              {stats.statusBreakdown.map((seg) => (
                <div
                  key={seg.label}
                  className="flex items-center justify-between sm:justify-start gap-4 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="font-medium text-slate-600">{seg.label}</span>
                  </div>
                  <span className="font-bold text-[#0F172A]">{seg.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F3F9FB] px-3.5 py-2 text-xs text-[#0E5A67] font-medium">
            Tip: Click any status badge in Recent Bookings below to cycle status.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#DCEBF2] bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              Recent Bookings
            </h2>
            <button
              type="button"
              onClick={onOpenBookingModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-black transition cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 text-white" />
              <span>New Booking</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="rounded-lg bg-[#F3F9FB] text-xs font-semibold text-slate-500">
                  <th className="py-2.5 px-3 rounded-l-lg">Customer</th>
                  <th className="py-2.5 px-3">Service</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3 rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF4F8] text-xs sm:text-sm">
                {appointments.slice(0, 5).map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FCFD] transition">
                    <td className="py-3 px-3 font-semibold text-[#0F172A]">
                      {item.customer}
                    </td>
                    <td className="py-3 px-3 text-slate-600">{item.service}</td>
                    <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(item.id)}
                        title="Click to toggle status"
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition ${statusBadge(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#DCEBF2] bg-white p-5 sm:p-6 shadow-xs">
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A] mb-5">
            Top Services
          </h2>
          <div className="space-y-5">
            {TOP_SERVICES.map((srv) => (
              <div key={srv.name}>
                <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                  <span className="font-semibold text-[#0F172A]">{srv.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-[#167C8B]">
                      {srv.pct}%
                    </span>
                    <span className="font-bold text-[#0F172A] w-6 text-right">
                      {srv.count}
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#DCEBF2] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#167C8B] transition-all duration-500"
                    style={{ width: `${srv.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}