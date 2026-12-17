'use client'

import { useEffect, useState, FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import {
  IconArrowRight,
  IconBrandWhatsapp,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconHeadset,
  IconSearch,
  IconServer2,
  IconShieldLock,
} from '@tabler/icons-react'
import aboutusBg from '../../../assets/aboutus.png'
import heroVisual from '../../../assets/hero_background.png'
import classes from './home.module.css'

const PLACEHOLDERS = [
  'Service Komputer Jakarta',
  'IT Support Kantor Jabodetabek',
  'Setup Linux & Proxmox Server',
  'Konfigurasi MikroTik & WiFi',
  'Instalasi CCTV & Security',
]

const BANNER_SLIDES = [
  {
    tag: 'IT Support & Service Komputer',
    title: 'Solusi IT Terpadu untuk Kantor & UMKM',
    subtitle: 'Solusi cepat remote & on-site untuk UMKM hingga perusahaan di Jakarta, Bogor, Depok, Tangerang, dan Bekasi.',
    href: '/service-komputer-jakarta',
    cta: 'Selengkapnya',
    image: heroVisual,
  },
  {
    tag: 'Infrastruktur & Server',
    title: 'Maintenance Server, Linux & Virtualisasi Proxmox',
    subtitle: 'Pengelolaan server fisik & virtual, Active Directory, MikroTik, hingga Email Server Zimbra & Cloud.',
    href: '/virtualisasi-server',
    cta: 'Lihat Layanan Server',
    image: aboutusBg,
  },
  {
    tag: 'Keamanan & Backup',
    title: 'Backup, Disaster Recovery & Instalasi CCTV',
    subtitle: 'Lindungi data dan aset kantor Anda dengan sistem backup terpusat Synology/Cloud serta CCTV Hikvision & Dahua.',
    href: '/backup-disaster-recovery',
    cta: 'Pelajari Solusi',
    image: heroVisual,
  },
]

const QUICK_ACCESS = [
  {
    title: 'IT Support',
    desc: 'Troubleshooting harian PC, laptop & printer remote/on-site',
    href: '/it-support-jakarta',
    icon: IconHeadset,
  },
  {
    title: 'Server & Cloud',
    desc: 'Linux, Proxmox, Windows Server, Zimbra & M365',
    href: '/virtualisasi-server',
    icon: IconServer2,
  },
  {
    title: 'Jaringan & CCTV',
    desc: 'MikroTik, WiFi kantor, VLAN & pengawasan CCTV',
    href: '/jasa-instalasi-cctv-jakarta',
    icon: IconShieldLock,
  },
  {
    title: 'Konsultasi WA',
    desc: 'Diskusi cepat & penawaran gratis via WhatsApp',
    href: 'https://wa.me/6285117477481?text=Halo%2C%20saya%20tertarik%20untuk%20konsultasi%20terkait%20layanan%20IT%20Denext.',
    icon: IconBrandWhatsapp,
    external: true,
  },
]

const COVERAGE_TICKER = [
  { label: 'Jakarta', value: 'On-Site & Remote' },
  { label: 'Bogor', value: 'Kantor Pusat' },
  { label: 'Depok', value: 'On-Site & Remote' },
  { label: 'Tangerang', value: 'On-Site & Remote' },
  { label: 'Bekasi', value: 'On-Site & Remote' },
  { label: 'Klien Aktif', value: '8+ Perusahaan' },
  { label: 'Kepuasan', value: '100%' },
]

export function Home() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length)
    }, 6500)
    return () => clearInterval(id)
  }, [])

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim().toLowerCase()
    if (!q) {
      document.getElementById('our-service')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (q.includes('cctv') || q.includes('kamera') || q.includes('security')) {
      router.push('/jasa-instalasi-cctv-jakarta')
    } else if (q.includes('server') || q.includes('proxmox') || q.includes('linux') || q.includes('virtual')) {
      router.push('/virtualisasi-server')
    } else if (q.includes('email') || q.includes('zimbra') || q.includes('cloud') || q.includes('workspace')) {
      router.push('/cloud-email-hosting')
    } else if (q.includes('backup') || q.includes('recovery') || q.includes('synology')) {
      router.push('/backup-disaster-recovery')
    } else if (q.includes('web') || q.includes('aplikasi') || q.includes('seo')) {
      router.push('/website-aplikasi')
    } else if (q.includes('bogor')) {
      router.push('/service-komputer-bogor')
    } else if (q.includes('komputer') || q.includes('laptop') || q.includes('jakarta')) {
      router.push('/service-komputer-jakarta')
    } else if (q.includes('support') || q.includes('it')) {
      router.push('/it-support-jakarta')
    } else {
      document.getElementById('our-service')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const slide = BANNER_SLIDES[activeSlide]

  return (
    <section id="home" className={classes.heroSection}>
      {/* Full-bleed photographic background with dark scrim */}
      <div className={classes.heroBackdrop} aria-hidden="true">
        <Image
          src={aboutusBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className={classes.heroBgImage}
        />
        <div className={classes.heroScrim} />
      </div>

      {/* Main Hero Content */}
      <div className={`bcaContainer ${classes.heroInner}`}>
        <div className={classes.heroColumn}>
          <h1 className={classes.heroEyebrow}>
            Service Komputer &amp; IT Support Jabodetabek
          </h1>

          {/* 1. BCA-style Typographic Search Bar */}
          <form onSubmit={handleSearch} className={classes.searchForm}>
            <input
              id="hero-service-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={PLACEHOLDERS[placeholderIndex]}
              aria-label="Cari layanan IT DENEXT"
              className={classes.searchInput}
            />
            <button
              type="submit"
              aria-label="Cari layanan"
              className={classes.searchButton}
            >
              <IconSearch size={24} stroke={1.8} />
            </button>
          </form>

          {/* 2. Featured Banner Carousel */}
          <div className={classes.bannerCard}>
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className={classes.bannerImage}
            />
            <div className={classes.bannerOverlay} />

            <div className={classes.bannerContent}>
              <span className={classes.bannerTag}>{slide.tag}</span>
              <h2 className={classes.bannerTitle}>{slide.title}</h2>
              <p className={classes.bannerSubtitle}>{slide.subtitle}</p>
              <Link href={slide.href} className={classes.bannerLink}>
                <span>{slide.cta}</span>
                <IconArrowRight size={15} />
              </Link>
            </div>

            <button
              type="button"
              aria-label="Slide sebelumnya"
              className={`${classes.carouselArrow} ${classes.arrowLeft}`}
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
              }
            >
              <IconChevronLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Slide berikutnya"
              className={`${classes.carouselArrow} ${classes.arrowRight}`}
              onClick={() => setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length)}
            >
              <IconChevronRight size={18} />
            </button>

            <div className={classes.carouselDots} role="tablist" aria-label="Pilih sorotan layanan">
              {BANNER_SLIDES.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1}`}
                  className={`${classes.dot} ${idx === activeSlide ? classes.dotActive : ''}`}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>
          </div>

          {/* 3. Quick-Access Frosted Glass Cards ("Akses Cepat") */}
          <div className={classes.quickAccessBlock}>
            <div className={classes.quickHeader}>
              <span className={classes.quickTitle}>Akses Cepat</span>
              <Link href="/services" className={classes.quickAllLink}>
                Info Lengkap <IconChevronRight size={15} />
              </Link>
            </div>

            <div className={classes.quickGrid}>
              {QUICK_ACCESS.map((item) => {
                const Icon = item.icon
                const inner = (
                  <>
                    <div className={classes.quickIcon}>
                      <Icon size={24} stroke={1.7} />
                    </div>
                    <div className={classes.quickCardTitle}>{item.title}</div>
                    <p className={classes.quickCardDesc}>{item.desc}</p>
                  </>
                )

                if (item.external) {
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={classes.quickCard}
                    >
                      {inner}
                    </a>
                  )
                }

                return (
                  <Link key={item.title} href={item.href} className={classes.quickCard}>
                    {inner}
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Scroll cue on desktop */}
        <a
          href="#our-service"
          aria-label="Scroll ke bagian layanan"
          className={classes.scrollCue}
        >
          <IconChevronDown size={16} />
          <span>Scroll untuk melihat lebih</span>
        </a>
      </div>

      {/* 4. Bottom Coverage & Status Ticker (BCA Kurs eRate style) */}
      <div className={classes.tickerBar}>
        <div className={`bcaContainer ${classes.tickerInner}`}>
          <Link href="/service-komputer-jakarta" className={classes.tickerHeading}>
            Cakupan Layanan DENEXT
          </Link>

          <div className={classes.tickerItems}>
            {COVERAGE_TICKER.map((item) => (
              <div key={item.label} className={classes.tickerItem}>
                <span className={classes.tickerDot} />
                <span className={classes.tickerLabel}>{item.label}</span>
                <span className={classes.tickerValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
