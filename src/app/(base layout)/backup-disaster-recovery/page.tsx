import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Backup & Disaster Recovery',
  description:
    'Jasa backup dan disaster recovery: backup lokal/offsite/cloud, replikasi, uji restore, dan perencanaan DRP untuk melindungi data bisnis.',
  keywords: [
    'backup data jakarta',
    'disaster recovery',
    'backup server',
    'backup cloud',
    'synology backup',
    'DRP',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/backup-disaster-recovery' },
  openGraph: {
    title: 'Backup & Disaster Recovery',
    description:
      'Jasa backup dan disaster recovery: backup lokal/offsite/cloud, replikasi, uji restore, dan perencanaan DRP.',
    url: 'https://www.denext.biz.id/backup-disaster-recovery',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Backup & Disaster Recovery | DENEXT',
    description:
      'Jasa backup dan disaster recovery: backup lokal/offsite/cloud, replikasi, uji restore, dan perencanaan DRP.',
    images: ['/og-banner.png'],
  },
}

export default function BackupDisasterRecoveryPage() {
  return (
    <ServicePage
      slug="/backup-disaster-recovery"
      title="Backup & Disaster Recovery"
      description="Proteksi data dan rencana pemulihan saat terjadi kesalahan, kerusakan, atau bencana."
      intro="Backup yang berhasil diuji dan rencana recovery yang jelas membuat bisnis lebih siap menghadapi gangguan. DENEXT membantu merancang strategi backup, menyimpan data secara aman, dan memastikan proses restore dapat dijalankan."
      services={[
        {
          title: 'Backup lokal',
          description:
            'Penyimpanan backup di perangkat atau server lokal dengan siklus dan retensi yang disesuaikan.',
        },
        {
          title: 'Backup offsite/cloud',
          description:
            'Salinan cadangan ke lokasi atau layanan cloud terpisah untuk mengurangi risiko kehilangan data.',
        },
        {
          title: 'Replikasi & versioning',
          description:
            'Salinan otomatis dan versi data agar dapat dipulihkan pada titik tertentu.',
        },
        {
          title: 'Uji restore',
          description:
            'Pengujian proses restore agar backup yang disimpan benar-benar dapat digunakan.',
        },
        {
          title: 'Perencanaan DRP',
          description:
            'Strategi pemulihan bencana, prioritas sistem, dan prosedur respons kehilangan data.',
        },
      ]}
      whyUs={[
        'Sasaran backup disesuaikan dengan kebutuhan data',
        'Pengujian restore, bukan hanya penyimpanan',
        'Dukungan konfigurasi dan pemeliharaan',
        'Renjaah berkala sesuai perubahan sistem',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Seberapa sering sebaiknya melakukan backup?',
          answer:
            'Tergantung seberapa sering data berubah dan dampak kehilangan data. Kami membantu menetapkan siklus yang sesuai.',
        },
        {
          question: 'Bagaimana cara restore data?',
          answer:
            'Prosedur restore disusun dan diuji agar tim tahu langkah, prioritas, dan perkiraan waktu pemulihan.',
        },
        {
          question: 'Apakah bisa disesuaikan dengan anggaran?',
          answer:
            'Bisa. Kami membantu memilih skema backup dan penyimpanan yang sesuai kebutuhan serta anggaran.',
        },
      ]}
    />
  )
}