import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'IT Support Jakarta - Onsite & Remote untuk Bisnis',
  description:
    'Jasa IT support Jakarta untuk kantor dan perusahaan: bantuan onsite & remote, troubleshooting, maintenance, pengelolaan server, jaringan, dan CCTV. Respon cepat, teknisi profesional.',
  keywords: [
    'IT support jakarta',
    'jasa IT support jakarta',
    'IT support onsite',
    'IT support remote',
    'maintenance IT kantor',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/it-support-jakarta' },
  openGraph: {
    title: 'IT Support Jakarta - Onsite & Remote untuk Bisnis',
    description:
      'Jasa IT support Jakarta untuk kantor dan perusahaan: bantuan onsite & remote, troubleshooting, maintenance, pengelolaan server, jaringan, dan CCTV.',
    url: 'https://www.denext.biz.id/it-support-jakarta',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IT Support Jakarta - Onsite & Remote | DENEXT',
    description:
      'Jasa IT support Jakarta untuk kantor dan perusahaan: bantuan onsite & remote, troubleshooting, dan maintenance.',
    images: ['/og-banner.png'],
  },
}

export default function ItSupportJakartaPage() {
  return (
    <ServicePage
      slug="/it-support-jakarta"
      title="IT Support Jakarta untuk Kantor & Perusahaan"
      description="DENEXT menyediakan jasa IT support di Jakarta dengan layanan onsite dan remote agar operasional kantor tetap berjalan lancar tanpa downtime."
      intro="Tim teknisi kami membantu troubleshooting harian PC, laptop, printer, pengelolaan jaringan kantor, server, email perusahaan, hingga pengawasan CCTV untuk UMKM dan korporasi."
      services={[
        {
          title: 'Helpdesk & Troubleshooting Harian',
          description:
            'Penanganan kendala software, sistem operasi, printer, dan jaringan karyawan secara remote maupun kunjungan onsite.',
        },
        {
          title: 'Maintenance Komputer & Laptop Kantor',
          description:
            'Perawatan berkala perangkat kerja, pembersihan, pembaruan sistem, serta optimasi performa workstation.',
        },
        {
          title: 'Konfigurasi Email Perusahaan & Zimbra',
          description:
            'Pengelolaan email bisnis Zimbra, Google Workspace, dan Microsoft 365 termasuk keamanan SPF/DKIM/DMARC.',
        },
        {
          title: 'Pengelolaan Server, Backup & Audit Aset IT',
          description:
            'Monitoring server, penjadwalan backup data terpusat, serta dokumentasi dan audit inventaris perangkat IT kantor.',
        },
      ]}
      whyUs={[
        'Respon cepat untuk penanganan kendala remote maupun kunjungan onsite.',
        'Teknisi berpengalaman di ekosistem Windows, Linux, macOS, MikroTik, dan server.',
        'Skema kontrak maintenance bulanan atau panggilan sesuai skala bisnis.',
        'Konsultasi awal gratis dan laporan pekerjaan terdokumentasi rapi.',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah tersedia layanan IT support onsite dan remote di Jakarta?',
          answer:
            'Ya. Kendala ringan ditangani cepat secara remote, sedangkan kebutuhan hardware, jaringan, atau kunjungan rutin ditangani langsung onsite di kantor Anda.',
        },
        {
          question: 'Apakah bisa berlangganan maintenance IT bulanan untuk kantor?',
          answer:
            'Bisa. Kami menyediakan paket maintenance rutin untuk UMKM maupun perusahaan tanpa perlu merekrut tim IT internal penuh waktu.',
        },
        {
          question: 'Berapa lama waktu respon jika terjadi kendala mendadak?',
          answer:
            'Tim kami merespons cepat melalui WhatsApp dan langsung melakukan pengecekan remote terlebih dahulu atau menjadwalkan kunjungan teknisi.',
        },
      ]}
    />
  )
}
