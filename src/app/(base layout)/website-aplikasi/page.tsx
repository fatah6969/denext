import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Website & Aplikasi Web - Jasa Pembuatan Website',
  description:
    'Jasa pembuatan website dan aplikasi web: desain, pengembangan responsif, domain/SSL, maintenance, dan optimasi SEO untuk UMKM dan perusahaan.',
  keywords: [
    'website company profile',
    'aplikasi web',
    'pembuatan website jakarta',
    'website responsive',
    'maintenance website',
    'optimasi SEO',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/website-aplikasi' },
  openGraph: {
    title: 'Website & Aplikasi Web - DENEXT',
    description:
      'Jasa pembuatan website dan aplikasi web: desain, pengembangan, domain/SSL, maintenance, dan optimasi SEO.',
    url: 'https://www.denext.biz.id/website-aplikasi',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website & Aplikasi Web - DENEXT',
    description:
      'Jasa pembuatan website dan aplikasi web: desain, pengembangan, domain/SSL, maintenance, dan optimasi SEO.',
    images: ['/og-banner.png'],
  },
}

export default function WebsiteAplikasiPage() {
  return (
    <ServicePage
      slug="/website-aplikasi"
      title="Website & Aplikasi"
      description="Kami membuat website dan aplikasi web yang cepat, responsif, dan mudah digunakan untuk tumbuh."
      intro="Kami merancang dan membangun website serta aplikasi web sesuai kebutuhan bisnis — mulai dari landing page, company profile, hingga aplikasi internal dengan integrasi data dan alur kerja."
      services={[
        {
          title: 'Perencanaan & desain',
          description:
            'Pemahaman kebutuhan, arsitektur informasi, dan desain antarmuka yang mudah digunakan.',
        },
        {
          title: 'Pengembangan website responsif',
          description:
            'Website cepat, mobile-friendly, dan terstruktur untuk mesin pencari.',
        },
        {
          title: 'Aplikasi web & integrasi',
          description:
            'Aplikasi internal atau layanan web dengan integrasi form, database, dan API.',
        },
        {
          title: 'Domain, SSL, & hosting',
          description:
            'Bantu pemilihan dan konfigurasi domain, sertifikat SSL, dan hosting.',
        },
        {
          title: 'Maintenance & optimasi',
          description:
            'Update, backup, pemantauan, dan optimasi kecepatan serta SEO.',
        },
      ]}
      whyUs={[
        'Kebutuhan dipahami sebelum pengerjaan',
        'Hasil responsif dan mudah digunakan',
        'Pendampingan setelah launch',
        'Biaya dan lingkup dikomunikasikan dengan jelas',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah DENEXT bisa membuat website perusahaan?',
          answer:
            'Bisa. Kami merancang dan membangun website company profile, landing page, atau website layanan sesuai kebutuhan bisnis Anda.',
        },
        {
          question: 'Apakah ada biaya maintenance setelah launch?',
          answer:
            'Bisa, disesuaikan dengan kebutuhan pemeliharaan, update, dan dukungan. Skema akan dijelaskan saat konsultasi.',
        },
        {
          question: 'Apakah aplikasi bisa terhubung ke sistem lama?',
          answer:
            'Bisa, tergantung pada ketersediaan API atau metode integrasi. Kami akan meninjau sistem dan menyusun pendekatannya.',
        },
      ]}
    />
  )
}