'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// ─── Icons ───────────────────────────────────────────────────────────────────

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h16" />
    <path d="M4 12h16" />
    <path d="M4 19h16" />
  </svg>
)

const ChevronDownIcon = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-chevron-down ${className}`} aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const GitHubIcon = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className={className}>
    <title>GitHub</title>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

const StarIcon = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className={className} role="img" aria-label="Star">
    <title>Star</title>
    <path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" />
  </svg>
)

const GlobeIcon = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className={className} role="img" aria-label="Language">
    <title>Language</title>
    <path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z" />
  </svg>
)

const ChevronDownSmallIcon = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256" className={className} role="img" aria-label="Chevron down">
    <title>Chevron down</title>
    <path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" />
  </svg>
)

// ─── Dropdown Data ───────────────────────────────────────────────────────────

type DropdownItem = {
  label: string
  href: string
  external?: boolean
  badge?: string
}

type DropdownSection = {
  title: string
  items: DropdownItem[]
}

const productSections: DropdownSection[] = [
  {
    title: 'Capabilities',
    items: [
      { label: 'Predictive Analytics', href: '#features' },
      { label: 'Financial Intelligence', href: '#features' },
      { label: 'Spoilage Prediction', href: '#features' },
      { label: 'Smart Inventory', href: '#features' },
      { label: 'Procurement', href: '#features' },
    ],
  },
  {
    title: 'Industries',
    items: [
      { label: 'Manufacturing', href: '#use-cases' },
      { label: 'Chemical & Pharma', href: '#use-cases' },
      { label: 'Food & Beverage', href: '#use-cases' },
      { label: 'Supply Chain', href: '#use-cases' },
      { label: 'Financial Services', href: '#use-cases' },
    ],
  },
]

const resourcesSections: DropdownSection[] = [
  {
    title: 'Resources',
    items: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact Support', href: '#contact' },
    ],
  },
]

// ─── Dropdown Panel ──────────────────────────────────────────────────────────

function DropdownPanel({ sections }: { sections: DropdownSection[] }) {
  return (
    <div className="absolute top-full left-0 mt-2 w-[480px] rounded-2xl bg-white shadow-xl border border-black/5 p-4 grid grid-cols-2 gap-x-4 gap-y-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
      {sections.map((section) => (
        <div key={section.title} className="space-y-1.5">
          <h3 className="font-medium text-neutral-900 text-xs uppercase tracking-wider px-2 pt-1">
            {section.title}
          </h3>
          <ul className="space-y-0.5">
            {section.items.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-neutral-600 hover:text-black hover:bg-black/5 rounded-lg text-sm transition-colors px-2 py-1.5"
                  >
                    {item.label}
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-md leading-none border border-black/20 text-black/50">
                        {item.badge}
                      </span>
                    )}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 text-neutral-600 hover:text-black hover:bg-black/5 rounded-lg text-sm transition-colors px-2 py-1.5"
                  >
                    {item.label}
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-md leading-none border border-black/20 text-black/50">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const textColor = scrolled ? 'text-black' : 'text-white'
  const ctaClass = scrolled
    ? 'px-4 py-1.5 text-[15px] rounded-lg transition-colors font-semibold text-white bg-blackout hover:bg-blackout/90'
    : 'px-4 py-1.5 text-[15px] rounded-lg transition-colors font-semibold text-blackout bg-white hover:bg-white/90'

  return (
    <>
      {/* Navbar */}
      <div
        className={`w-full fixed inset-x-0 z-[200] transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
        style={{
          top: 0,
          boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)' : 'none',
          transition: 'top 0.3s, background-color 0.3s, backdrop-filter 0.5s, box-shadow 0.5s',
          maskImage: scrolled ? 'linear-gradient(to bottom, black 60%, transparent 100%)' : 'none',
          WebkitMaskImage: scrolled ? 'linear-gradient(to bottom, black 60%, transparent 100%)' : 'none',
        }}
      >

        {/* Mobile Navbar */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <Link href="/" className="flex items-center">
              <Image
                alt="EpiQ AI logo"
                src="/epiq_logo.svg"
                width={110}
                height={38}
                className={`h-8 w-auto transition-all duration-500 ${scrolled ? '' : 'brightness-0 invert'}`}
                unoptimized
              />
            </Link>
            <button type="button" className={textColor} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <MenuIcon />
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="bg-white/95 backdrop-blur-xl border-black/5 border-t px-5 py-4 space-y-3">
              <a href="#features" className={`block text-[15px] font-semibold ${textColor}`} onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#use-cases" className={`block text-[15px] font-semibold ${textColor}`} onClick={() => setMobileMenuOpen(false)}>
                Use Cases
              </a>
              <a href="#pricing" className={`block text-[15px] font-semibold ${textColor}`} onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#about" className={`block text-[15px] font-semibold ${textColor}`} onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <div className="pt-2 border-t border-black/5 space-y-2">
                <a href="#contact" className={`block text-[15px] font-semibold ${textColor}`} onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </a>
                <a
                  href="#contact"
                  className={`block text-center px-4 py-1.5 text-[15px] rounded-lg font-semibold ${ctaClass}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request Demo
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Navbar */}
        <div className={`hidden md:flex items-center justify-between px-8 lg:px-12 py-3 font-medium ${textColor}`}>
          {/* Left: Logo + Nav */}
          <div className="flex items-center gap-10">
            <Link className="flex-shrink-0 flex items-center" href="/">
              <Image
                alt="EpiQ AI logo"
                src="/epiq_logo.svg"
                width={110}
                height={38}
                className={`h-8 w-auto transition-all duration-500 ${scrolled ? '' : 'brightness-0 invert'}`}
                unoptimized
              />
            </Link>
            <nav className="relative flex items-center gap-7 text-[15px] font-semibold">
              {/* Platform Dropdown (CSS group-hover) */}
              <div className="relative group">
                <button type="button" className={`flex items-center gap-1.5 transition-colors ${textColor} hover:opacity-80`}>
                  Platform
                  <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                </button>
                <DropdownPanel sections={productSections} />
              </div>

              {/* Resources Dropdown (CSS group-hover) */}
              <div className="relative group">
                <button type="button" className={`flex items-center gap-1.5 transition-colors ${textColor} hover:opacity-80`}>
                  Resources
                  <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                </button>
                <DropdownPanel sections={resourcesSections} />
              </div>

              {/* Direct Links */}
              <a className={`transition-colors ${textColor} hover:opacity-80`} href="#features">
                Features
              </a>
              <a className={`transition-colors ${textColor} hover:opacity-80`} href="#use-cases">
                Use Cases
              </a>
              <a className={`transition-colors ${textColor} hover:opacity-80`} href="#pricing">
                Pricing
              </a>
            </nav>
          </div>

          {/* Right: Contact + Request Demo */}
          <div className="flex items-center gap-5">
            {/* Language Selector */}
            <div className={`transition-colors ${textColor}`}>
              <div className="relative">
                <button type="button" className="flex items-center gap-1 transition-colors">
                  <GlobeIcon />
                  <ChevronDownSmallIcon className="transition-transform duration-200" />
                </button>
              </div>
            </div>

            {/* Contact */}
            <a
              className={`text-[15px] font-semibold transition-colors ${textColor} hover:opacity-80`}
              href="#contact"
            >
              Contact
            </a>

            {/* Request Demo */}
            <a
              className={ctaClass}
              href="#contact"
            >
              Request Demo
            </a>
          </div>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div style={{ height: '52px', transition: 'height 0.3s ease' }} />
    </>
  )
}
