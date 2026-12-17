'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconChevronRight,
  IconClock,
  IconCloudComputing,
  IconDatabase,
  IconHeadset,
  IconServer2,
  IconShieldLock,
  IconTools,
  IconTopologyStar,
  IconWorldWww,
} from '@tabler/icons-react'
import styles from './ourService.module.css'

type Category = 'all' | 'infra' | 'support'

const SERVICES = [
  {
    icon: IconHeadset,
    title: 'IT Support (Remote & On-Site)',
    category: 'support' as const,
    tag: 'Respon Cepat · Jabodetabek',
    href: '/it-support-jakarta',
    accent: 'linear-gradient(135deg, #0b3b24 0%, #1e6b35 100%)',
    description:
      'Instalasi OS & software, troubleshooting harian, hingga maintenance rutin PC, laptop, dan printer.',
  },
  {
    icon: IconTopologyStar,
    title: 'Jaringan & Infrastruktur',
    category: 'infra' as const,
    tag: 'LAN · WAN · WiFi Kantor',
    href: '/services',
    accent: 'linear-gradient(135deg, #072a40 0%, #155e75 100%)',
    description:
      'Perancangan jaringan kantor, konfigurasi MikroTik, Ubiquiti, Cisco, VLAN, dan manajemen bandwidth.',
  },
  {
    icon: IconServer2,
    title: 'Server & Virtualisasi',
    category: 'infra' as const,
    tag: 'Proxmox · VMware · Linux',
    href: '/virtualisasi-server',
    accent: 'linear-gradient(135deg, #0c2340 0%, #1e4d6b 100%)',
    description:
      'Pengelolaan server fisik & virtual, Active Directory, DNS, DHCP, replikasi, dan High Availability.',
  },
  {
    icon: IconWorldWww,
    title: 'Website & Aplikasi',
    category: 'support' as const,
    tag: 'Company Profile · Web App',
    href: '/website-aplikasi',
    accent: 'linear-gradient(135deg, #164e33 0%, #2e7d32 100%)',
    description:
      'Pembuatan website dan aplikasi web bisnis termasuk domain, SSL, maintenance, backup, dan SEO.',
  },
  {
    icon: IconCloudComputing,
    title: 'Cloud & Email Hosting',
    category: 'infra' as const,
    tag: 'Zimbra · Google · M365',
    href: '/cloud-email-hosting',
    accent: 'linear-gradient(135deg, #0f3d4c 0%, #1e6b52 100%)',
    description:
      'Migrasi dan pengelolaan email bisnis (Zimbra, Google Workspace, M365) lengkap dengan keamanan SMTP/DKIM/SPF.',
  },
  {
    icon: IconShieldLock,
    title: 'Security & CCTV',
    category: 'infra' as const,
    tag: 'Hikvision · Dahua · Ezviz',
    href: '/jasa-instalasi-cctv-jakarta',
    accent: 'linear-gradient(135deg, #1b2a41 0%, #2c4c6e 100%)',
    description:
      'Instalasi kamera analog & IP, monitoring lokal maupun remote, serta penyimpanan rekaman terpusat.',
  },
  {
    icon: IconDatabase,
    title: 'Backup & Disaster Recovery',
    category: 'infra' as const,
    tag: 'Synology · ZFS · Cloud',
    href: '/backup-disaster-recovery',
    accent: 'linear-gradient(135deg, #0a3622 0%, #1f6f4a 100%)',
    description:
      'Backup data lokal, offsite, atau cloud serta perencanaan Disaster Recovery (DRP) untuk keamanan data bisnis.',
  },
  {
    icon: IconTools,
    title: 'Perangkat IT & Maintenance',
    category: 'support' as const,
    tag: 'PC · Laptop · MacBook',
    href: '/service-komputer-jakarta',
    accent: 'linear-gradient(135deg, #143642 0%, #266041 100%)',
    description:
      'Perbaikan dan upgrade PC/laptop/MacBook, pengadaan hardware, audit IT, dan dokumentasi aset.',
  },
]

const TABS: { key: Category; label: string }[] = [
  { key: 'all', label: 'Layanan Terbaru' },
  { key: 'infra', label: 'Server & Jaringan' },
  { key: 'support', label: 'Support & Digital' },
]

export function OurService() {
  const [activeTab, setActiveTab] = useState<Category>('all')

  const filtered =
    activeTab === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeTab)

  return (
    <section id="our-service" className={styles.section}>
      <div className="bcaContainer">
        <h2 className={styles.sectionEyebrow}>Layanan IT &amp; Solusi Bisnis</h2>
        {/* BCA-Style Header with Short Active Underline Bar */}
        <div className={styles.headerRow}>
          <div className={styles.tabs} role="tablist" aria-label="Kategori layanan DENEXT">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`${styles.tabButton} ${
                  activeTab === tab.key ? styles.tabActive : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link href="/services" className={styles.viewAllLink}>
            <span>Lihat semua layanan</span>
            <IconChevronRight size={16} />
          </Link>
        </div>

        {/* 4x2 BCA Promo-Style Card Grid */}
        <div className={styles.grid}>
          {filtered.map((service) => {
            const Icon = service.icon
            return (
              <Link key={service.title} href={service.href} className={styles.card}>
                <div
                  className={styles.cardMedia}
                  style={{ background: service.accent }}
                >
                  {/* Floating Circular Badge pinned top-left (BCA signature) */}
                  <div className={styles.floatingBadge}>
                    <Icon size={20} stroke={1.8} />
                  </div>
                  <Icon size={76} stroke={1} className={styles.watermarkIcon} />
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                  <div className={styles.cardMeta}>
                    <IconClock size={14} stroke={1.7} />
                    <span>{service.tag}</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
