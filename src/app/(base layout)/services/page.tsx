import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Button,
  Container,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core'
import {
  IconArrowRight,
  IconCloudComputing,
  IconDatabase,
  IconHeadset,
  IconServer2,
  IconShieldLock,
  IconTools,
  IconTopologyStar,
  IconWorldWww,
} from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Layanan IT Support, Server, Jaringan & CCTV',
  description:
    'Daftar layanan DENEXT: IT support onsite & remote, service komputer, instalasi jaringan, virtualisasi server, website & aplikasi, cloud & email hosting, keamanan digital & CCTV, backup disaster recovery.',
  keywords: [
    'layanan IT support jakarta',
    'jasa jaringan kantor',
    'virtualisasi server jakarta',
    'jasa instalasi cctv jakarta',
    'email hosting perusahaan',
    'backup disaster recovery indonesia',
    'service komputer jabodetabek',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/services' },
  openGraph: {
    title: 'Layanan IT DENEXT - Support, Server, Jaringan & CCTV',
    description:
      'Solusi IT lengkap untuk bisnis: support, jaringan, server, website, cloud, CCTV, backup.',
    url: 'https://www.denext.biz.id/services',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Layanan IT DENEXT - Support, Server, Jaringan & CCTV',
    description:
      'Solusi IT lengkap untuk bisnis: support, jaringan, server, website, cloud, CCTV, backup.',
    images: ['/og-banner.png'],
  },
}

const services = [
  {
    icon: IconHeadset,
    title: 'IT Support (Remote & On-Site)',
    description:
      'Dukungan teknis harian, troubleshooting, maintenance PC/laptop, dan bantuan onsite/remote agar operasional kantor tetap berjalan.',
    href: '/it-support-jakarta',
  },
  {
    icon: IconTopologyStar,
    title: 'Instalasi Jaringan & Infrastruktur',
    description:
      'Perancangan dan implementasi jaringan kantor (LAN, WAN, WiFi), konfigurasi MikroTik, VLAN, dan manajemen bandwidth.',
    href: '/service-komputer-jakarta',
  },
  {
    icon: IconServer2,
    title: 'Virtualisasi Server',
    description:
      'Instalasi dan pemeliharaan server virtual dengan Proxmox, VMware, atau Hyper-V, termasuk high availability dan backup.',
    href: '/virtualisasi-server',
  },
  {
    icon: IconWorldWww,
    title: 'Website & Aplikasi',
    description:
      'Pembuatan website perusahaan, landing page, dan aplikasi web yang responsif, cepat, dan siap digunakan.',
    href: '/website-aplikasi',
  },
  {
    icon: IconCloudComputing,
    title: 'Cloud & Email Hosting',
    description:
      'Migrasi dan pengelolaan Google Workspace, Microsoft 365, Zoho Mail, serta konfigurasi keamanan email SPF/DKIM/DMARC.',
    href: '/cloud-email-hosting',
  },
  {
    icon: IconShieldLock,
    title: 'Keamanan Digital & CCTV',
    description:
      'Pemasangan dan maintenance CCTV IP/analog, monitoring, penyimpanan rekaman, serta solusi keamanan digital.',
    href: '/jasa-instalasi-cctv-jakarta',
  },
  {
    icon: IconDatabase,
    title: 'Backup & Disaster Recovery',
    description:
      'Strategi backup lokal/offsite/cloud, pengujian restore, dan perencanaan disaster recovery untuk melindungi data.',
    href: '/backup-disaster-recovery',
  },
  {
    icon: IconTools,
    title: 'Perangkat IT & Pemeliharaan',
    description:
      'Perbaikan dan upgrade PC, laptop, dan MacBook, audit IT, dokumentasi aset, serta pengadaan hardware.',
    href: '/service-komputer-bogor',
  },
]

const steps = [
  'Konsultasi kebutuhan dan kondisi sistem',
  'Penilaian, rencana, dan estimasi biaya',
  'Implementasi, uji, dan go-live',
  'Pemeliharaan dan dukungan berkala',
]

