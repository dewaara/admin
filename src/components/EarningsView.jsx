import React, { useState, useMemo } from 'react';
import {
  Receipt,
  Printer,
  X,
  Wallet,
  CheckCircle2,
  Tag,
  Ticket,
  Copy,
  Check,
  Search,
  Download,
} from 'lucide-react';
import { INITIAL_PAYOUTS } from '../data/mockData';

const REVENUE_BREAKDOWN = [
  { label: 'Hair Cut & Styling', amount: 68400, pct: 37 },
  { label: 'Hair Spa & Treatment', amount: 42100, pct: 23 },
  { label: 'Hair Coloring', amount: 38600, pct: 21 },
  { label: 'Nail & Bridal Packages', amount: 24200, pct: 13 },
  { label: 'Beard & Grooming', amount: 11200, pct: 6 },
];

export default function EarningsView({ appointments, stylists, offers = [] }) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [copiedCode, setCopiedCode] = useState('');
  const [payoutFilter, setPayoutFilter] = useState('All');
  const [payoutQuery, setPayoutQuery] = useState('');

  const completedList = appointments.filter((a) => a.status === 'Completed');
  const completedSum = completedList.reduce((sum, a) => sum + a.price, 0);
  const monthlyRevenue = 184500 + completedSum;
  const payoutSettled = 142200;
  const activePromosCount = offers.filter((o) => o.active).length || 2;

  const filteredPayouts = useMemo(() => {
    const q = payoutQuery.trim().toLowerCase();
    return INITIAL_PAYOUTS.filter((p) => {
      if (payoutFilter !== 'All' && p.status !== payoutFilter) return false;
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.period.toLowerCase().includes(q) ||
        p.bank.toLowerCase().includes(q)
      );
    });
  }, [payoutFilter, payoutQuery]);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1800);
  };

  const handleExportEarnings = () => {
    const csv = [
      ['Payout ID', 'Period', 'Bank Account', 'Amount (INR)', 'Status'].join(','),
      ...filteredPayouts.map((p) =>
        [p.id, `"${p.period}"`, `"${p.bank}"`, p.amount, p.status].join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SalonApp_Earnings_Payouts.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
            Earnings & Offers Analytics
          </h2>
          <p className="text-xs text-slate-500">
            Track revenue, payouts, active promotions and festive coupons
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-[#DCEBF2] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A]">
            01 May - 31 May 2024
          </span>
          <button
            type="button"
            onClick={handleExportEarnings}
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
              <p className="text-xs font-medium text-slate-500">Monthly Revenue</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                ₹{monthlyRevenue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <Wallet className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-emerald-700">+16.4%</span>{' '}
            <span className="text-slate-400">vs last month</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Payout Settled</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                ₹{payoutSettled.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <CheckCircle2 className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-400">Next payout: 01 June</p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Active Promos</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                {activePromosCount} Active
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <Tag className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-[#167C8B] font-semibold">
            ₹32,400 discount claimed
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Offer Redemption Rate</p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F172A]">28.5%</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEBF2]">
              <Ticket className="h-4 w-4 text-[#167C8B]" />
            </div>
          </div>
          <p className="mt-2.5 text-xs">
            <span className="font-semibold text-emerald-700">+4.2%</span>{' '}
            <span className="text-slate-400">engagement</span>
          </p>
        </div>
      </div>

      {/* Promo Coupons + Service Revenue Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <h3 className="text-base font-bold text-[#0F172A] mb-4">
            Active Promo & Coupon Codes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl border-2 border-[#167C8B] bg-[#F3F9FB]/60 p-4 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-lg bg-[#0F172A] px-3 py-1 font-mono text-xs font-bold text-white">
                  FESTIVE30
                </span>
                <p className="mt-2.5 text-sm font-bold text-[#0F172A]">
                  30% OFF on Festive Packages
                </p>
                <p className="text-xs text-slate-500 mt-1">Redeemed: 142 times</p>
                <p className="text-xs text-slate-400">Expires: 31 May 2024</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  Active
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('FESTIVE30')}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DCEBF2] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                >
                  {copiedCode === 'FESTIVE30' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#9BB8C4] bg-white p-4 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-lg bg-[#DCEBF2] px-3 py-1 font-mono text-xs font-bold text-[#0F172A]">
                  FIRST20
                </span>
                <p className="mt-2.5 text-sm font-bold text-[#0F172A]">
                  20% OFF on First Visit
                </p>
                <p className="text-xs text-slate-500 mt-1">Redeemed: 88 times</p>
                <p className="text-xs text-slate-400">Always Active</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  Active
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('FIRST20')}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DCEBF2] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
                >
                  {copiedCode === 'FIRST20' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs">
          <h3 className="text-base font-bold text-[#0F172A] mb-4">
            Service Revenue Breakdown
          </h3>
          <div className="space-y-3.5">
            {REVENUE_BREAKDOWN.map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A]">{row.label}</span>
                  <span className="font-bold text-[#0F172A]">
                    ₹{row.amount.toLocaleString('en-IN')}{' '}
                    <span className="ml-1 text-slate-400">{row.pct}%</span>
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#DCEBF2] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#167C8B]"
                    style={{ width: `${row.pct * 2.4}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Payouts & Earnings History */}
      <div className="rounded-2xl border border-[#DCEBF2] bg-white p-5 shadow-xs overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-base font-bold text-[#0F172A]">
            Recent Payouts & Earnings History
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#DCEBF2] bg-[#F3F9FB] p-0.5 text-xs">
              {['All', 'Completed', 'Processing'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setPayoutFilter(st)}
                  className={`rounded-lg px-3 py-1 font-semibold cursor-pointer ${
                    payoutFilter === st
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="relative w-44">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={payoutQuery}
                onChange={(e) => setPayoutQuery(e.target.value)}
                placeholder="Search"
                className="w-full rounded-xl border border-[#DCEBF2] bg-[#F7FBFD] py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#167C8B]"
              />
            </div>
          </div>
        </div>

        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#DCEBF2] text-xs font-semibold text-slate-500">
              <th className="py-2.5 px-3">Payout ID</th>
              <th className="py-2.5 px-3">Period</th>
              <th className="py-2.5 px-3">Bank Account</th>
              <th className="py-2.5 px-3">Amount</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF6F9] text-xs sm:text-sm">
            {filteredPayouts.map((pay, idx) => {
              const sampleApt = completedList[idx % Math.max(1, completedList.length)];
              return (
                <tr key={pay.id} className="hover:bg-[#F8FCFD]">
                  <td className="py-3 px-3 font-mono text-xs font-bold text-[#0F172A]">
                    {pay.id}
                  </td>
                  <td className="py-3 px-3 text-slate-600">{pay.period}</td>
                  <td className="py-3 px-3 text-slate-600">{pay.bank}</td>
                  <td className="py-3 px-3 font-bold text-[#0F172A]">
                    ₹{pay.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        pay.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const base = sampleApt?.price || Math.round(pay.amount / 1.18);
                        const gst = Math.round(base * 0.18);
                        setSelectedInvoice({
                          invoiceNo: pay.id,
                          customer: sampleApt?.customer || 'Naturals Settlement',
                          service: sampleApt?.service || `Period ${pay.period}`,
                          stylistName:
                            stylists.find((s) => s.id === sampleApt?.stylistId)?.name ||
                            'Riya Sharma',
                          price: base,
                          gst,
                          total: base + gst,
                        });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#167C8B] hover:underline cursor-pointer"
                    >
                      <Receipt className="h-3.5 w-3.5" />
                      <span>View Invoice</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* GST Receipt Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-4">
          <div className="print-receipt w-full max-w-sm rounded-2xl border border-[#DCEBF2] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-3">
              <div>
                <h4 className="text-base font-bold text-[#0F172A]">Naturals Salon</h4>
                <p className="text-[11px] text-slate-500">GSTIN: 29AABCN1234F1Z5</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="rounded-lg p-1 text-[#0F172A] hover:bg-[#DCEBF2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-4 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Invoice No:</span>
                <strong className="text-[#0F172A]">{selectedInvoice.invoiceNo}</strong>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <strong className="text-[#0F172A]">{selectedInvoice.customer}</strong>
              </div>
              <div className="flex justify-between">
                <span>Stylist:</span>
                <span>{selectedInvoice.stylistName}</span>
              </div>
              <div className="border-t border-dashed border-slate-300 my-2 pt-2 flex justify-between">
                <span>{selectedInvoice.service}</span>
                <span>₹{selectedInvoice.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>CGST (9%) + SGST (9%)</span>
                <span>₹{selectedInvoice.gst.toLocaleString('en-IN')}</span>
              </div>
              <div className="border-t border-slate-300 pt-2 flex justify-between text-sm font-bold text-[#0F172A]">
                <span>Grand Total</span>
                <span>₹{selectedInvoice.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] py-2.5 text-xs font-semibold text-white hover:bg-black cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF Receipt</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}