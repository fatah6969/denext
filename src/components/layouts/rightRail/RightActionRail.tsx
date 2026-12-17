'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  IconBrandWhatsapp,
  IconBuildingSkyscraper,
  IconHeadset,
  IconHome,
  IconMail,
  IconServer2,
} from '@tabler/icons-react'
import classes from './rightRail.module.css'

export function RightActionRail() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    if (!isHome) return undefined
    const ids = ['home', 'our-service', 'about-us', 'client', 'contact-us']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  const railItems = [
    {
      label: 'Beranda',
      href: isHome ? '/#home' : '/',
      section: 'home',
      icon: IconHome,
    },
    {
      label: 'Layanan',
      href: isHome ? '/#our-service' : '/services',
      section: 'our-service',
      icon: IconServer2,
    },
    {
      label: 'Tentang',
      href: isHome ? '/#about-us' : '/about',
      section: 'about-us',
      icon: IconBuildingSkyscraper,
    },
    {
      label: 'Klien',
      href: '/#client',
      section: 'client',
      icon: IconHeadset,
    },
    {
      label: 'Form Kontak',
      href: isHome ? '/#contact-us' : '/contact',
      section: 'contact-us',
      icon: IconMail,
    },
    {
      label: 'Chat WA',
      href: 'https://wa.me/6285117477481?text=Halo%2C%20saya%20tertarik%20untuk%20konsultasi%20terkait%20layanan%20IT%20Denext.',
      icon: IconBrandWhatsapp,
      external: true,
    },
  ]

  return (
    <aside className={classes.rail} aria-label="Akses cepat DENEXT">
      {railItems.map((item) => {
        const Icon = item.icon
        if (item.external) {
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${classes.railItem} ${classes.railItemWhatsapp}`}
              aria-label={item.label}
            >
              <span className={classes.iconBox}>
                <Icon size={24} stroke={1.6} />
              </span>
              <span className={classes.label}>{item.label}</span>
            </a>
          )
        }

        const isActive = isHome
          ? activeSection === item.section
          : pathname === item.href

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`${classes.railItem} ${isActive ? classes.railItemActive : ''}`}
            aria-label={item.label}
          >
            <span className={classes.iconBox}>
              <Icon size={24} stroke={1.6} />
            </span>
            <span className={classes.label}>{item.label}</span>
          </Link>
        )
      })}
    </aside>
  )
}