const faqs = [
  {
    question: 'Apakah DENEXT melayani seluruh Jabodetabek?',
    answer:
      'Ya, tim melayani Jakarta, Bogor, Depok, Tangerang, dan Bekasi, baik onsite maupun remote. Untuk area lain, silakan konsultasi.',
  },
  {
    question: 'Apakah konsultasi gratis?',
    answer:
      'Ya, konsultasi awal mengenai kebutuhan dan estimasi biaya dilakukan secara gratis.',
  },
  {
    question: 'Apakah ada layanan untuk UMKM kecil?',
    answer:
      'Bisa. Lingkup layanan dan skema biaya disesuaikan dengan skala serta kebutuhan bisnis Anda.',
  },
  {
    question: 'Apakah bisa dimulai dari satu layanan?',
    answer:
      'Bisa. Anda bisa memulai satu layanan, lalu menambah layanan lain sesuai kebutuhan.',
  },
]

export default function ServicesPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <Container size="lg" py={{ base: 8, sm: 16 }} pb={{ base: 48, sm: 64 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Stack gap={40}>
        <Stack gap={16}>
          <Title
            order={1}
            fw={800}
            lh={1.15}
            style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)' }}
          >
            Layanan Kami
          </Title>
          <Text size="lg" lh={1.8} c="dimmed">
            DENEXT menyediakan solusi IT end-to-end untuk UMKM dan perusahaan di
            Jabodetabek. Pilih layanan di bawah ini untuk detail lengkap.
          </Text>
          <Button
            component="a"
            href="/contact"
            size="lg"
            radius="xl"
            color="green.8"
          >
            Konsultasi Gratis
          </Button>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Layanan IT untuk Kantor & UMKM
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
            {services.map((service) => (
              <Paper
                key={service.title}
                withBorder
                radius="lg"
                p="xl"
                bg="white"
                style={{ height: '100%' }}
              >
                <Stack gap={12}>
                  <service.icon size={32} color="#166534" stroke={1.5} />
                  <Text component="h3" size="lg" fw={800} lh={1.3}>
                    {service.title}
                  </Text>
                  <Text size="sm" c="dimmed" lh={1.7}>
                    {service.description}
                  </Text>
                  <Link
                    href={service.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: '#166534',
                      fontWeight: 600,
                      marginTop: 'auto',
                    }}
                  >
                    Lihat layanan <IconArrowRight size={16} />
                  </Link>
                </Stack>
              </Paper>
            ))}
          </SimpleGrid>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Cara Kerja
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
            {steps.map((step, index) => (
              <Paper key={step} withBorder radius="lg" p="lg" bg="white">
                <Text fw={800} c="#22c55e" size="sm">
                  0{index + 1}
                </Text>
                <Text fw={700} mt="xs">
                  {step}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Area Layanan
          </Title>
          <Text lh={1.9}>
            Kami melayani Jakarta, Bogor, Depok, Tangerang, dan Bekasi, serta
            sekitarnya. Layanan dapat dilakukan onsite atau remote sesuai
            kebutuhan.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Konsultasi Gratis
          </Title>
          <Text lh={1.9}>
            Ceritakan kebutuhan Anda — tim DENEXT akan membantu menyusun solusi
            yang sesuai dengan skala dan anggaran bisnis.
          </Text>
          <Group>
            <Button
              component="a"
              href="/contact"
              size="lg"
              radius="xl"
              color="green.8"
            >
              Hubungi Tim
            </Button>
            <Button
              component="a"
              href="https://wa.me/6285117477481"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              radius="xl"
              variant="outline"
            >
              WhatsApp
            </Button>
          </Group>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            FAQ
          </Title>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 12,
                padding: '16px 20px',
              }}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 700 }}>
                {faq.question}
              </summary>
              <Text c="dimmed" mt="xs">
                {faq.answer}
              </Text>
            </details>
          ))}
        </Stack>
      </Stack>
    </Container>
  )
}