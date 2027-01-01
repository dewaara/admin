import React from 'react';
import {
  LayoutGrid,
  Calendar,
  Users,
  Scissors,
  UserCheck,
  Star,
  Wallet,
  Tag,
  Settings,
  LogOut,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'services', label: 'Services', icon: Scissors },
  { id: 'staff', label: 'Staff', icon: UserCheck },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'earnings', label: 'Earnings', icon: Wallet },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  onLogout,
  mobileOpen,
  onCloseMobile,
  user,
}) {
  const sidebarContent = (
    <aside className="flex h-screen sticky top-0 w-60 xl:w-64 flex-col justify-between bg-[#167C8B] text-white select-none overflow-y-auto">
      <div>
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F172A] text-white shadow-sm">
              <Scissors className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-white">SalonApp</span>
              <span className="rounded-full bg-[#DCEBF2] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                Partner
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-1 space-y-1 px-2.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/20 text-white font-semibold border border-white/15'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-[#0F172A] fill-white' : 'text-white/85'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/15 p-3">
        <div className="flex items-center justify-between rounded-xl bg-black/15 px-3 py-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCEBF2] text-xs font-bold text-[#0F172A]">
              NS
            </div>
            <div className="truncate">
              <p className="truncate text-xs font-semibold text-white">
                {user?.salonName || 'Naturals Salon'}
              </p>
              <p className="truncate text-[11px] text-[#DCEBF2]">Salon Owner</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            className="rounded-lg p-1.5 text-white/85 hover:bg-[#0F172A] hover:text-white transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:w-60 xl:w-64 lg:shrink-0">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}