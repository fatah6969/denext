'use client'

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

  const railItems = [
    {
      label: 'Beranda',
      href: isHome ? '/#home' : '/',
      icon: IconHome,
    },
    {
      label: 'Layanan',
      href: isHome ? '/#our-service' : '/services',
      icon: IconServer2,
    },
    {
      label: 'Tentang',
      href: isHome ? '/#about-us' : '/about',
      icon: IconBuildingSkyscraper,
    },
    {
      label: 'Klien',
      href: '/#client',
      icon: IconHeadset,
    },
    {
      label: 'Form Kontak',
      href: isHome ? '/#contact-us' : '/contact',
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
              className={classes.railItem}
              aria-label={item.label}
            >
              <span className={classes.iconBox}>
                <Icon size={24} stroke={1.6} />
              </span>
              <span className={classes.label}>{item.label}</span>
            </a>
          )
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            className={classes.railItem}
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
