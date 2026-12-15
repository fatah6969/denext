'use client'

import Link from 'next/link'
import { Menu, Burger, Divider, Button } from '@mantine/core'
import { IconBrandWhatsapp } from '@tabler/icons-react'
import { useState } from 'react'
import styles from './navbar.module.css'

export type NavItem = {
  label: string
  href: string
  section?: string
}

export function MobileMenu({
  items,
  isActive,
}: {
  items: NavItem[]
  isActive?: (item: NavItem) => boolean
}) {
  const [opened, setOpened] = useState(false)
  const closeMenu = () => setOpened(false)

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-end"
      offset={12}
      shadow="xl"
      transitionProps={{
        transition: 'pop-top-right',
        duration: 200,
      }}
    >
      <Menu.Target>
        <div className={styles.burgerWrapper}>
          <Burger
            opened={opened}
            onClick={() => setOpened((o) => !o)}
            size="sm"
            color="#ffffff"
            aria-label="Toggle menu navigasi"
          />
        </div>
      </Menu.Target>

      <Menu.Dropdown w={248} className={styles.mobileDropdown}>
        <div className={styles.dropdownHeader}>
          <div className={styles.headerLine} />
          <span className={styles.headerText}>Navigasi</span>
          <div className={styles.headerLine} />
        </div>

        {items.map((item) => {
          const active = isActive ? isActive(item) : false
          return (
            <Menu.Item
              key={item.href}
              component={Link}
              href={item.href}
              onClick={closeMenu}
              className={`${styles.mobileMenuItem} ${
                active ? styles.mobileMenuItemActive : ''
              }`}
            >
              <span className={styles.mobileMenuRow}>
                <span>{item.label}</span>
                <span className={styles.menuArrow}>→</span>
              </span>
            </Menu.Item>
          )
        })}

        <Divider my="sm" color="rgba(30, 107, 53, 0.12)" />

        <div className={styles.mobileCtaWrapper}>
          <Button
            fullWidth
            radius="xl"
            color="green.8"
            component="a"
            href="https://wa.me/6285117477481?text=Halo%2C%20saya%20tertarik%20untuk%20konsultasi%20terkait%20layanan%20IT%20Denext."
            target="_blank"
            rel="noopener noreferrer"
            leftSection={<IconBrandWhatsapp size={18} />}
            onClick={closeMenu}
          >
            Konsultasi Gratis
          </Button>
        </div>
      </Menu.Dropdown>
    </Menu>
  )
}
