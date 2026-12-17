import type { Metadata } from 'next'
import { ServicePage } from '@/components/ui/servicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Virtualisasi Server - Proxmox, VMware & Hyper-V',
  description:
    'Jasa virtualisasi server untuk kantor dan UMKM: instalasi Proxmox, VMware, Hyper-V, pemeliharaan VM, high availability, dan backup. Konsultasi gratis.',
  keywords: [
    'virtualisasi server',
    'proxmox jakarta',
    'vmware server',
    'hyper-v server',
    'pemeliharaan server',
    'high availability server',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/virtualisasi-server' },
  openGraph: {
    title: 'Virtualisasi Server - Proxmox, VMware & Hyper-V',
    description:
      'Jasa virtualisasi server untuk kantor dan UMKM: Proxmox, VMware, Hyper-V, HA, dan backup.',
    url: 'https://www.denext.biz.id/virtualisasi-server',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtualisasi Server - Proxmox, VMware & Hyper-V | DENEXT',
    description:
      'Jasa virtualisasi server untuk kantor dan UMKM: Proxmox, VMware, Hyper-V, HA, dan backup.',
    images: ['/og-banner.png'],
  },
}

export default function VirtualisasiServerPage() {
  return (
    <ServicePage
      slug="/virtualisasi-server"
      title="Virtualisasi Server"
      description="Virtualisasi server untuk kantor dan UMKM, dikelola DENEXT dengan fokus pada stabilitas, efisiensi, dan backup."
      intro="Virtualisasi memungkinkan satu server fisik menjalankan banyak mesin virtual (VM) dengan isolasi dan alokasi sumber daya yang lebih efisien. DENEXT membantu Anda merancang lingkungan virtual yang stabil untuk aplikasi kantor, server file, email, dan sistem lain."
      services={[
        {
          title: 'Pemetaan kebutuhan & desain arsitektur',
          description:
            'Kami menilai kebutuhan aplikasi, jumlah pengguna, dan spesifikasi hardware sebelum merancang topologi virtualisasi.',
        },
        {
          title: 'Instalasi & konfigurasi Proxmox/VMware/Hyper-V',
          description:
            'Instalasi hypervisor, jaringan, storage, dan pengaturan akses admin yang aman.',
        },
        {
          title: 'Pemeliharaan VM & snapshot',
          description:
            'Pembuatan VM, snapshot, patch, dan pemantauan kesehatan server virtual.',
        },
        {
          title: 'High availability & replikasi',
          description:
            'Konfigurasi replikasi dan struktur HA agar layanan tetap berjalan saat ada gangguan.',
        },
        {
          title: 'Backup & disaster recovery',
          description:
            'Rencana backup VM dan prosedur restore agar data serta layanan cepat pulih.',
        },
      ]}
      whyUs={[
        'Penilaian kebutuhan sebelum implementasi',
        'Layanan onsite dan remote',
        'Dukungan setelah go-live',
        'Skema harga yang transparan',
      ]}
      areas={['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']}
      faqs={[
        {
          question: 'Apakah virtualisasi cocok untuk UMKM?',
          answer:
            'Ya. Virtualisasi membantu menghemat biaya hardware dan memudahkan pengelolaan, terutama jika kebutuhan aplikasi sudah terasosialisasi.',
        },
        {
          question: 'Berapa lama proses instalasi?',
          answer:
            'Estimasi bergantung pada jumlah VM, storage, dan kebutuhan jaringan. Tim akan memberikan rencana dan estimasi saat konsultasi.',
        },
        {
          question: 'Apakah data aman di server virtual?',
          answer:
            'Kami menerapkan akses terkontrol, snapshot, dan backup. Keamanan tambahan disesuaikan dengan kebutuhan.',
        },
      ]}
    />
  )
}