'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { Menu, X, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const isAr = locale === 'ar'

  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Scroll detection for navbar shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      document.body.classList.add('menu-open')
    } else {
      document.body.style.overflow = ''
      document.body.classList.remove('menu-open')
    }
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  const switchLocale = (next: 'ar' | 'en') => {
    if (next === locale) return
    router.replace(pathname, { locale: next })
    setMenuOpen(false)
  }

  const navLinks = [
    { href: '#who-we-are', label: t('whoWeAre') },
    { href: '#ecosystem-journey', label: t('ecosystem') },
    { href: '#smart-glove', label: t('smartGlove') },
    { href: '#trust', label: t('trust') },
  ]

  return (
    <>
      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <nav
        className={cn(
          'sticky top-0 z-[100] border-b border-(--border) bg-white/95 backdrop-blur-md transition-shadow duration-300',
          scrolled ? 'shadow-[0_2px_20px_rgba(0,0,0,0.08)]' : 'shadow-none'
        )}
      >
        <div className="mx-auto flex h-17 max-w-[1300px] items-center justify-between gap-4 px-6">
          {/* Logo */}
          <Image
            src="/images/logo.png"
            alt="مدنوڤا"
            width={150}
            height={48}
            priority
            className="h-17.5 w-auto object-contain"
          />

          {/* Desktop nav links — hidden on mobile */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-(--ink-2) no-underline transition-colors hover:text-(--teal-deep)"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side: language + CTA + burger */}
          <div className="flex items-center gap-3">
            {/* Desktop language switcher */}
            <button
              onClick={() => switchLocale(isAr ? 'en' : 'ar')}
              className="hidden items-center gap-1.5 rounded-full border border-(--border) bg-transparent px-4 py-2 text-[13px] font-semibold text-(--ink-2) transition-colors hover:border-(--teal) hover:text-(--teal-deep) lg:flex"
              aria-label={isAr ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'}
            >
              <Globe size={14} />
              {isAr ? 'English' : 'العربية'}
            </button>

            {/* Desktop CTA */}
            <a
              href="https://mednovacare.com/ar/specialists"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-animate-nav hidden items-center rounded-[7px] bg-(--teal-deep) px-5.5 py-2.5 text-sm font-semibold text-white no-underline lg:inline-flex"
            >
              {t('bookCta')}
            </a>

            {/* Burger button — visible on mobile only */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-transparent text-(--ink) lg:hidden"
              aria-label={isAr ? 'فتح القائمة' : 'Open menu'}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── OVERLAY ────────────────────────────────────────── */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[200] animate-[fadeIn_0.2s_ease] bg-black/50 backdrop-blur-sm"
        />
      )}

      {/* ── SIDEBAR DRAWER ─────────────────────────────────── */}
      <div
        className={cn(
          'fixed top-0 z-[300] flex h-dvh w-75 flex-col overflow-y-auto bg-white transition-[left,right] duration-[350ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
          isAr
            ? menuOpen
              ? 'right-0 left-auto'
              : 'right-[-320px] left-auto'
            : menuOpen
              ? 'left-0 right-auto'
              : 'left-[-320px] right-auto',
          menuOpen
            ? isAr
              ? 'shadow-[-8px_0_40px_rgba(0,0,0,0.15)]'
              : 'shadow-[8px_0_40px_rgba(0,0,0,0.15)]'
            : 'shadow-none'
        )}
        aria-hidden={!menuOpen}
      >
        {/* Sidebar Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-(--border) px-5 pt-5 pb-4">
          <Image
            src="/images/logo.png"
            alt="مدنوڤا"
            width={100}
            height={32}
            className="h-15 w-auto object-contain"
          />
          <button
            onClick={() => setMenuOpen(false)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-transparent text-(--gray)"
            aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav Links */}
        <div className="shrink-0 py-4">
          <p className="px-5 pb-2.5 text-[11px] font-bold tracking-[.1em] text-(--gray) uppercase">
            {isAr ? 'الصفحات' : 'Pages'}
          </p>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 border-b border-(--border) px-5 py-3.5 text-base font-medium text-(--ink) no-underline transition-colors hover:bg-[rgba(50,168,141,0.05)] hover:text-(--teal-deep)"
            >
              {/* Teal dot */}
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--teal)" />
              {link.label}
            </a>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="shrink-0 border-t border-(--border) px-5 py-4">
          <p className="mb-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[.1em] text-(--gray) uppercase">
            <Globe size={13} />
            {isAr ? 'اللغة' : 'Language'}
          </p>

          <div className="flex gap-2">
            {/* Arabic option */}
            <button
              onClick={() => switchLocale('ar')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-all',
                locale === 'ar'
                  ? 'cursor-default border-2 border-(--teal) bg-[rgba(50,168,141,0.08)] text-(--teal-deep)'
                  : 'cursor-pointer border border-(--border) bg-transparent text-(--ink-2)'
              )}
            >
              🇴🇲 العربية
            </button>

            {/* English option */}
            <button
              onClick={() => switchLocale('en')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-all',
                locale === 'en'
                  ? 'cursor-default border-2 border-(--teal) bg-[rgba(50,168,141,0.08)] text-(--teal-deep)'
                  : 'cursor-pointer border border-(--border) bg-transparent text-(--ink-2)'
              )}
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-auto shrink-0 border-t border-(--border) px-5 py-4">
          <a
            href="https://mednovacare.com/ar/specialists"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-[10px] bg-[linear-gradient(135deg,var(--teal-deep),var(--teal))] py-3.5 text-[15px] font-bold text-white no-underline shadow-[0_6px_24px_rgba(50,168,141,0.3)] transition-[opacity,transform] duration-200 hover:-translate-y-px hover:opacity-90"
          >
            {t('bookCta')} ←
          </a>

          {/* Contact hint */}
          <p className="mt-2.5 text-center text-xs text-(--gray)">
            {isAr ? 'أو تواصل معنا:' : 'Or contact us:'}
            {' '}
            <a
              href="https://wa.me/96892349692"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-(--teal)"
            >
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </>
  )
}
