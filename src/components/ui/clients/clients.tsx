'use client'

import Image from 'next/image'
import classes from './client.module.css'

const CLIENT_LOGOS = [
  {
    name: 'Qoala',
    logo: '/clients/Qoala-Logo.png',
    url: 'https://www.qoala.app/id',
    description: 'Insurance Technology',
  },
  {
    name: 'Trijee',
    logo: '/clients/Trijee-Logo.png',
    url: 'https://trijee.com/',
    description: 'Sportswear Retail',
  },
  {
    name: 'Adya Artha Abadi',
    logo: '/clients/AAA_Logo.png',
    url: 'https://adyaarthaabadi.com/',
    description: 'Distributor Farmasi',
  },
  {
    name: 'Lembaga Psikologi Perspective',
    logo: '/clients/Lpp_Logo.png',
    url: 'https://psikotes.psikologiperspective.com/',
    description: 'Layanan Psikologi',
  },
  {
    name: 'Siliwangi Express',
    logo: '/clients/Siliwangi-Logo.png',
    url: 'https://www.siliwangiexpress.web.id/',
    description: 'Logistik & Pengiriman',
  },
  {
    name: 'Life Path Coach',
    logo: '/clients/lifepathcoach.png',
    url: 'https://www.lifepathcoach555.com/',
    description: 'Life Coaching Platform',
  },
  {
    name: 'EduALL',
    logo: '/clients/EduALL.png',
    url: 'https://edu-all.com/id-en',
    description: 'Platform Edukasi Global',
  },
  {
    name: 'FNLogistik',
    logo: '/clients/fnlogistik.png',
    url: 'https://www.fnlogistik.com/',
    description: 'Jasa Logistik',
  },
]

export function Clients() {
  return (
    <section id="client" className={classes.section}>
      <div className="bcaContainer">
        {/* BCA-Style Section Header */}
        <div className={classes.headerRow}>
          <h2 className={classes.sectionTitle}>Klien &amp; Partner Terpercaya</h2>
          <div className={classes.statsInline}>
            <span>
              <strong>8+</strong> Klien Aktif
            </span>
            <span className={classes.dividerDot}>·</span>
            <span>
              <strong>100%</strong> Kepuasan Klien
            </span>
            <span className={classes.dividerDot}>·</span>
            <span>
              <strong>3+</strong> Tahun Pengalaman
            </span>
          </div>
        </div>

        {/* Symmetric 4x2 White Cards */}
        <div className={classes.clientGrid}>
          {CLIENT_LOGOS.map((client) => (
            <a
              key={client.name}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Kunjungi website ${client.name}`}
              className={classes.logoCard}
            >
              <div className={classes.logoImageContainer}>
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={132}
                  height={64}
                  className={classes.logoImage}
                />
              </div>
              <span className={classes.clientCategory}>{client.description}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
