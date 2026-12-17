import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Cloud & Email Hosting - Google Workspace & Microsoft 365',
  description:
    'Jasa migrasi dan pengelolaan email bisnis cloud: Google Workspace, Microsoft 365, Zoho Mail, konfigurasi SPF/DKIM/DMARC, dan keamanan email.',
  keywords: [
    'google workspace jakarta',
    'microsoft 365',
    'zoho mail',
    'email server perusahaan',
    'spf dkim dmarc',
    'migrasi email',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/cloud-email-hosting' },
  openGraph: {
    title: 'Cloud & Email Hosting - DENEXT',
    description:
      'Jasa migrasi dan pengelolaan email bisnis cloud: Google Workspace, Microsoft 365, Zoho Mail, dan keamanan email.',
    url: 'https://www.denext.biz.id/cloud-email-hosting',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloud & Email Hosting - DENEXT',
    description:
      'Jasa migrasi dan pengelolaan email bisnis cloud: Google Workspace, Microsoft 365, Zoho Mail, dan keamanan email.',
    images: ['/og-banner.png'],
  },
}

export default function CloudEmailHostingPage() {
  return (
    <ServicePage
      slug="/cloud-email-hosting"
      title="Cloud & Email Hosting"
      description="Email bisnis dan layanan cloud yang terkelola dengan baik, aman, dan mudah digunakan."
      intro="Kami membantu migrasi dan pengelolaan email bisnis serta layanan cloud, termasuk konfigurasi domain, keamanan email, dan integrasi penyimpanan data agar tim dapat bekerja dari mana saja."
      services={[
        {
          title: 'Google Workspace',
          description:
            'Pengaturan mailbox, grup, kalender, dan integrasi aplikasi Google untuk tim.',
        },
        {
          title: 'Microsoft 365',
          description:
            'Pengaturan email, Office, dan layanan cloud Microsoft sesuai kebutuhan.',
        },
        {
          title: 'Zoho Mail',
          description:
            'Konfigurasi email bisnis Zoho dengan alur kerja dan penyimpanan yang sesuai.',
        },
        {
          title: 'SPF, DKIM, & DMARC',
          description:
            'Konfigurasi alamat DNS agar email lebih aman dan tidak mudah masuk spam.',
        },
        {
          title: 'Integrasi storage & keamanan',
          description:
            'Penyesuaian penyimpanan cloud, keamanan akun, dan kebijakan penggunaan.',
        },
      ]}
      whyUs={[
        'Pendampingan migrasi email',
        'Konfigurasi DNS dan keamanan email',
        'Dukungan pengguna dan administrasi',
        'Skema fleksibel sesuai jumlah pengguna',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah bisa migrasi email dari provider lama?',
          answer:
            'Bisa. Kami membantu memindahkan mailbox dan konfigurasi, dengan koordinasi agar pengguna tidak kehilangan akses.',
        },
        {
          question: 'Berapa kapasitas email yang perlu?',
          answer:
            'Tergantung jumlah pengguna, ukuran lampiran, dan kebijakan penyimpanan. Kami membantu menyesuaikan paketnya.',
        },
        {
          question: 'Apakah ada dukungan setelah migrasi?',
          answer:
            'Ya, termasuk pendampingan konfigurasi dan dukungan untuk pengguna yang perlu bantuan awal.',
        },
      ]}
    />
  )
}