'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Box, Flex, Group, Text } from '@mantine/core'
import { IconMapPin, IconSearch } from '@tabler/icons-react'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import classes from './navbar.module.css'
import { MobileMenu, NavItem } from './sidebar'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('home')
  const pathname = usePathname()
  const isHome = pathname === '/'

  const items = useMemo<NavItem[]>(
    () => [
      { label: 'Beranda', href: isHome ? '/#home' : '/', section: 'home' },
      { label: 'Layanan', href: isHome ? '/#our-service' : '/services', section: 'our-service' },
      { label: 'Tentang DENEXT', href: isHome ? '/#about-us' : '/about', section: 'about-us' },
      { label: 'Klien', href: '/#client', section: 'client' },
      { label: 'Kontak', href: isHome ? '/#contact-us' : '/contact', section: 'contact-us' },
    ],
    [isHome],
  )

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0
      setScrolled(y > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return undefined

    const sections = items
      .map((item) => (item.section ? document.getElementById(item.section) : null))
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
  }, [isHome, items])

  const isActive = (item: NavItem) => {
    if (isHome) return item.section ? activeSection === item.section : false
    return pathname === item.href
  }

  const solidHeader = scrolled || !isHome

  return (
    <Box
      component="header"
      className={`${classes.navbarWrapper} ${solidHeader ? classes.scrolled : ''}`}
    >
      <div className="bcaContainer">
        <Group
          component="nav"
          aria-label="Navigasi utama"
          justify="space-between"
          className={classes.navbarInner}
        >
          {/* Left Brand Mark */}
          <Link href="/" aria-label="DENEXT beranda" className={classes.logoContainer}>
            <Flex align="center" gap={10}>
              <div className={classes.logoIconWrap}>
                <Image src="/favicon.png" alt="Logo DENEXT" height={34} width={34} priority />
              </div>
              <Flex direction="column">
                <Text fw={800} size="1.35rem" className={classes.logoText}>
                  DENEXT
                </Text>
                <Text className={classes.logoTagline}>
                  Delivering The Next Innovation
                </Text>
              </Flex>
            </Flex>
          </Link>

          {/* Right Navigation & Controls */}
          <Group gap={32} visibleFrom="md">
            <Group gap={28}>
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={`${classes.navLink} ${isActive(item) ? classes.active : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </Group>

            <Group gap={14}>
              <Link
                href={isHome ? '/#home' : '/services'}
                aria-label="Cari layanan"
                className={classes.utilityIcon}
                onClick={() => {
                  const input = document.getElementById('hero-service-search')
                  if (input) input.focus()
                }}
              >
                <IconSearch size={19} stroke={1.8} />
              </Link>
              <Link
                href={isHome ? '/#contact-us' : '/contact'}
                aria-label="Lokasi & area layanan"
                className={classes.utilityIcon}
              >
                <IconMapPin size={19} stroke={1.8} />
              </Link>
              <Link
                href={isHome ? '/#contact-us' : '/contact'}
                className={classes.pillCta}
              >
                Konsultasi
              </Link>
            </Group>
          </Group>

          {/* Mobile Menu */}
          <Box hiddenFrom="md">
            <MobileMenu items={items} isActive={isActive} />
          </Box>
        </Group>
      </div>
    </Box>
  )
}
