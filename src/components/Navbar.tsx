import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_LOGO_URL } from '../data/agencyContent';

interface NavbarProps {
  onNavigateContact: () => void;
}

export function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactClick = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 backdrop-blur-xl ${
        scrolledPastHero
          ? 'border-[#E5E2DA] bg-[#FFFFFF]/90 text-[#0B0D12]'
          : 'border-white/10 bg-[#0B0D12]/80 text-[#FFFFFF]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark + Official Mark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:rounded-md"
          aria-label="Anvid AI Agency Home"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-1 transition-colors duration-300 ${
              scrolledPastHero ? 'bg-[#F7F5F0]' : 'bg-[#F7F5F0]'
            }`}
          >
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Anvid AI Agency"
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </span>
          <span
            className={`font-display text-base font-extrabold tracking-[0.02em] whitespace-nowrap transition-colors duration-300 ${
              scrolledPastHero ? 'text-[#0B0D12]' : 'text-[#FFFFFF]'
            }`}
          >
            Anvid AI Agency
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 ${
                scrolledPastHero
                  ? 'text-[#4A4E5A] hover:text-[#0B0D12]'
                  : 'text-[#B9BDC9] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#E05A2B] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden shrink-0 items-center lg:flex">
          <button
            type="button"
            onClick={handleContactClick}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E05A2B] px-4 py-2 font-display text-xs font-bold tracking-[0.03em] text-[#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C44A20]"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 lg:hidden ${
            scrolledPastHero
              ? 'border-[#E5E2DA] bg-[#FFFFFF] text-[#0B0D12]'
              : 'border-white/15 bg-white/5 text-[#FFFFFF]'
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className={`border-t px-4 pt-3 pb-5 lg:hidden ${
            scrolledPastHero
              ? 'border-[#E5E2DA] bg-[#FFFFFF] text-[#0B0D12]'
              : 'border-white/10 bg-[#0F121A] text-[#FFFFFF]'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  scrolledPastHero
                    ? 'text-[#0B0D12] hover:bg-[#F7F5F0]'
                    : 'text-[#E7E9F0] hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div
            className={`mt-4 border-t pt-4 ${
              scrolledPastHero ? 'border-[#E5E2DA]' : 'border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={handleContactClick}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E05A2B] px-5 py-3 font-display text-xs font-bold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#C44A20]"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
