import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Service Komputer Bogor - IT Support Onsite & Remote',
  description:
    'Butuh service komputer di Bogor? DENEXT melayani perbaikan PC/laptop, maintenance kantor, setup jaringan, Linux server, dan CCTV onsite maupun remote. Konsultasi gratis.',
  keywords: [
    'service komputer bogor',
    'service laptop bogor',
    'IT support bogor',
    'maintenance komputer bogor',
    'jaringan kantor bogor',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/service-komputer-bogor' },
  openGraph: {
    title: 'Service Komputer Bogor - IT Support Onsite & Remote',
    description:
      'Butuh service komputer di Bogor? DENEXT melayani perbaikan PC/laptop, maintenance kantor, setup jaringan, Linux server, dan CCTV onsite maupun remote.',
    url: 'https://www.denext.biz.id/service-komputer-bogor',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Service Komputer Bogor | DENEXT',
    description:
      'Perbaikan PC/laptop, install ulang, maintenance kantor, jaringan WiFi, dan IT support onsite di Bogor.',
    images: ['/og-banner.png'],
  },
}

export default function ServiceKomputerBogorPage() {
  return (
    <ServicePage
      slug="/service-komputer-bogor"
      title="Service Komputer Bogor & IT Support Onsite"
      description="DENEXT melayani service komputer, perbaikan laptop, serta IT support kantor di wilayah Bogor dan sekitarnya secara onsite maupun remote."
      intro="Berbasis di Bogor, tim kami siap menangani perbaikan PC & laptop, install ulang Windows/Linux/macOS, upgrade SSD & RAM, maintenance komputer kantor, hingga setup jaringan dan server."
      services={[
        {
          title: 'Service PC, Laptop & MacBook',
          description:
            'Diagnosa kerusakan hardware maupun software, penggantian komponen, serta upgrade SSD dan RAM untuk performa maksimal.',
        },
        {
          title: 'Install Ulang & Optimasi Sistem',
          description:
            'Instalasi ulang Windows, Linux, atau macOS beserta aplikasi kerja, driver, dan proteksi antivirus tanpa menghilangkan data penting.',
        },
        {
          title: 'Maintenance Komputer Kantor Bogor',
          description:
            'Perawatan rutin perangkat kerja UMKM dan perusahaan di Bogor agar stabil dan minim gangguan operasional.',
        },
        {
          title: 'Setup Jaringan, WiFi & CCTV',
          description:
            'Penataan jaringan LAN/WiFi kantor, konfigurasi MikroTik, storage NAS, serta pemasangan CCTV keamanan.',
        },
      ]}
      whyUs={[
        'Kantor pusat di Bogor sehingga respon kunjungan onsite lebih cepat.',
        'Mendukung perangkat Windows, macOS, dan Linux untuk perorangan maupun kantor.',
        'Estimasi biaya transparan sebelum pengerjaan dilakukan.',
        'Konsultasi awal gratis melalui WhatsApp maupun kunjungan survei.',
      ]}
      areas={['Bogor', 'Depok', 'Jakarta', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah teknisi DENEXT bisa datang ke kantor atau rumah di Bogor?',
          answer:
            'Ya, kami melayani panggilan onsite di wilayah Kota dan Kabupaten Bogor, serta support remote untuk kendala software yang mendesak.',
        },
        {
          question: 'Apakah data aman saat dilakukan install ulang atau upgrade SSD?',
          answer:
            'Kami selalu melakukan backup data penting terlebih dahulu sebelum proses instalasi ulang atau migrasi sistem operasi ke SSD baru.',
        },
        {
          question: 'Apakah melayani pengadaan komputer atau laptop kantor?',
          answer:
            'Ya, kami membantu rekomendasi spesifikasi, pengadaan unit baru, hingga setup siap pakai sesuai kebutuhan divisi kantor Anda.',
        },
      ]}
    />
  )
}
