'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { getServiceIcon } from '@/components/shared/icons/ServiceIcon';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/constants/site';
import { PUBLISHED_SERVICES as SERVICES } from '@/data/services';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const closeDropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const showServicesDropdown = () => {
    if (closeDropdownTimer.current) {
      clearTimeout(closeDropdownTimer.current);
      closeDropdownTimer.current = null;
    }
    setDropdown(true);
  };

  const hideServicesDropdown = () => {
    closeDropdownTimer.current = setTimeout(() => {
      setDropdown(false);
      closeDropdownTimer.current = null;
    }, 220);
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setOpen(false);
      setDropdown(false);
    });
    if (closeDropdownTimer.current) {
      clearTimeout(closeDropdownTimer.current);
      closeDropdownTimer.current = null;
    }
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-[height,background-color,border-color] duration-300',
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 h-16' : 'bg-transparent h-[76px]',
      )}
    >
      <div className="container-max h-full flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Hungers Marketing home">
          <Image
            src="/brand/hungers-marketing-dark.svg"
            alt="Hungers Marketing"
            width={438}
            height={125}
            priority
            unoptimized
            className="h-11 w-auto object-contain"
            style={{ width: 'auto' }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
            const isServices = link.label === 'Services';
            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => isServices && showServicesDropdown()}
                onMouseLeave={() => isServices && hideServicesDropdown()}
                onFocus={() => isServices && showServicesDropdown()}
              >
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noopener" className="nav-link flex items-center gap-1">
                    {link.label}
                    <ArrowUpRight size={13} className="opacity-60" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={link.href} className={cn('nav-link flex items-center gap-1', isActive && 'active')} aria-current={isActive ? 'page' : undefined}>
                    {link.label}
                    {isServices && <ChevronDown size={14} className="opacity-60" aria-hidden="true" />}
                  </Link>
                )}
                {isServices && dropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[390px] bg-[#121212] border border-white/10 rounded-2xl p-2 nav-dropdown">
                    <span className="absolute -top-3 left-0 right-0 h-3" aria-hidden="true" />
                    {SERVICES.map((service) => {
                      const Icon = getServiceIcon(service.icon);
                      return (
                        <Link key={service.slug} href={`/services/${service.slug}`} className="dropdown-item">
                          <span className="dropdown-icon" aria-hidden="true">
                            <Icon size={18} strokeWidth={2.25} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-white text-sm font-semibold leading-snug">{service.title}</span>
                            <span className="block text-white/60 text-xs leading-snug line-clamp-2">{service.tagline}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/book-a-call" className="btn btn-ghost btn-sm">Book a Call</Link>
          <Link href="/get-a-quote" className="btn btn-primary btn-sm">Get a Quote</Link>
        </div>

        <button onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'} className="lg:hidden p-2 text-white">
          {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <div className="container-max py-6 flex flex-col gap-2">
            {NAV_LINKS.map((link) =>
              link.external ? (
                <a key={link.href} href={link.href} target="_blank" rel="noopener" className="py-2 text-white/90 text-base">{link.label} ↗</a>
              ) : (
                <Link key={link.href} href={link.href} className="py-2 text-white/90 text-base">{link.label}</Link>
              ),
            )}
            <div className="text-[11px] uppercase tracking-widest text-white/60 mt-3 mb-1">Services</div>
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="py-1.5 text-white/80 text-sm">{service.title}</Link>
            ))}
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href="/book-a-call" className="btn btn-ghost btn-sm">Book a Call</Link>
              <Link href="/get-a-quote" className="btn btn-primary btn-sm">Get a Quote</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
