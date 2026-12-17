import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Jasa Instalasi CCTV Jakarta - Pemasangan & Maintenance',
  description:
    'Pasang CCTV di Jakarta bersama DENEXT: survei lokasi, instalasi kamera CCTV IP/analog, konfigurasi monitoring, storage, dan maintenance. Cocok untuk kantor, toko, dan gudang.',
  keywords: [
    'jasa instalasi cctv jakarta',
    'pasang cctv jakarta',
    'cctv kantor',
    'instalasi cctv ip camera',
    'maintenance cctv jakarta',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/jasa-instalasi-cctv-jakarta' },
  openGraph: {
    title: 'Jasa Instalasi CCTV Jakarta - Pemasangan & Maintenance',
    description:
      'Pasang CCTV di Jakarta bersama DENEXT: survei lokasi, instalasi kamera CCTV IP/analog, konfigurasi monitoring, storage, dan maintenance.',
    url: 'https://www.denext.biz.id/jasa-instalasi-cctv-jakarta',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jasa Instalasi CCTV Jakarta | DENEXT',
    description:
      'Survei lokasi, pemasangan CCTV IP/analog, konfigurasi NVR/DVR, dan maintenance untuk kantor, toko, dan gudang.',
    images: ['/og-banner.png'],
  },
}

export default function JasaInstalasiCctvJakartaPage() {
  return (
    <ServicePage
      slug="/jasa-instalasi-cctv-jakarta"
      title="Jasa Instalasi CCTV Jakarta & Sekitarnya"
      description="DENEXT melayani pemasangan, konfigurasi, dan maintenance CCTV untuk kantor, toko, ruko, serta gudang di Jakarta dan Jabodetabek."
      intro="Kami membantu mulai dari survei titik kamera, pemilihan perangkat Hikvision/Dahua/Ezviz sesuai anggaran, penarikan kabel rapi, setting NVR/DVR dan akses HP, hingga pemeliharaan berkala."
      services={[
        {
          title: 'Survei & Desain Titik Kamera',
          description:
            'Penentuan sudut pandang optimal untuk area masuk, ruang kerja, kasir, dan gudang guna meminimalkan blind spot.',
        },
        {
          title: 'Instalasi CCTV IP Camera & Analog',
          description:
            'Pemasangan kamera indoor maupun outdoor tahan cuaca dengan jalur kabel jaringan/coaxial yang tertata rapi.',
        },
        {
          title: 'Konfigurasi NVR/DVR & Remote Monitoring',
          description:
            'Pengaturan rekaman terjadwal, deteksi gerak, serta akses pemantauan langsung dari smartphone dan komputer.',
        },
        {
          title: 'Storage, Backup Rekaman & Maintenance',
          description:
            'Perhitungan kapasitas harddisk retensi rekaman, integrasi NAS, dan perbaikan kamera atau recorder bermasalah.',
        },
      ]}
      whyUs={[
        'Hasil instalasi dan penarikan kabel rapi serta terdokumentasi.',
        'Dukungan perangkat Hikvision, Dahua, Ezviz, dan integrasi jaringan kantor.',
        'Training penggunaan aplikasi monitoring hingga tim Anda siap mengoperasikan.',
        'Layanan purna jual dan maintenance berkala di seluruh Jabodetabek.',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah DENEXT menyediakan survei lokasi sebelum pasang CCTV?',
          answer:
            'Ya, kami dapat melakukan survei lokasi untuk menentukan jumlah kamera, posisi pemasangan, jalur kabel, serta estimasi biaya yang akurat.',
        },
        {
          question: 'Apakah CCTV bisa dipantau lewat HP dari luar kantor?',
          answer:
            'Bisa. Kami mengonfigurasi NVR/DVR agar dapat dipantau secara real-time melalui aplikasi smartphone maupun desktop dengan akses yang aman.',
        },
        {
          question: 'Apakah melayani perbaikan CCTV lama yang rusak atau mati?',
          answer:
            'Ya, kami juga melayani pengecekan, penggantian kamera/adaptor/harddisk, serta perapihan ulang instalasi CCTV yang sudah ada.',
        },
      ]}
    />
  )
}
