'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Box, Button, Flex, Group, Text } from '@mantine/core'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import iconLogo from '../../../../public/favicon.png'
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
      { label: 'Tentang Kami', href: isHome ? '/#about-us' : '/about', section: 'about-us' },
      { label: 'Layanan', href: isHome ? '/#our-service' : '/services', section: 'our-service' },
      { label: 'Klien', href: '/#client', section: 'client' },
      { label: 'Kontak', href: isHome ? '/#contact-us' : '/contact', section: 'contact-us' },
    ],
    [isHome],
  )

  // Scroll-aware navbar (bg solid)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight active section on the one-page homepage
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
      { rootMargin: '-45% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome, items])

  const isActive = (item: NavItem) => {
    if (isHome) return item.section ? activeSection === item.section : false
    return pathname === item.href
  }

  return (
    <Box
      h="70px"
      px={0}
      className={`${classes.navbarWrapper} ${scrolled ? classes.scrolled : ''}`}
    >
      <Group justify="space-between" className={classes.navbarContainer} py="12px" px="24px">
        {/* Logo */}
        <Link href="/" aria-label="DENEXT beranda" className={classes.logoContainer}>
          <Flex align="center">
            <Image src={iconLogo} alt="" height={40} />
            <Flex direction="column" ml={8}>
              <Text fw={700} size="1.3rem" className={classes.logoText}>
                DENEXT
              </Text>
              <Text size="8px" c="dimmed">
                DELIVERING THE NEXT INNOVATION
              </Text>
            </Flex>
          </Flex>
        </Link>

        {/* Desktop Menu */}
        <Group gap="lg" visibleFrom="sm">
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

        {/* CTA */}
        <Box visibleFrom="sm">
          <Button
            component={Link}
            href={isHome ? '/#contact-us' : '/contact'}
            variant="outline"
            color="green.8"
            radius="xl"
            className={classes.contactButton}
          >
            Konsultasi
          </Button>
        </Box>

        {/* Mobile */}
        <MobileMenu items={items} />
      </Group>
    </Box>
  )
}