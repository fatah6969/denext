import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Service Komputer Jakarta - IT Support & Maintenance Kantor',
  description:
    'Jasa service komputer Jakarta & Jabodetabek: maintenance kantor, Linux server, Mikrotik, CCTV, jaringan, email Zimbra. IT support onsite & remote, konsultasi gratis.',
  keywords: [
    'service komputer jakarta',
    'IT support jakarta',
    'maintenance komputer kantor',
    'service laptop jakarta',
    'linux server jakarta',
    'mikrotik jakarta',
    'jasa jaringan kantor',
    'cctv jakarta',
    'email server zimbra',
    'backup disaster recovery',
  ],
  alternates: {
    canonical: 'https://www.denext.biz.id/service-komputer-jakarta',
  },
  openGraph: {
    title: 'Service Komputer Jakarta | IT Support & Maintenance - DENEXT',
    description:
      'Service komputer, server, Mikrotik, CCTV, dan jaringan kantor Jakarta & Jabodetabek oleh DENEXT.',
    url: 'https://www.denext.biz.id/service-komputer-jakarta',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Service Komputer Jakarta | DENEXT',
    description:
      'Service komputer, maintenance kantor, Linux server, Mikrotik, dan IT support onsite/remote Jakarta & Jabodetabek.',
    images: ['/og-banner.png'],
  },
}

export default function ServiceKomputerJakartaPage() {
  return (
    <ServicePage
      slug="/service-komputer-jakarta"
      title="Service Komputer Jakarta"
      description="DENEXT menyediakan jasa service komputer Jakarta untuk perusahaan, kantor, UMKM, dan bisnis modern dengan dukungan onsite maupun remote."
      intro="Kami menangani perbaikan PC/laptop, maintenance komputer kantor berkala, install ulang Windows & Linux, setup Linux server, konfigurasi MikroTik, instalasi CCTV, NAS storage, hingga email server Zimbra."
      services={[
        {
          title: 'Service & Maintenance Komputer Kantor',
          description:
            'Perbaikan hardware/software PC, laptop, MacBook, serta perawatan berkala agar perangkat karyawan tetap optimal.',
        },
        {
          title: 'Install Ulang Windows, Linux & Upgrade Hardware',
          description:
            'Instalasi OS bersih, migrasi data aman, serta upgrade SSD, RAM, dan komponen pendukung lainnya.',
        },
        {
          title: 'Setup Linux Server, NAS & Email Zimbra',
          description:
            'Konfigurasi server kantor, file sharing Synology NAS, backup terpusat, dan pengelolaan email bisnis.',
        },
        {
          title: 'Jaringan Kantor, MikroTik & CCTV',
          description:
            'Penataan LAN/WiFi kantor, manajemen bandwidth MikroTik, VLAN, dan pemasangan sistem CCTV.',
        },
      ]}
      whyUs={[
        'Respon cepat dengan dukungan remote dan kunjungan onsite di Jakarta & Jabodetabek.',
        'Teknisi profesional yang menangani workstation, jaringan, hingga infrastruktur server.',
        'Skema maintenance berkala dan harga transparan sesuai skala perusahaan.',
        'Konsultasi awal gratis untuk pemetaan masalah dan estimasi biaya.',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah DENEXT melayani service komputer onsite di Jakarta?',
          answer:
            'Ya. Tim DENEXT melayani service komputer onsite di Jakarta dan Jabodetabek, sekaligus support remote untuk penanganan lebih cepat.',
        },
        {
          question: 'Layanan IT apa saja yang tersedia?',
          answer:
            'DENEXT menyediakan service komputer, maintenance kantor, setup Linux server, konfigurasi Mikrotik, instalasi CCTV, jaringan kantor, email server Zimbra, dan backup disaster recovery.',
        },
        {
          question: 'Apakah ada konsultasi gratis?',
          answer:
            'Ya. Hubungi DENEXT via WhatsApp atau form kontak untuk konsultasi gratis kebutuhan IT bisnis Anda.',
        },
      ]}
    />
  )
}
