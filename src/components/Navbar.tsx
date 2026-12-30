import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_LOGO_URL } from '../data/agencyContent';

interface NavbarProps {
  onNavigateContact: () => void;
}

export function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleContactClick = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2DFD7] bg-[#F7F5F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[74px] lg:px-8">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 focus-visible:rounded-md"
          aria-label="Anvid AI Agency Home"
        >
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Anvid AI Agency official logo"
            className="h-11 w-11 shrink-0 object-contain mix-blend-multiply"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-[0.06em] text-[#111318]">
              ANVID
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.22em] text-[#4A4E5A] uppercase">
              AI Agency
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#4A4E5A] transition-colors duration-150 hover:text-[#111318]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <button
            type="button"
            onClick={handleContactClick}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E05A2B] px-5 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#C44A20]"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#111318] transition-colors duration-150 hover:border-[#111318] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E2DFD7] bg-[#F7F5F0] px-4 pt-3 pb-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#111318] transition-colors duration-150 hover:bg-[#EFECE4]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#E2DFD7] pt-4">
            <button
              type="button"
              onClick={handleContactClick}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E05A2B] px-5 py-3 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#C44A20]"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
