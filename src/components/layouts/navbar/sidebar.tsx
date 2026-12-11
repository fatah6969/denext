'use client';

import Link from 'next/link'
import { Box, Menu, Burger, Group, Divider, Button } from '@mantine/core'
import { useState } from 'react'
import styles from './navbar.module.css'

export type NavItem = {
  label: string
  href: string
  section?: string
  icon?: string
}

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [opened, setOpened] = useState(false)

  const closeMenu = () => setOpened(false)

  return (
    <Group>
      <Box hiddenFrom="sm">
        <Menu
          opened={opened}
          onChange={setOpened}
          position="bottom-end"
          withArrow
          shadow="xl"
          transitionProps={{
            transition: 'slide-down',
            duration: 250,
          }}
        >
          {/* BURGER */}
          <Menu.Target>
            <div className={styles.burgerWrapper}>
              <Burger
                opened={opened}
                onClick={() => setOpened((o) => !o)}
                size="sm"
                className={`${styles.burgerMenu} ${
                  opened ? styles.burgerOpened : ''
                }`}
              />
              <div className={styles.burgerGlow}></div>
            </div>
          </Menu.Target>

          {/* DROPDOWN */}
          <Menu.Dropdown
            pt={24}
            pb={16}
            w={240}
            className={styles.mobileDropdown}
          >
            {/* HEADER */}
            <div className={styles.dropdownHeader}>
              <div className={styles.headerLine}></div>
              <span className={styles.headerText}>Menu</span>
              <div className={styles.headerLine}></div>
            </div>

            {/* MENU */}
            {items.map((item, index) => (
              <Menu.Item
                key={item.href}
                component={Link}
                href={item.href}
                onClick={closeMenu}
                className={styles.mobileMenuItem}
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
              >
                <span className={styles.menuIcon}>{item.icon}</span>
                <span className={styles.menuText}>{item.label}</span>
                <span className={styles.menuArrow}>→</span>
              </Menu.Item>
            ))}

            {/* CTA SECTION 🔥 */}
            <Divider my="sm" />

            <Menu.Item className={styles.mobileMenuItem}>
              <Button
                fullWidth
                radius="xl"
                color="green.8"
                component="a"
                href="https://wa.me/6285117477481"
              >
                Konsultasi Gratis
              </Button>
            </Menu.Item>

            {/* FOOTER DOT */}
            <div className={styles.dropdownFooter}>
              <div className={styles.footerDot}></div>
            </div>
          </Menu.Dropdown>
        </Menu>
      </Box>
    </Group>
  )
}